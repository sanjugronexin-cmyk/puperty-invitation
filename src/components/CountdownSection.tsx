import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const COUNTDOWN_PETALS = [
  { id: 1, left: "27%", top: "14%", w: 12, rot: -18, delay: "0.2s" },
  { id: 2, left: "68%", top: "16%", w: 13, rot: 26, delay: "1.3s" },
  { id: 3, left: "84%", top: "18%", w: 11, rot: -32, delay: "0.8s" },
  { id: 4, left: "87%", top: "28%", w: 12, rot: 22, delay: "2.1s" },
  { id: 5, left: "10%", top: "70%", w: 13, rot: -15, delay: "1.5s" },
  { id: 6, left: "82%", top: "65%", w: 12, rot: 35, delay: "0.5s" },
  { id: 7, left: "6%", top: "57%", w: 11, rot: 14, delay: "2.6s" },
];

export function CountdownSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 90%", "end 0%"],
  });

  const topGarlandY = useTransform(
    scrollYProgress,
    [0, 0.05, 0.42, 1],
    ["-42%", "-42%", "0%", "0%"],
  );

  const topGarlandOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.28, 1],
    [0, 0, 1, 1],
  );

  const tamil1Y = useTransform(
    scrollYProgress,
    [0, 0.05, 0.2, 1],
    [30, 30, 0, 0],
  );

  const tamil1Opacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.2, 1],
    [0, 0, 1, 1],
  );

  const lotus1Y = useTransform(
    scrollYProgress,
    [0, 0.1, 0.25, 1],
    [12, 12, 0, 0],
  );

  const lotus1Opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.25, 1],
    [0, 0, 1, 1],
  );

  const lotus2Y = useTransform(
    scrollYProgress,
    [0, 0.2, 0.45, 1],
    [12, 12, 0, 0],
  );

  const lotus2Opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.45, 1],
    [0, 0, 1, 1],
  );

  const lotus3Y = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 1],
    [12, 12, 0, 0],
  );

  const lotus3Opacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 1],
    [0, 0, 1, 1],
  );

  const centerImageY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.45, 1],
    [52, 52, 0, 0],
  );

  const centerImageOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 1],
    [0, 0, 1, 1],
  );

  const bottomImageY = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 1],
    [30, 30, 0, 0],
  );

  const bottomImageOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.45, 1],
    [0, 0, 1, 1],
  );

  const leftSlideX = useTransform(
    scrollYProgress,
    [0, 0.1, 0.46, 1],
    [-74, -74, 0, 0],
  );

  const rightSlideX = useTransform(
    scrollYProgress,
    [0, 0.1, 0.46, 1],
    [74, 74, 0, 0],
  );

  const sideOpacity = useTransform(
    scrollYProgress,
    [0, 0.09, 0.4, 1],
    [0, 0, 1, 1],
  );

  const centralLampY = useTransform(
    scrollYProgress,
    [0, 0.14, 0.5, 1],
    [76, 76, 0, 0],
  );

  const centralLampOpacity = useTransform(
    scrollYProgress,
    [0, 0.14, 0.45, 1],
    [0, 0, 1, 1],
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Puberty Ceremony Invitation"
      className="relative w-full h-[185svh]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden parchment-glow">

        <div
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          aria-hidden="true"
        >
          {COUNTDOWN_PETALS.map((p) => (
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

        <motion.div
          style={
            prefersReduced
              ? {}
              : {
                  y: topGarlandY,
                  opacity: topGarlandOpacity,
                }
          }
          className="pointer-events-none select-none absolute inset-x-0 top-0 z-20 w-full will-change-transform"
        >
          <img
            src="/assets/countdown/top-garland.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="w-full h-auto object-contain object-top"
          />
        </motion.div>

        <div className="relative z-20 h-full w-full flex flex-col items-center justify-center pt-[8svh] pb-[22svh] px-4 sm:px-8 gap-1 sm:gap-2 pointer-events-none select-none">

          <motion.img
            src="/assets/couple/dec-lotus.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            style={
              prefersReduced
                ? {}
                : {
                    y: tamil1Y,
                    opacity: tamil1Opacity,
                  }
            }
            className="w-[15%] h-auto object-contain will-change-transform"
          />

          <motion.img
            src="/assets/countdown/title.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            style={
              prefersReduced
                ? {}
                : {
                    y: tamil1Y,
                    opacity: tamil1Opacity,
                  }
            }
            className="w-[55%] h-auto object-contain will-change-transform"
          />

          <motion.img
            src="/assets/couple/jothisha-name.png"
            alt="Tamil invitation heading"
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
            className="block w-[90%] max-w-[300px] max-h-[6svh] h-auto object-contain will-change-[transform,opacity]"
          />

          {/* <motion.img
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
                    z: 0.01,
                  }
            }
            className="block mb-3 shrink-0 w-[50%] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
          /> */}

          <div className="w-full my-3! min-h-0 flex justify-center items-center">
            <motion.img
              src="/assets/countdown/joshitha-profile.png"
              alt="Ceremony illustration"
              loading="eager"
              decoding="async"
              draggable={false}
              style={
                prefersReduced
                  ? {}
                  : {
                      y: centerImageY,
                      opacity: centerImageOpacity,
                      z: 0.01,
                    }
              }
              className="block w-[70%] max-w-[400px] max-h-[28svh] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
            />
          </div>

          {/* <motion.img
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
                    y: lotus2Y,
                    opacity: lotus2Opacity,
                    z: 0.01,
                  }
            }
            className="block mt-3 shrink-0 w-[50%] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
          /> */}

          <motion.img
            src="/assets/countdown/bottom-content.png"
            alt="Ceremony invitation information"
            loading="eager"
            decoding="async"
            draggable={false}
            style={
              prefersReduced
                ? {}
                : {
                    y: bottomImageY,
                    opacity: bottomImageOpacity,
                  }
            }
            className="block w-[120%]! h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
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
                    y: lotus3Y,
                    opacity: lotus3Opacity,
                    z: 0.01,
                  }
            }
            className="block shrink-0 w-[50%] h-auto object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
          />

        </div>

        <motion.img
          src="/assets/countdown/peacock-left.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: leftSlideX,
                  opacity: sideOpacity,
                }
          }
          className="pointer-events-none select-none absolute left-0 bottom-0 z-10 w-[34%] max-w-[184px] max-h-[23svh] h-auto object-contain object-left-bottom will-change-transform"
        />

        <motion.img
          src="/assets/countdown/pea-leaf-left.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: leftSlideX,
                  opacity: sideOpacity,
                }
          }
          className="pointer-events-none select-none absolute left-0 bottom-0 z-10 w-[20%] max-w-[160px] max-h-[14svh] h-auto object-contain object-left-bottom will-change-transform"
        />

        <motion.div
          style={
            prefersReduced
              ? {}
              : {
                  y: centralLampY,
                  opacity: centralLampOpacity,
                }
          }
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-10 flex justify-center will-change-transform"
        >
          <img
            src="/assets/countdown/peak-element.png"
            alt="Traditional brass Kuthuvilakku oil lamp"
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-[46%] max-w-[370px] max-h-[22svh] h-auto object-contain object-bottom"
          />
        </motion.div>

        <motion.img
          src="/assets/countdown/peacock-right.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: rightSlideX,
                  opacity: sideOpacity,
                }
          }
          className="pointer-events-none select-none absolute right-0 bottom-0 z-10 w-[34%] max-w-[228px] max-h-[23svh] h-auto object-contain object-right-bottom will-change-transform"
        />

        <motion.img
          src="/assets/countdown/pea-leaf-right.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: rightSlideX,
                  opacity: sideOpacity,
                }
          }
          className="pointer-events-none select-none absolute right-0 bottom-0 z-10 w-[20%] max-w-[160px] max-h-[14svh] h-auto object-contain object-right-bottom will-change-transform"
        />

      </div>
    </section>
  );
}