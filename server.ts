import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const HOST = "0.0.0.0";
const IS_PROD = process.env.NODE_ENV === "production";
const CACHE_DIR = path.join(__dirname, ".tts-cache");

// Consistent single narrator profile used across every existing and future CraftConnect film
export const NARRATOR_CONFIG = {
  model: "gemini-3.8-flash-lite-tts",
  language: "en-IN",
  voice: "Charon",
  style:
    "Natural, warm, professional, and friendly Indian male documentary narrator with a clear Indian English accent and natural Indian English pronunciation. Speak at a steady medium pace with crisp articulation, engaging tone, and gentle warmth suitable for an Indian audience.",
} as const;

const VOICE_PROFILE_ID = `${NARRATOR_CONFIG.model}:${NARRATOR_CONFIG.language}:${NARRATOR_CONFIG.voice}:${NARRATOR_CONFIG.style}`;

// Dedicated v1beta audio client per @google/genai TTS requirements
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const memoryCache = new Map<string, Buffer>();
const inFlight = new Map<string, Promise<Buffer>>();

function ensureCacheDir() {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }
}

function getCacheKey(text: string): string {
  return crypto
    .createHash("sha256")
    .update(`${VOICE_PROFILE_ID}\n${text.trim()}`)
    .digest("hex");
}

function readCachedAudio(key: string): Buffer | null {
  const mem = memoryCache.get(key);
  if (mem) return mem;
  const filePath = path.join(CACHE_DIR, `${key}.wav`);
  if (fs.existsSync(filePath)) {
    const buf = fs.readFileSync(filePath);
    if (buf.length > 44) {
      memoryCache.set(key, buf);
      return buf;
    }
  }
  return null;
}

function writeCachedAudio(key: string, buf: Buffer) {
  memoryCache.set(key, buf);
  try {
    ensureCacheDir();
    fs.writeFileSync(path.join(CACHE_DIR, `${key}.wav`), buf);
  } catch {
    // Ephemeral disk fallback — memoryCache still serves instant replays
  }
}

async function synthesizeIndianMaleNarration(text: string): Promise<Buffer> {
  if (!process.env.GEMINI_API_KEY) {
    const err = new Error(
      "Voice narration service is not configured yet (missing GEMINI_API_KEY)."
    ) as Error & { status?: number };
    err.status = 503;
    throw err;
  }

  const key = getCacheKey(text);
  const cached = readCachedAudio(key);
  if (cached) return cached;

  const existingPromise = inFlight.get(key);
  if (existingPromise) return existingPromise;

  const job = (async () => {
    const interaction = await audioAi.interactions.create({
      model: NARRATOR_CONFIG.model,
      input: [
        {
          type: "text",
          text: text.trim(),
          annotations: [
            {
              type: "speech_metadata",
              style: NARRATOR_CONFIG.style,
            },
          ],
        },
      ],
      response_format: { type: "audio" },
      generation_config: {
        speech_config: [
          {
            language: NARRATOR_CONFIG.language,
            voice: NARRATOR_CONFIG.voice,
          },
        ],
      },
      store: false,
    });

    const base64Data = interaction.output_audio?.data;
    if (!base64Data) {
      const err = new Error(
        "The narration service returned no audio data."
      ) as Error & { status?: number };
      err.status = 502;
      throw err;
    }

    const wavBuffer = Buffer.from(base64Data, "base64");
    writeCachedAudio(key, wavBuffer);
    return wavBuffer;
  })();

  inFlight.set(key, job);
  try {
    return await job;
  } finally {
    inFlight.delete(key);
  }
}

async function startServer() {
  ensureCacheDir();
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.get("/api/tts/profile", (_req, res) => {
    res.json({
      model: NARRATOR_CONFIG.model,
      language: NARRATOR_CONFIG.language,
      voice: NARRATOR_CONFIG.voice,
      accent: "Indian English (Male)",
    });
  });

  app.post("/api/tts", async (req, res) => {
    const rawText = req.body?.text;
    if (typeof rawText !== "string" || !rawText.trim()) {
      res.status(400).json({ error: "Narration text is required." });
      return;
    }
    if (rawText.length > 1500) {
      res.status(400).json({ error: "Narration text exceeds maximum length." });
      return;
    }

    try {
      const wavBuffer = await synthesizeIndianMaleNarration(rawText);
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Content-Length", String(wavBuffer.length));
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.setHeader("X-CraftConnect-Voice", `${NARRATOR_CONFIG.voice}-${NARRATOR_CONFIG.language}`);
      res.status(200).send(wavBuffer);
    } catch (err: unknown) {
      const status =
        typeof (err as { status?: number })?.status === "number"
          ? (err as { status: number }).status
          : 500;
      const message =
        err instanceof Error
          ? err.message
          : "Unable to generate Indian male narration right now.";
      console.error("[CraftConnect TTS Error]", status, message);
      res.status(status).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, host: HOST, port: PORT, allowedHosts: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.method !== "GET" || req.path.startsWith("/api/")) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(
      `CraftConnect server running at http://${HOST}:${PORT} (${
        IS_PROD ? "production" : "development"
      }) — TTS voice: ${NARRATOR_CONFIG.voice} (${NARRATOR_CONFIG.language})`
    );
  });
}

startServer().catch((err) => {
  console.error("Failed to start CraftConnect server:", err);
  process.exit(1);
});
