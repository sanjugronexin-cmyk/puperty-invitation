import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";

const HERO_PETALS = [
  { id: 1, left: "32%", top: "23%", w: 14, rot: -20, delay: "0s" },
  { id: 2, left: "24%", top: "28%", w: 12, rot: 28, delay: "1.1s" },
  { id: 3, left: "70%", top: "25%", w: 15, rot: 38, delay: "0.6s" },
  { id: 4, left: "71%", top: "33%", w: 11, rot: -32, delay: "1.8s" },
  { id: 5, left: "21%", top: "35%", w: 13, rot: 15, delay: "2.3s" },
];

const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export function OpeningParallaxStage() {
  const stageRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [isOpened, setIsOpened] = useState(false);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  const hasOpenedRef = useRef(false);

  useLayoutEffect(() => {
    if (isAnimationComplete) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousTouchAction = body.style.touchAction;
    const previousOverscroll = body.style.overscrollBehavior;
    const previousRestoration = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.touchAction = "none";
    body.style.overscrollBehavior = "none";

    const preventScroll = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
      }
    };

    const preventScrollKeys = (event: KeyboardEvent) => {
      const scrollKeys = [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ];

      if (
        event.target instanceof HTMLElement &&
        event.target.closest("button, input, textarea, select, a")
      ) {
        return;
      }

      if (scrollKeys.includes(event.key)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, {
      passive: false,
    });

    window.addEventListener("touchmove", preventScroll, {
      passive: false,
    });

    window.addEventListener("keydown", preventScrollKeys);

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.touchAction = previousTouchAction;
      body.style.overscrollBehavior = previousOverscroll;

      window.history.scrollRestoration = previousRestoration;

      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
    };
  }, [isAnimationComplete]);

  const handleOpenInvitation = () => {
    if (hasOpenedRef.current) return;

    hasOpenedRef.current = true;

    window.dispatchEvent(
      new CustomEvent("invitation:start-audio")
    );

    setIsOpened(true);

    if (prefersReduced) {
      setIsAnimationComplete(true);
    }
  };

  const getTransition = (
    duration: number,
    delay: number = 0
  ) => ({
    duration: prefersReduced ? 0 : duration,
    delay: prefersReduced ? 0 : delay,
    ease: CINEMATIC_EASE,
  });

  return (
    <section
      ref={stageRef}
      aria-label="Sacred Temple Entrance and Welcome"
      className="relative w-full h-[100svh] overflow-hidden bg-[#F4F3EB]"
    >
      <div className="relative w-full h-full overflow-hidden">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] z-0 overflow-hidden"
        >
          <div className="absolute inset-0">
            <img
              src="/assets/hero/thinnai.png"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              draggable={false}
              className="w-full h-auto object-contain object-top"
            />
          </div>

          <svg
            viewBox="0 0 720 320"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <path
              d="M0 40 L720 110 L720 320 L0 320 Z"
              fill="#DDE3CB"
              fillOpacity="0.6"
            />

            <path
              d="M0 245 L720 190 L720 320 L0 320 Z"
              fill="#E1E6CE"
              fillOpacity="0.85"
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpened ? 1 : 0 }}
          transition={getTransition(1.2, 1)}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          aria-hidden="true"
        >
          {HERO_PETALS.map((p) => (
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
        </motion.div>

        <div className="relative z-20 w-full flex flex-col items-center pointer-events-none select-none">

          <motion.div
            initial={{
              y: "-65%",
              opacity: 0,
            }}
            animate={{
              y: isOpened ? "0%" : "-65%",
              opacity: isOpened ? 1 : 0,
            }}
            transition={getTransition(1.5, 0.35)}
            className="w-full will-change-[transform,opacity]"
          >
            <img
              src="/assets/hero/marigold-top.png"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              draggable={false}
              className="block w-full h-auto object-contain object-top"
            />
          </motion.div>

          <motion.div
            initial={{
              y: -24,
              opacity: 0,
            }}
            animate={{
              y: isOpened ? 0 : -24,
              opacity: isOpened ? 1 : 0,
            }}
            transition={getTransition(1.3, 0.75)}
            className="ganesha-row flex items-center justify-center w-full px-4 will-change-[transform,opacity]"
          >
            <img
              src="/assets/hero/ganesha.png"
              alt="Lord Ganesha"
              loading="eager"
              decoding="async"
              draggable={false}
              className="block w-[44%] max-w-[300px] h-auto object-contain"
            />
          </motion.div>

          <motion.div
            initial={{
              y: 22,
              opacity: 0,
            }}
            animate={{
              y: isOpened ? 0 : 22,
              opacity: isOpened ? 1 : 0,
            }}
            transition={getTransition(1.2, 1)}
            className="mt-1 sm:mt-1.5 flex items-center justify-center w-full px-4 will-change-[transform,opacity]"
          >
            <img
              src="/assets/hero/title.png"
              alt="அழைப்பிதழ்"
              loading="eager"
              decoding="async"
              draggable={false}
              className="block w-[62%] max-w-[360px] h-auto object-contain"
            />
          </motion.div>
        </div>

        <motion.img
          src="/assets/hero/banana-left.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          initial={{
            x: -90,
            opacity: 0,
          }}
          animate={{
            x: isOpened ? 0 : -90,
            opacity: isOpened ? 1 : 0,
          }}
          transition={getTransition(1.5, 0.9)}
          className="pointer-events-none select-none absolute left-0 top-[21.5%] z-10 edge-leaf object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />

        <motion.img
          src="/assets/hero/banana-right.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          initial={{
            x: 90,
            opacity: 0,
          }}
          animate={{
            x: isOpened ? 0 : 90,
            opacity: isOpened ? 1 : 0,
          }}
          transition={getTransition(1.5, 0.9)}
          className="pointer-events-none select-none absolute right-0 top-[21.5%] z-10 edge-leaf object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />

        <motion.div
          initial={{
            y: "26%",
            opacity: 0,
          }}
          animate={{
            y: isOpened ? "0%" : "26%",
            opacity: isOpened ? 1 : 0,
          }}
          transition={getTransition(1.8, 0.5)}
          className="pointer-events-none select-none absolute inset-x-0 bottom-[21.5%] z-10 flex items-end justify-center will-change-[transform,opacity]"
        >
          <img
            src="/assets/hero/temple-gopuram.png"
            alt="Dravidian Temple Gopuram"
            loading="eager"
            decoding="async"
            draggable={false}
            className="block w-[108%] sm:w-[92%] max-w-[660px] max-h-[58svh] sm:max-h-[54svh] h-auto object-contain object-bottom"
          />
        </motion.div>

        <div className="pointer-events-none select-none absolute bottom-[9%] inset-x-0 z-20 flex items-end justify-center">
          <motion.img
            src="/assets/hero/girl-sitting.png"
            alt="Sitting Girl"
            loading="eager"
            decoding="async"
            draggable={false}
            initial={{
              y: "150%",
              opacity: 0,
            }}
            animate={{
              y: isOpened ? "0%" : "150%",
              opacity: isOpened ? 1 : 0,
            }}
            transition={getTransition(1.8, 1.2)}
            onAnimationComplete={() => {
              if (hasOpenedRef.current) {
                setIsAnimationComplete(true);
              }
            }}
            className="block h-[min(34svh,70vw)] max-h-[350px] max-w-[100vw] w-auto object-contain object-bottom [backface-visibility:hidden] will-change-[transform,opacity]"
          />
        </div>

        <motion.img
          src="/assets/hero/lamp-left-home.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          initial={{
            x: -90,
            opacity: 0,
          }}
          animate={{
            x: isOpened ? 0 : -90,
            opacity: isOpened ? 1 : 0,
          }}
          transition={getTransition(1.4, 1.1)}
          className="pointer-events-none select-none absolute left-[15px] bottom-[8%] z-20 edge-lamp max-w-[210px] object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />

        <motion.img
          src="/assets/hero/lamp-right-home.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          initial={{
            x: 90,
            opacity: 0,
          }}
          animate={{
            x: isOpened ? 0 : 90,
            opacity: isOpened ? 1 : 0,
          }}
          transition={getTransition(1.4, 1.1)}
          className="pointer-events-none select-none absolute right-[15px] bottom-[9%] z-20 edge-lamp-right max-w-[210px] object-contain [backface-visibility:hidden] will-change-[transform,opacity]"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-30 flex items-stretch"
        aria-hidden="true"
      >
        <motion.div
          initial={{ x: "0%" }}
          animate={{
            x: isOpened ? "-104%" : "0%",
          }}
          transition={getTransition(2.2)}
          className="w-1/2 shrink-0 h-full overflow-hidden border-r border-[#2D0A03]/70 [backface-visibility:hidden] will-change-transform"
        >
          <img
            src="/assets/wedding/door-left.png"
            alt="Left carved teakwood temple door"
            loading="eager"
            decoding="async"
            draggable={false}
            className="block w-full h-full object-cover object-right select-none"
          />
        </motion.div>

        <motion.div
          initial={{ x: "0%" }}
          animate={{
            x: isOpened ? "104%" : "0%",
          }}
          transition={getTransition(2.2)}
          className="w-1/2 shrink-0 h-full overflow-hidden border-l border-[#2D0A03]/70 [backface-visibility:hidden] will-change-transform"
        >
          <img
            src="/assets/wedding/door-right.png"
            alt="Right carved teakwood temple door"
            loading="eager"
            decoding="async"
            draggable={false}
            className="block w-full h-full object-cover object-left select-none"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 1 }}
        animate={{
          opacity: isOpened ? 0 : 1,
          y: isOpened ? 12 : 0,
        }}
        transition={getTransition(0.35)}
        className="absolute bottom-7 inset-x-0 z-40 flex justify-center pointer-events-none"
      >
        <motion.button
          type="button"
          onClick={handleOpenInvitation}
          disabled={isOpened}
          aria-label="Open invitation with music"
          whileTap={
            prefersReduced
              ? undefined
              : { scale: 0.95 }
          }
          className={`flex flex-col items-center gap-1 px-5 py-2 rounded-md bg-[#3A0A02]/90 border border-[#D4A13B]/75 text-[#FDF4DE] cursor-pointer select-none shadow-lg focus-visible:ring-2 focus-visible:ring-[#D4A13B] ${
            isOpened
              ? "pointer-events-none"
              : "pointer-events-auto"
          }`}
        >
          <span className="text-[11px] tracking-[0.2em] uppercase font-medium">
            Tap to Open
          </span>

          <motion.span
            animate={
              prefersReduced || isOpened
                ? { y: 0 }
                : { y: [0, 4, 0] }
            }
            transition={{
              duration: 1.4,
              repeat:
                prefersReduced || isOpened
                  ? 0
                  : Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-4 h-4 text-[#E3BA58]" />
          </motion.span>
        </motion.button>
      </motion.div>

      {isAnimationComplete && (
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={getTransition(0.8)}
          className="absolute bottom-3 inset-x-0 z-20 flex flex-col items-center justify-center gap-0.5 pointer-events-none select-none"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#6B0F0D]">
            Scroll to Explore
          </span>

          <motion.span
            animate={
              prefersReduced
                ? { y: 0 }
                : { y: [0, 4, 0] }
            }
            transition={{
              duration: 1.5,
              repeat: prefersReduced ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-4 h-4 text-[#6B0F0D]" />
          </motion.span>
        </motion.div>
      )}
    </section>
  );
}