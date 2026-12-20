import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Play,
  Pause,
  Rewind,
  FastForward,
  Volume1,
  Volume2,
  VolumeX,
  Loader2,
} from "lucide-react";

import coverImg from "../assets/images/neighbourhood_softcore.jpg";

// Official upload: TheNeighbourhoodVEVO — Softcore (Official Audio, full 3:26 song)
const YOUTUBE_VIDEO_ID = "ggG9ySCChYw";
const FULL_SONG_DURATION = 206;

// Fallback official 30s Apple Music preview if YouTube embedding is blocked by browser/network
const FALLBACK_PREVIEW_URL =
  "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1b/08/9e/1b089e17-1084-d825-d576-66d46ae1e243/mzaf_11823295334220528749.plus.aac.p.m4a";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("No window"));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevReady) prevReady();
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      } else {
        reject(new Error("YouTube API unavailable"));
      }
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error("Failed to load YouTube IFrame API"));
      };
      document.head.appendChild(script);
    }

    // Timeout safeguard if YouTube is blocked
    window.setTimeout(() => {
      if (!(window.YT && window.YT.Player)) {
        ytApiPromise = null;
        reject(new Error("YouTube IFrame API timed out"));
      }
    }, 9000);
  });

  return ytApiPromise;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface SoundtrackPlayerProps {
  className?: string;
}

export function SoundtrackPlayer({ className = "" }: SoundtrackPlayerProps) {
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingPlayRef = useRef(false);
  const volumeRef = useRef(0.75);
  const mutedRef = useRef(false);

  const [mode, setMode] = useState<"youtube" | "preview">("youtube");
  const [ytReady, setYtReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(FULL_SONG_DURATION);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const volumePopoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showVolume) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        volumePopoverRef.current &&
        !volumePopoverRef.current.contains(e.target as Node)
      ) {
        setShowVolume(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowVolume(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [showVolume]);

  // Keep refs fresh for callbacks inside YT event handlers
  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    mutedRef.current = isMuted;
  }, [isMuted]);

  // Initialize official YouTube full-track player (hidden behind cover art)
  useEffect(() => {
    if (mode !== "youtube") return;
    let cancelled = false;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled || !ytContainerRef.current) return;

        // Create a fresh mount node so React reconciliation never touches YT's iframe
        const mountEl = document.createElement("div");
        ytContainerRef.current.innerHTML = "";
        ytContainerRef.current.appendChild(mountEl);

        const player = new YT.Player(mountEl, {
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) {
                event.target.destroy();
                return;
              }
              ytPlayerRef.current = event.target;
              setYtReady(true);

              const d = event.target.getDuration();
              if (Number.isFinite(d) && d > 0) setDuration(d);

              event.target.setVolume(Math.round(volumeRef.current * 100));
              if (mutedRef.current) event.target.mute();

              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const { PLAYING, PAUSED, ENDED, BUFFERING } = YT.PlayerState;
              if (event.data === PLAYING) {
                setIsPlaying(true);
                setIsBuffering(false);
                const d = event.target.getDuration();
                if (Number.isFinite(d) && d > 0) setDuration(d);
              } else if (event.data === BUFFERING) {
                setIsBuffering(true);
              } else if (event.data === PAUSED) {
                setIsPlaying(false);
                setIsBuffering(false);
              } else if (event.data === ENDED) {
                setIsPlaying(false);
                setIsBuffering(false);
                setCurrentTime(0);
              }
            },
            onError: () => {
              if (cancelled) return;
              // Seamlessly fall back to official Apple Music preview if YouTube refuses embed
              setYtReady(false);
              setIsBuffering(false);
              setIsPlaying(false);
              setDuration(30);
              setCurrentTime(0);
              setMode("preview");
            },
          },
        });

        ytPlayerRef.current = player;
      })
      .catch(() => {
        if (cancelled) return;
        setYtReady(false);
        setDuration(30);
        setCurrentTime(0);
        setMode("preview");
      });

    return () => {
      cancelled = true;
      pendingPlayRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore destroy errors
        }
        ytPlayerRef.current = null;
      }
      setYtReady(false);
    };
  }, [mode]);

  // Poll YouTube playback position while playing
  useEffect(() => {
    if (mode !== "youtube" || !isPlaying) return;
    const id = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player) return;
      try {
        const t = player.getCurrentTime();
        const d = player.getDuration();
        if (Number.isFinite(t)) setCurrentTime(t);
        if (Number.isFinite(d) && d > 0) setDuration(d);
      } catch {
        // ignore transient read errors
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [mode, isPlaying]);

  // Sync volume & mute to active backend
  useEffect(() => {
    if (mode === "youtube") {
      const player = ytPlayerRef.current;
      if (!player || !ytReady) return;
      try {
        if (isMuted) {
          player.mute();
        } else {
          player.unMute();
          player.setVolume(Math.round(volume * 100));
        }
      } catch {
        // ignore
      }
    } else if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [mode, ytReady, volume, isMuted]);

  // Auto-play fallback preview if user already pressed play right before fallback triggered
  useEffect(() => {
    if (mode === "preview" && pendingPlayRef.current && audioRef.current) {
      pendingPlayRef.current = false;
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsBuffering(false);
        });
    }
  }, [mode]);

  // Clean up audio element on unmount
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) audio.pause();
    };
  }, []);

  const togglePlay = useCallback(async () => {
    if (mode === "youtube") {
      const player = ytPlayerRef.current;
      if (!player || !ytReady) {
        pendingPlayRef.current = true;
        setIsBuffering(true);
        return;
      }
      if (isPlaying) {
        player.pauseVideo();
        setIsPlaying(false);
      } else {
        setIsBuffering(true);
        player.playVideo();
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused && !audio.ended) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      if (audio.ended) {
        audio.currentTime = 0;
        setCurrentTime(0);
      }
      setIsBuffering(true);
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    } finally {
      setIsBuffering(false);
    }
  }, [mode, ytReady, isPlaying]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (mode === "youtube" && ytPlayerRef.current && ytReady) {
      ytPlayerRef.current.seekTo(nextTime, true);
    } else if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const handleSkip = (deltaSeconds: number) => {
    const maxTime = duration > 0 ? duration : FULL_SONG_DURATION;
    const target = Math.max(0, Math.min(maxTime, currentTime + deltaSeconds));
    setCurrentTime(target);
    if (mode === "youtube" && ytPlayerRef.current && ytReady) {
      ytPlayerRef.current.seekTo(target, true);
    } else if (audioRef.current) {
      audioRef.current.currentTime = target;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => setIsMuted((prev) => !prev);

  const effectiveDuration = duration > 0 ? duration : FULL_SONG_DURATION;
  const progressPct = Math.max(
    0,
    Math.min(100, (currentTime / effectiveDuration) * 100)
  );
  const volumePct = isMuted ? 0 : Math.round(volume * 100);
  const remaining = Math.max(0, effectiveDuration - currentTime);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`relative aspect-square w-full h-full overflow-hidden bg-[#181713] select-none ${className}`}
    >
      {/* Hidden YouTube full-track iframe container (non-zero size so browsers allow playback) */}
      {mode === "youtube" && (
        <div
          ref={ytContainerRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[200px] h-[200px] opacity-0 -z-10"
        />
      )}

      {/* Fallback official Apple Music 30s preview audio */}
      {mode === "preview" && (
        <audio
          ref={audioRef}
          src={FALLBACK_PREVIEW_URL}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => {
            setIsPlaying(true);
            setIsBuffering(false);
          }}
          onPause={() => {
            setIsPlaying(false);
            setIsBuffering(false);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
        />
      )}

      {/* Edge-to-edge Square Album Cover */}
      <img
        src={coverImg}
        alt="The Neighbourhood — Hard To Imagine The Neighbourhood Ever Changing album cover"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Smooth dark gradient scrim lifting controls cleanly over lower edge of cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#12110E]/88 via-[#161511]/40 to-transparent"
      />

      {/* Compact Frosted Player Bar fitted flush inside bottom of square frame */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-3.5 sm:p-4">
        <div className="rounded-[18px] bg-[#1E1D19]/72 backdrop-blur-xl border border-white/[0.14] px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_14px_34px_rgba(0,0,0,0.48)]">
          {/* Top row: Track info + Playback controls + Volume button */}
          <div className="flex items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.015em] text-white leading-tight truncate">
                Softcore
              </p>
              <p className="text-[12px] sm:text-[12.5px] text-white/65 leading-snug truncate">
                The Neighbourhood
              </p>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleSkip(-10)}
                aria-label="Rewind 10 seconds"
                className="w-8 h-8 flex items-center justify-center text-white/85 hover:text-white active:scale-90 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full"
              >
                <Rewind className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause Softcore" : "Play Softcore"}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-[#181713] hover:scale-105 active:scale-92 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 shadow-sm"
              >
                {isBuffering ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play
                    className="w-4 h-4 fill-current translate-x-[1px]"
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSkip(10)}
                aria-label="Forward 10 seconds"
                className="w-8 h-8 flex items-center justify-center text-white/85 hover:text-white active:scale-90 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full"
              >
                <FastForward className="w-4 h-4 fill-current" aria-hidden="true" />
              </button>

              {/* Volume trigger + Popover */}
              <div ref={volumePopoverRef} className="relative ml-0.5">
                <button
                  type="button"
                  onClick={() => setShowVolume((prev) => !prev)}
                  aria-label="Volume controls"
                  aria-expanded={showVolume}
                  className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    showVolume
                      ? "bg-white/20 text-white"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                {showVolume && (
                  <div className="absolute bottom-full right-0 mb-2.5 flex items-center gap-2 rounded-full bg-[#1E1D19]/92 backdrop-blur-xl border border-white/[0.16] px-3 py-2 shadow-[0_14px_32px_rgba(0,0,0,0.55)] w-[164px]">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                      className="text-white/75 hover:text-white transition-colors cursor-pointer shrink-0"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Volume1 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <div className="relative flex-1 h-4 flex items-center">
                      <div className="w-full h-[4px] rounded-full bg-white/22 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-white/92"
                          style={{ width: `${volumePct}%` }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.02}
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        aria-label="Adjust volume"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>

                    <span className="text-[10px] font-mono tabular-nums text-white/65 w-7 text-right shrink-0">
                      {volumePct}%
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom row: Slim inline seek bar with timestamps */}
          <div className="mt-2 flex items-center gap-2.5">
            <span className="text-[10px] font-mono tabular-nums text-white/60 w-7 shrink-0">
              {formatTime(currentTime)}
            </span>

            <div className="relative flex-1 h-3.5 flex items-center group/seek">
              <div className="w-full h-[3.5px] rounded-full bg-white/20 overflow-hidden transition-all group-hover/seek:h-[5px]">
                <div
                  className="h-full rounded-full bg-white/92"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={effectiveDuration}
                step={0.5}
                value={Math.min(currentTime, effectiveDuration)}
                onChange={handleSeek}
                aria-label="Seek track position"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>

            <span className="text-[10px] font-mono tabular-nums text-white/60 w-8 text-right shrink-0">
              −{formatTime(remaining)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
