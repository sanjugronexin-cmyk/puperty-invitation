import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const BLESSINGS_PETALS = [
  { id: 1, left: "4%", top: "18%", w: 12, rot: -20, delay: "0.3s" },
  { id: 2, left: "89%", top: "19%", w: 13, rot: 25, delay: "1.1s" },
  { id: 3, left: "94%", top: "25%", w: 11, rot: -15, delay: "1.9s" },
];

export function BlessingsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const signoffRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);

  const prefersReduced = useReducedMotion();

  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ["start 95%", "end 100%"],
  });

  const tamil1Y = useTransform(
    headerProgress,
    [0, 0.05, 0.2, 1],
    [30, 30, 0, 0],
  );

  const tamil1Opacity = useTransform(
    headerProgress,
    [0, 0.05, 0.2, 1],
    [0, 0, 1, 1],
  );

  const tamil2Y = useTransform(
    headerProgress,
    [0, 0.1, 0.25, 1],
    [30, 30, 0, 0],
  );

  const tamil2Opacity = useTransform(
    headerProgress,
    [0, 0.1, 0.25, 1],
    [0, 0, 1, 1],
  );

  const tamil3Y = useTransform(
    headerProgress,
    [0, 0.15, 0.3, 1],
    [30, 30, 0, 0],
  );

  const tamil3Opacity = useTransform(
    headerProgress,
    [0, 0.15, 0.3, 1],
    [0, 0, 1, 1],
  );

  const lotus1Y = useTransform(
    headerProgress,
    [0, 0.2, 0.35, 1],
    [12, 12, 0, 0],
  );

  const lotus1Opacity = useTransform(
    headerProgress,
    [0, 0.2, 0.35, 1],
    [0, 0, 1, 1],
  );

  const { scrollYProgress: centerProgress } = useScroll({
    target: centerRef,
    offset: ["start 96%", "end 100%"],
  });

  const centerpieceY = useTransform(
    centerProgress,
    [0, 0.05, 0.5, 1],
    [46, 46, 0, 0],
  );

  const centerpieceOpacity = useTransform(
    centerProgress,
    [0, 0.05, 0.4, 1],
    [0, 0, 1, 1],
  );

  const { scrollYProgress: signoffProgress } = useScroll({
    target: signoffRef,
    offset: ["start 97%", "end 100%"],
  });

  const tamil4Y = useTransform(
    signoffProgress,
    [0, 0.05, 0.35, 1],
    [30, 30, 0, 0],
  );

  const tamil4Opacity = useTransform(
    signoffProgress,
    [0, 0.05, 0.35, 1],
    [0, 0, 1, 1],
  );

  const lotus2Y = useTransform(
    signoffProgress,
    [0, 0.15, 0.45, 1],
    [12, 12, 0, 0],
  );

  const lotus2Opacity = useTransform(
    signoffProgress,
    [0, 0.15, 0.45, 1],
    [0, 0, 1, 1],
  );

  const { scrollYProgress: floorProgress } = useScroll({
    target: floorRef,
    offset: ["start 98%", "end 100%"],
  });

  const floorY = useTransform(
    floorProgress,
    [0, 0.05, 0.72, 1],
    [28, 28, 0, 0],
  );

  const floorOpacity = useTransform(
    floorProgress,
    [0, 0.05, 0.6, 1],
    [0, 0, 1, 1],
  );

  return (
    <footer
      aria-label="Blessings and Closing Invitation"
      className="relative w-full overflow-hidden parchment-glow pt-8 sm:pt-12 pb-0"
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        aria-hidden="true"
      >
        {BLESSINGS_PETALS.map((p) => (
          <svg
            key={p.id}
            viewBox="0 0 24 16"
            className={`absolute opacity-80 ${
              prefersReduced ? "" : "hero-petal"
            }`}
            style={{
              left: p.left,
              top: p.top,
              width: p.w,
              height: p.w * 0.67,
              animationDelay: p.delay,
              transform: `rotate(${p.rot}deg)`,
            }}
          >
            <path
              d="M2 8C6 1 16 1 22 7C18 14 8 15 2 8Z"
              fill="#E34B61"
              fillOpacity="0.82"
            />
          </svg>
        ))}
      </div>

      <div
        ref={headerRef}
        className="relative z-20 px-4 sm:px-8 flex flex-col items-center justify-center gap-2 sm:gap-3 pointer-events-none select-none"
      >
        <motion.img
          src="/assets/rsvp/presence.png"
          alt="Tamil blessings heading"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: tamil1Y,
                  opacity: tamil1Opacity,
                }
          }
          className="block shrink-0 w-[75%] max-w-[360px] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />

        <motion.img
          src="/assets/rsvp/greet-1.png"
          alt="Tamil blessings message"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: tamil2Y,
                  opacity: tamil2Opacity,
                }
          }
          className="block shrink-0 w-[90%] max-w-[440px] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />

        <motion.img
          src="/assets/rsvp/greet-2.png"
          alt="Tamil invitation message"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: tamil3Y,
                  opacity: tamil3Opacity,
                }
          }
          className="block shrink-0 w-[85%] max-w-[420px] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />

        <motion.img
          src="/assets/countdown/dec-lotus-big.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: lotus1Y,
                  opacity: lotus1Opacity,
                }
          }
          className="block shrink-0 w-[50%] max-w-[280px] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />
      </div>

      <div
        ref={centerRef}
        className="relative z-10 mt-2 sm:mt-4 w-full px-1 sm:px-2 flex items-center justify-center pointer-events-none select-none"
      >
        <motion.img
          src="/assets/rsvp/kalash-with-lamp.png"
          alt="Auspicious Purna Kalash with traditional brass lamps and lotus flowers"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: centerpieceY,
                  opacity: centerpieceOpacity,
                }
          }
          className="closing-center-img block object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />
      </div>

      <div
        ref={signoffRef}
        className="relative z-20 mt-2 sm:mt-4 px-4 sm:px-8 flex flex-col items-center justify-center gap-2 sm:gap-3 pointer-events-none select-none"
      >
        <motion.img
          src="/assets/rsvp/with-love.png"
          alt="Tamil closing invitation message"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: tamil4Y,
                  opacity: tamil4Opacity,
                }
          }
          className="block shrink-0 w-[85%] max-w-[420px] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />

        <motion.img
          src="/assets/rsvp/ornament-divider.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: lotus2Y,
                  opacity: lotus2Opacity,
                }
          }
          className="block shrink-0 w-[50%] max-w-[280px] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />
      </div>

      <div
        ref={floorRef}
        className="relative z-10 w-full sm:mt-5 pointer-events-none select-none overflow-hidden"
      >
        <motion.img
          src="/assets/rsvp/bottom-decor.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  y: floorY,
                  opacity: floorOpacity,
                }
          }
          className="relative block z-10 w-full h-auto object-cover object-bottom [backface-visibility:hidden] will-change-[transform,opacity]"
        />
      </div>
    </footer>
  );
}