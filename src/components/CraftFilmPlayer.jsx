import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX
} from 'lucide-react';
import { formatTime } from '../data/craftFilms';

// Shared module-level cache so replaying or switching views never re-fetches the same chapter audio
const ttsAudioUrlCache = new Map();
const ttsInFlight = new Map();

async function fetchIndianMaleAudioUrl(slug, sceneId, text) {
  const staticPath = `/audio/narration/${slug}/${sceneId}.mp3`;
  const key = `${staticPath}::${text.trim()}`;
  const cached = ttsAudioUrlCache.get(key);
  if (cached) return cached;

  const existing = ttsInFlight.get(key);
  if (existing) return existing;

  const promise = (async () => {
    // 1. Try pre-generated studio-quality en-IN-PrabhatNeural narration clip
    try {
      const staticRes = await fetch(staticPath);
      const contentType = staticRes.headers.get('content-type') || '';
      if (staticRes.ok && contentType.startsWith('audio/')) {
        ttsAudioUrlCache.set(key, staticPath);
        return staticPath;
      }
    } catch {
      // Fall through to live /api/tts synthesis for any future film
    }

    // 2. Fallback to live server synthesis using the exact same en-IN-PrabhatNeural voice
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: text.trim() })
    });

    if (!response.ok) {
      let message = `Voice narration error (${response.status})`;
      try {
        const errBody = await response.json();
        if (errBody?.error) message = errBody.error;
      } catch {
        // leave default status message
      }
      throw new Error(message);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    ttsAudioUrlCache.set(key, url);
    return url;
  })();

  ttsInFlight.set(key, promise);
  try {
    return await promise;
  } finally {
    ttsInFlight.delete(key);
  }
}

function playChapterChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(392, now);
    osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.32);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
    window.setTimeout(() => ctx.close().catch(() => {}), 1100);
  } catch {
    // AudioContext blocked or unsupported
  }
}

export default function CraftFilmPlayer({
  product,
  film,
  isActive = true,
  autoPlaySignal = 0
}) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [speechSupported] = useState(true);
  const [voiceLabel, setVoiceLabel] = useState('Prabhat — Indian English (Male)');

  const rafRef = useRef(null);
  const lastTickRef = useRef(null);
  const spokenSceneRef = useRef(-1);
  const audioRef = useRef(null);
  const ttsRequestIdRef = useRef(0);
  const prevSignalRef = useRef(autoPlaySignal);
  const prevSlugRef = useRef(product.slug);

  const totalDuration = film.totalDuration;

  const sceneImages = useMemo(
    () => ({
      hero: product.image,
      process: film.processImage,
      detail: film.detailImage
    }),
    [product.image, film.processImage, film.detailImage]
  );

  const activeSceneIndex = useMemo(() => {
    const idx = film.scenes.findIndex((s) => elapsed >= s.start && elapsed < s.end);
    return idx === -1 ? film.scenes.length - 1 : idx;
  }, [elapsed, film.scenes]);

  const activeScene = film.scenes[activeSceneIndex];
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    product.videoSearch || `${product.name} making process`
  )}`;

  const stopSpeech = () => {
    ttsRequestIdRef.current += 1;
    const audio = audioRef.current;
    if (audio) {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {
        // ignore
      }
    }
  };

  const speakScene = async (index) => {
    if (isMuted) return;
    const scene = film.scenes[index];
    if (!scene) return;

    const requestId = ttsRequestIdRef.current + 1;
    ttsRequestIdRef.current = requestId;

    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // ignore
      }
    }

    // Quietly pre-warm the next chapter so scene transitions play seamlessly
    const nextScene = film.scenes[index + 1];
    if (nextScene) {
      fetchIndianMaleAudioUrl(product.slug, nextScene.id, nextScene.narration).catch(() => {});
    }

    try {
      setVoiceLabel('Prabhat — Indian English (Male)');
      const url = await fetchIndianMaleAudioUrl(product.slug, scene.id, scene.narration);
      if (ttsRequestIdRef.current !== requestId) return;

      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = 'auto';
      }
      const audio = audioRef.current;
      audio.src = url;
      audio.volume = 0.98;
      await audio.play();
    } catch (err) {
      if (ttsRequestIdRef.current !== requestId) return;
      const msg =
        err instanceof Error ? err.message : 'Unable to play narration audio.';
      console.error('[CraftConnect Narration]', msg);
      setVoiceLabel(`Narration unavailable: ${msg}`);
    }
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stopSpeech();
    };
  }, []);

  // Reset when switching products
  useEffect(() => {
    if (prevSlugRef.current !== product.slug) {
      prevSlugRef.current = product.slug;
      stopSpeech();
      setHasStarted(false);
      setIsPlaying(false);
      setIsEnded(false);
      setElapsed(0);
      setIsExpanded(false);
      spokenSceneRef.current = -1;
    }
  }, [product.slug]);

  // Pause narration cleanly if user swipes away from the film slide
  useEffect(() => {
    if (!isActive && !isExpanded && isPlaying) {
      setIsPlaying(false);
      stopSpeech();
    }
  }, [isActive, isExpanded, isPlaying]);

  // Trigger autoplay when user clicks "Watch making film" button
  useEffect(() => {
    if (autoPlaySignal !== prevSignalRef.current) {
      prevSignalRef.current = autoPlaySignal;
      if (autoPlaySignal > 0) {
        setHasStarted(true);
        setIsEnded(false);
        if (elapsed >= totalDuration - 0.2) {
          setElapsed(0);
          spokenSceneRef.current = -1;
        }
        setIsPlaying(true);
      }
    }
  }, [autoPlaySignal, elapsed, totalDuration]);

  // Close expanded theater view on Escape
  useEffect(() => {
    if (!isExpanded) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isExpanded]);

  // High-precision playback clock
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTickRef.current = null;
      return;
    }

    lastTickRef.current = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - (lastTickRef.current || now)) / 1000, 0.25);
      lastTickRef.current = now;
      setElapsed((prev) => {
        const next = prev + dt;
        if (next >= totalDuration) {
          setIsPlaying(false);
          setIsEnded(true);
          stopSpeech();
          return totalDuration;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, totalDuration]);

  // Speak & chime smoothly on chapter change
  useEffect(() => {
    if (!isPlaying || isEnded) return;
    if (spokenSceneRef.current !== activeSceneIndex) {
      spokenSceneRef.current = activeSceneIndex;
      if (!isMuted) {
        playChapterChime();
        speakScene(activeSceneIndex);
      }
    }
  }, [activeSceneIndex, isPlaying, isEnded, isMuted]);

  const startPlayback = () => {
    setHasStarted(true);
    setIsEnded(false);
    if (elapsed >= totalDuration - 0.2) {
      setElapsed(0);
      spokenSceneRef.current = -1;
    }
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopSpeech();
    } else {
      startPlayback();
    }
  };

  const replay = () => {
    stopSpeech();
    setElapsed(0);
    setIsEnded(false);
    setHasStarted(true);
    spokenSceneRef.current = -1;
    setIsPlaying(true);
  };

  const jumpToScene = (index) => {
    const clamped = Math.max(0, Math.min(film.scenes.length - 1, index));
    const target = film.scenes[clamped];
    stopSpeech();
    setElapsed(target.start + 0.01);
    setHasStarted(true);
    setIsEnded(false);
    spokenSceneRef.current = -1;
    setIsPlaying(true);
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        stopSpeech();
      } else if (isPlaying && !isEnded) {
        spokenSceneRef.current = activeSceneIndex;
        window.setTimeout(() => speakScene(activeSceneIndex), 60);
      }
      return next;
    });
  };

  const renderPlayerBody = (expandedMode) => (
    <div
      className={`craft-film-player ${expandedMode ? 'expanded' : ''} ${
        isPlaying ? 'is-playing' : 'is-paused'
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Cross-fading cinema frames with smooth Ken Burns motion */}
      <div className="film-stage" onClick={hasStarted ? togglePlay : startPlayback}>
        {film.scenes.map((scene, idx) => {
          const isCurrent = idx === activeSceneIndex;
          return (
            <div
              key={scene.id}
              className={`film-frame ${isCurrent ? 'active' : ''}`}
              aria-hidden={!isCurrent}
            >
              <img
                src={sceneImages[scene.imageKey]}
                alt={`${product.name} — ${scene.title}`}
                className={`film-frame-img motion-${scene.motion}`}
                style={{
                  animationDuration: `${scene.duration + 2}s`
                }}
              />
            </div>
          );
        })}

        <div className="film-scrim-top" />
        <div className="film-scrim-bottom" />
        <div className="film-vignette" />
        <div className="film-letterbox film-letterbox-top" />
        <div className="film-letterbox film-letterbox-bottom" />

        {/* Top cinema HUD */}
        <div className="film-hud-top">
          <span className="film-badge">
            <Film size={12} />
            {hasStarted ? `${activeScene.id} / 05 · ${activeScene.label}` : `CRAFT FILM · ${film.durationLabel}`}
          </span>
          <span className="film-location-tag">{activeScene.caption}</span>
        </div>

        {/* Cover poster before playback begins */}
        {!hasStarted && (
          <div className="film-poster-overlay">
            <div className="film-poster-inner">
              <span className="film-poster-kicker">
                {product.state.toUpperCase()} · {film.durationLabel} DOCUMENTARY
              </span>
              <h3>{film.filmTitle}</h3>
              <p>5 visual chapters highlighting materials, technique &amp; heritage</p>
              <button
                type="button"
                className="film-play-hero"
                onClick={(e) => {
                  e.stopPropagation();
                  startPlayback();
                }}
                aria-label={`Play ${film.filmTitle}`}
              >
                <span className="film-play-ring">
                  <Play size={22} fill="currentColor" />
                </span>
                <span>Play Making Film</span>
              </button>
            </div>
          </div>
        )}

        {/* Active playback chapter title & synced narration subtitle */}
        {hasStarted && !isEnded && (
          <div className="film-subtitle-zone">
            <div className="film-chapter-title" key={activeScene.id}>
              <span>CHAPTER {activeScene.id}</span>
              <h4>{activeScene.title}</h4>
            </div>
            <p className="film-subtitle-text" key={`sub-${activeScene.id}`}>
              {activeScene.narration}
            </p>
          </div>
        )}

        {/* Brief pause emblem when paused mid-film */}
        {hasStarted && !isPlaying && !isEnded && (
          <div className="film-center-pause-icon" aria-hidden="true">
            <Play size={26} fill="currentColor" />
          </div>
        )}

        {/* End card when 1:18 documentary completes */}
        {isEnded && (
          <div className="film-poster-overlay film-end-card">
            <div className="film-poster-inner">
              <span className="film-poster-kicker">FILM COMPLETE · {film.durationLabel}</span>
              <h3>{product.name}</h3>
              <p>Handcrafted in {product.origin}</p>
              <div className="film-end-actions">
                <button
                  type="button"
                  className="button button-light"
                  onClick={(e) => {
                    e.stopPropagation();
                    replay();
                  }}
                >
                  <RotateCcw size={15} /> Replay film
                </button>
                <a
                  href={youtubeSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-outline-light"
                  onClick={(e) => e.stopPropagation()}
                >
                  More on YouTube <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom control deck with 5 clickable chapter segments */}
      <div className="film-controls">
        <div className="film-timeline" role="tablist" aria-label="Film chapters">
          {film.scenes.map((scene, idx) => {
            const pct =
              elapsed <= scene.start
                ? 0
                : elapsed >= scene.end
                ? 100
                : ((elapsed - scene.start) / scene.duration) * 100;
            return (
              <button
                key={scene.id}
                type="button"
                className={`film-segment ${idx === activeSceneIndex ? 'current' : ''}`}
                style={{ flex: scene.duration }}
                onClick={() => jumpToScene(idx)}
                title={`${scene.id}. ${scene.title}`}
                aria-label={`Jump to chapter ${scene.id}: ${scene.title}`}
              >
                <span className="film-segment-track">
                  <span className="film-segment-fill" style={{ width: `${pct}%` }} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="film-controls-row">
          <div className="film-controls-left">
            <button
              type="button"
              className="film-ctrl-btn"
              onClick={isEnded ? replay : togglePlay}
              aria-label={isEnded ? 'Replay' : isPlaying ? 'Pause' : 'Play'}
            >
              {isEnded ? (
                <RotateCcw size={15} />
              ) : isPlaying ? (
                <Pause size={15} fill="currentColor" />
              ) : (
                <Play size={15} fill="currentColor" />
              )}
            </button>
            <button
              type="button"
              className="film-ctrl-btn"
              onClick={() => jumpToScene(activeSceneIndex - 1)}
              aria-label="Previous chapter"
            >
              <SkipBack size={14} />
            </button>
            <button
              type="button"
              className="film-ctrl-btn"
              onClick={() => jumpToScene(activeSceneIndex + 1)}
              aria-label="Next chapter"
            >
              <SkipForward size={14} />
            </button>
            <span className="film-time">
              {formatTime(elapsed)} <em>/ {film.durationLabel}</em>
            </span>
          </div>

          <div className="film-controls-right">
            {speechSupported && (
              <button
                type="button"
                className={`film-ctrl-btn ${!isMuted ? 'is-active' : ''}`}
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute voiceover' : 'Mute voiceover'}
                title={
                  isMuted
                    ? `Unmute narration (${voiceLabel})`
                    : `Narrator: ${voiceLabel} — click to mute`
                }
              >
                {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
            )}
            <a
              href={youtubeSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="film-ctrl-btn"
              aria-label="Search artisan videos on YouTube"
              title="Watch more videos on YouTube"
            >
              <ExternalLink size={14} />
            </a>
            <button
              type="button"
              className="film-ctrl-btn"
              onClick={() => setIsExpanded((v) => !v)}
              aria-label={expandedMode ? 'Exit theater view' : 'Expand theater view'}
              title={expandedMode ? 'Close theater view' : 'Open theater view'}
            >
              {expandedMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {renderPlayerBody(false)}
      {isExpanded && (
        <div
          className="film-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={film.filmTitle}
          onClick={() => setIsExpanded(false)}
        >
          <div className="film-modal-shell">{renderPlayerBody(true)}</div>
        </div>
      )}
    </>
  );
}
