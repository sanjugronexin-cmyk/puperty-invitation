"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/assets/audio/magalae-audio.mpeg";

const LOOP_START_SEC = 0;
const LOOP_END_SEC = 90;

export function FloatingAudioPlayer() {
    const audioRef = useRef<HTMLAudioElement | null>(null);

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
            audio.currentTime = LOOP_START_SEC;

            await audio.play();

            hasStartedRef.current = true;

            setIsMuted(audio.muted);
        } catch {
            setIsMuted(true);
        } finally {
            isStartingRef.current = false;
        }
    }, []);

    useEffect(() => {
        let touchStartY = 0;

        const handleScroll = () => {
            void startAudio();
        };

        const handleWheel = (event: WheelEvent) => {
            if (event.deltaY !== 0) {
                void startAudio();
            }
        };

        const handleTouchStart = (event: TouchEvent) => {
            touchStartY = event.touches[0]?.clientY ?? 0;
        };

        const handleTouchEnd = (event: TouchEvent) => {
            const touchEndY =
                event.changedTouches[0]?.clientY ?? touchStartY;

            const scrollDistance = Math.abs(
                touchStartY - touchEndY
            );

            if (scrollDistance > 10) {
                void startAudio();
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            const scrollKeys = [
                "ArrowDown",
                "ArrowUp",
                "PageDown",
                "PageUp",
                "Home",
                "End",
                " ",
            ];

            if (
                event.target instanceof HTMLElement &&
                event.target.closest(
                    "button, input, textarea, select, a, [contenteditable]"
                )
            ) {
                return;
            }

            if (scrollKeys.includes(event.key)) {
                void startAudio();
            }
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("wheel", handleWheel, {
            passive: true,
        });

        window.addEventListener("touchstart", handleTouchStart, {
            passive: true,
        });

        window.addEventListener("touchend", handleTouchEnd, {
            passive: true,
        });

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener(
                "touchstart",
                handleTouchStart
            );
            window.removeEventListener(
                "touchend",
                handleTouchEnd
            );
            window.removeEventListener(
                "keydown",
                handleKeyDown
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

        if (isStartingRef.current) return;

        isStartingRef.current = true;

        try {
            if (!hasStartedRef.current) {
                audio.currentTime = LOOP_START_SEC;
            }

            audio.muted = false;

            await audio.play();

            hasStartedRef.current = true;

            setIsMuted(false);
        } catch (error) {
            audio.muted = true;

            setIsMuted(true);

            console.error("Audio playback failed:", error);
        } finally {
            isStartingRef.current = false;
        }
    }, []);

    const handleTimeUpdate = () => {
        const audio = audioRef.current;

        if (!audio || !Number.isFinite(audio.duration)) {
            return;
        }

        const effectiveEnd = Math.min(
            LOOP_END_SEC,
            audio.duration
        );

        if (audio.currentTime >= effectiveEnd) {
            audio.currentTime = LOOP_START_SEC;
        }
    };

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