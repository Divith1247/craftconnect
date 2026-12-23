import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import express from "express";

const require = createRequire(import.meta.url);
const { EdgeTTS } = require("node-edge-tts");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const HOST = "0.0.0.0";
const IS_PROD = process.env.NODE_ENV === "production";
const CACHE_DIR = path.join(__dirname, ".tts-cache");

// Single consistent natural Indian English male narrator used across all existing and future films
export const NARRATOR_CONFIG = {
  engine: "edge-neural-tts",
  language: "en-IN",
  voice: "en-IN-PrabhatNeural",
  displayName: "Prabhat",
  accent: "Indian English (Male)",
  rate: "0%",
  pitch: "default",
  outputFormat: "audio-24khz-48kbitrate-mono-mp3",
} as const;

const VOICE_PROFILE_ID = `${NARRATOR_CONFIG.voice}:${NARRATOR_CONFIG.language}:${NARRATOR_CONFIG.rate}:${NARRATOR_CONFIG.pitch}`;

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
  const filePath = path.join(CACHE_DIR, `${key}.mp3`);
  if (fs.existsSync(filePath)) {
    const buf = fs.readFileSync(filePath);
    if (buf.length > 500) {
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
    fs.writeFileSync(path.join(CACHE_DIR, `${key}.mp3`), buf);
  } catch {
    // Ephemeral disk fallback — memoryCache still serves instant replays
  }
}

async function synthesizeIndianMaleNarration(text: string): Promise<Buffer> {
  const key = getCacheKey(text);
  const cached = readCachedAudio(key);
  if (cached) return cached;

  const existingPromise = inFlight.get(key);
  if (existingPromise) return existingPromise;

  const job = (async () => {
    ensureCacheDir();
    const tmpPath = path.join(
      CACHE_DIR,
      `tmp-${key}-${Date.now()}-${Math.random().toString(36).slice(2)}.mp3`
    );
    try {
      const tts = new EdgeTTS({
        voice: NARRATOR_CONFIG.voice,
        lang: NARRATOR_CONFIG.language,
        outputFormat: NARRATOR_CONFIG.outputFormat,
        rate: NARRATOR_CONFIG.rate,
        pitch: NARRATOR_CONFIG.pitch,
        timeout: 25000,
      });
      await tts.ttsPromise(text.trim(), tmpPath);
      const mp3Buffer = fs.readFileSync(tmpPath);
      if (mp3Buffer.length < 500) {
        throw new Error("The narration service returned empty audio.");
      }
      writeCachedAudio(key, mp3Buffer);
      return mp3Buffer;
    } finally {
      try {
        if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      } catch {
        // ignore cleanup errors
      }
    }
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
      engine: NARRATOR_CONFIG.engine,
      language: NARRATOR_CONFIG.language,
      voice: NARRATOR_CONFIG.voice,
      displayName: NARRATOR_CONFIG.displayName,
      accent: NARRATOR_CONFIG.accent,
      rate: NARRATOR_CONFIG.rate,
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
      const mp3Buffer = await synthesizeIndianMaleNarration(rawText);
      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Content-Length", String(mp3Buffer.length));
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.setHeader("X-CraftConnect-Voice", NARRATOR_CONFIG.voice);
      res.status(200).send(mp3Buffer);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to generate Indian male narration right now.";
      console.error("[CraftConnect TTS Error]", message);
      res.status(500).json({ error: message });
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
      }) — TTS voice: ${NARRATOR_CONFIG.voice}`
    );
  });
}

startServer().catch((err) => {
  console.error("Failed to start CraftConnect server:", err);
  process.exit(1);
});
