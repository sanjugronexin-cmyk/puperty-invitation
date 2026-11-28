"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/assets/audio/magalae-audio.mpeg";

const LOOP_START_SEC = 0;
const LOOP_END_SEC = 90;

export function FloatingAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const hasStartedRef = useRef(false);
  const manuallyMutedRef = useRef(false);
  const isStartingRef = useRef(false);

  const [isMuted, setIsMuted] = useState(true);

  const startAudio = useCallback(async () => {
    const audio = audioRef.current;

    if (
      !audio ||
      hasStartedRef.current ||
      manuallyMutedRef.current ||
      isStartingRef.current
    ) {
      return;
    }

    isStartingRef.current = true;

    try {
      audio.muted = false;
      audio.volume = 1;

      await audio.play();

      hasStartedRef.current = true;

      setIsMuted(audio.muted);
    } catch (error) {
      audio.muted = true;

      setIsMuted(true);

      console.warn(
        "Audio playback could not start:",
        error
      );
    } finally {
      isStartingRef.current = false;
    }
  }, []);

  useEffect(() => {
    const handleInvitationOpen = () => {
      void startAudio();
    };

    const handleFirstClick = (event: MouseEvent) => {
      if (!event.isTrusted) return;

      if (
        event.target instanceof Element &&
        event.target.closest("[data-audio-control]")
      ) {
        return;
      }

      void startAudio();
    };

    window.addEventListener(
      "invitation:start-audio",
      handleInvitationOpen
    );

    window.addEventListener(
      "click",
      handleFirstClick
    );

    return () => {
      window.removeEventListener(
        "invitation:start-audio",
        handleInvitationOpen
      );

      window.removeEventListener(
        "click",
        handleFirstClick
      );
    };
  }, [startAudio]);

  const handleToggleMute = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.muted && !audio.paused) {
      manuallyMutedRef.current = true;

      audio.muted = true;

      setIsMuted(true);

      return;
    }

    manuallyMutedRef.current = false;

    try {
      audio.muted = false;

      if (audio.paused) {
        await audio.play();
      }

      hasStartedRef.current = true;

      setIsMuted(audio.muted);
    } catch (error) {
      audio.muted = true;

      setIsMuted(true);

      console.error(
        "Manual audio playback failed:",
        error
      );
    }
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const audio = audioRef.current;

    if (
      !audio ||
      !Number.isFinite(audio.duration)
    ) {
      return;
    }

    const effectiveEnd = Math.min(
      LOOP_END_SEC,
      audio.duration
    );

    if (audio.currentTime >= effectiveEnd) {
      audio.currentTime = LOOP_START_SEC;
    }
  }, []);

  return (
    <div
      data-audio-control="true"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center rounded-full"
      role="region"
      aria-label="Invitation Audio Control"
    >
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="auto"
        loop
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onError={() => {
          console.error(
            "Audio asset loading failed:",
            audioRef.current?.error
          );
        }}
      />

      <button
        type="button"
        onClick={handleToggleMute}
        aria-label={
          isMuted
            ? "Play invitation music"
            : "Mute invitation music"
        }
        aria-pressed={!isMuted}
        title={
          isMuted
            ? "Play music"
            : "Mute music"
        }
        className="flex items-center gap-2 transition-all cursor-pointer"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6B0F0D] text-[#FDF4DE]">
          {isMuted ? (
            <VolumeX className="h-6 w-6" />
          ) : (
            <Volume2 className="h-6 w-6" />
          )}
        </span>
      </button>
    </div>
  );
}