import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { Calendar, Clock } from "lucide-react";
import {
  JasmineDivider,
  ScrollFlourishDivider,
} from "./Ornaments";
import { ScrollLetters } from "./ScrollLetters";

const MAPS_DIRECTIONS_URL =
  "https://maps.app.goo.gl/BGv2YXpMeD9tgdUT6";

const GOOGLE_CALENDAR_SAVE_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=Joshitha+Puperty" +
  "&dates=20261213/20261213" +
  "&ctz=Asia/Kolkata" +
  "&details=Together+with+our+families%2C+we+heartly+invite+you+to+the+puperty." +
  "&location=YMCA+Auditorium%2C+Purasaiwakkam%2C+Chennai";

export function VenueSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const prefersReduced = useReducedMotion();

  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ["start 95%", "end 0%"],
  });

  const lotus1Y = useTransform(
    headerProgress,
    [0, 0.05, 0.2, 1],
    [12, 12, 0, 0],
  );

  const lotus1Opacity = useTransform(
    headerProgress,
    [0, 0.05, 0.2, 1],
    [0, 0, 1, 1],
  );

  const tamil1Y = useTransform(
    headerProgress,
    [0, 0.1, 0.25, 1],
    [30, 30, 0, 0],
  );

  const tamil1Opacity = useTransform(
    headerProgress,
    [0, 0.1, 0.25, 1],
    [0, 0, 1, 1],
  );

  const lotus2Y = useTransform(
    headerProgress,
    [0, 0.15, 0.3, 1],
    [12, 12, 0, 0],
  );

  const lotus2Opacity = useTransform(
    headerProgress,
    [0, 0.15, 0.3, 1],
    [0, 0, 1, 1],
  );

  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start 95%", "end 0%"],
  });

  const mandapamY = useTransform(
    stageProgress,
    [0, 0.04, 0.34, 1],
    [48, 48, 0, 0],
  );

  const mandapamOpacity = useTransform(
    stageProgress,
    [0, 0.04, 0.26, 1],
    [0, 0, 1, 1],
  );

  const leafLeftX = useTransform(
    stageProgress,
    [0, 0.04, 0.32, 1],
    [-68, -68, 0, 0],
  );

  const leafRightX = useTransform(
    stageProgress,
    [0, 0.04, 0.32, 1],
    [68, 68, 0, 0],
  );

  const { scrollYProgress: detailsProgress } = useScroll({
    target: detailsRef,
    offset: ["start 95%", "end 0%"],
  });

  const detailsY = useTransform(
    detailsProgress,
    [0, 0.04, 0.3, 1],
    [28, 28, 0, 0],
  );

  const detailsOpacity = useTransform(
    detailsProgress,
    [0, 0.04, 0.24, 1],
    [0, 0, 1, 1],
  );

  const { scrollYProgress: bottomProgress } = useScroll({
    target: bottomRef,
    offset: ["start 98%", "end 0%"],
  });

  const flowerLeftX = useTransform(
    bottomProgress,
    [0, 0.02, 0.26, 1],
    [-60, -60, 0, 0],
  );

  const flowerRightX = useTransform(
    bottomProgress,
    [0, 0.02, 0.26, 1],
    [60, 60, 0, 0],
  );

  const flowerOpacity = useTransform(
    bottomProgress,
    [0, 0.02, 0.22, 1],
    [0, 0, 1, 1],
  );

  return (
    <section
      aria-label="Puberty Ceremony Venue and Directions"
      className="relative w-full overflow-hidden parchment-surface pt-10 sm:pt-14 pb-10 sm:pb-14"
    >
      <div
        ref={headerRef}
        className="relative z-20 px-4 sm:px-8 flex flex-col items-center justify-center gap-1 sm:gap-2 text-center pointer-events-none select-none"
      >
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
          className="block shrink-0 w-[50%] max-w-[280px] h-auto object-contain will-change-[transform,opacity]"
        />

        <motion.img
          src="/assets/venue/title.png"
          alt="Tamil ceremony invitation"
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
          className="block shrink-0 w-[65%] max-w-[400px] h-auto object-contain will-change-[transform,opacity]"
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
                  y: lotus2Y,
                  opacity: lotus2Opacity,
                }
          }
          className="block shrink-0 w-[50%] max-w-[280px] h-auto object-contain will-change-[transform,opacity]"
        />
      </div>

      <div
        ref={stageRef}
        className="relative z-10 mt-5 sm:mt-7 w-full"
      >
        <motion.img
          src="/assets/venue/banana-left.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: leafLeftX,
                  opacity: mandapamOpacity,
                }
          }
          className="pointer-events-none select-none absolute left-0 -top-6 sm:-top-12 z-20 w-[20%] max-w-[152px] h-auto object-contain will-change-transform"
        />

        <motion.img
          src="/assets/venue/banana-right.png"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: leafRightX,
                  opacity: mandapamOpacity,
                }
          }
          className="pointer-events-none select-none absolute right-0 -top-6 sm:-top-12 z-20 w-[20%] max-w-[152px] h-auto object-contain will-change-transform"
        />

        <motion.div
          style={
            prefersReduced
              ? {}
              : {
                  y: mandapamY,
                  opacity: mandapamOpacity,
                }
          }
          className="w-full will-change-transform"
        >
          <img
            src="/assets/venue/kalyana-mandapam.png"
            alt="Kalyana Mandapam traditional ceremony hall entrance"
            loading="eager"
            decoding="async"
            draggable={false}
            className="mandapam-img select-none pointer-events-none"
          />
        </motion.div>
      </div>

      <div ref={detailsRef}>
        <motion.div
          style={
            prefersReduced
              ? {}
              : {
                  y: detailsY,
                  opacity: detailsOpacity,
                }
          }
          className="relative z-20 mt-4 sm:mt-6 px-4 text-center flex flex-col items-center will-change-transform"
        >
          <div className="flex items-center justify-center gap-3 w-full max-w-[340px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8962E]" />

            <span className="h-[1px] flex-1 bg-[#C8962E]" />

            <span className="font-serif-inv text-sm sm:text-base tracking-[0.16em] uppercase text-[#6B0F0D] font-medium px-1">
              VENUE
            </span>

            <span className="h-[1px] flex-1 bg-[#C8962E]" />

            <span className="w-1.5 h-1.5 rounded-full bg-[#C8962E]" />
          </div>

          <h3 className="font-serif-inv text-2xl sm:text-4xl font-bold text-[#6B0F0D] mt-2 tracking-wide">
            <ScrollLetters
              text="YMCA Auditorium"
              progress={detailsProgress}
              start={0.08}
              end={0.26}
              fromX={-10}
            />
          </h3>

          <p className="font-serif-inv text-sm font-semibold sm:text-base text-[#5A1812] mt-1.5 leading-relaxed">
            6, Purasaiwalkam Bridge, 74, Ritherdon Rd, Vepery, Purasaiwakkam
            <br />
            Chennai, Tamil Nadu 600007
          </p>

          <JasmineDivider className="mt-4 sm:mt-5" />

          <div className="mt-4 sm:mt-5 grid grid-cols-2 items-center w-full max-w-[540px]">
            <div className="flex flex-col items-center pr-3 sm:pr-6 border-r border-[#C8962E]">
              <div className="flex items-center gap-1.5 text-[#6B0F0D]">
                <Calendar
                  className="w-4 h-4 sm:w-5 sm:h-5 text-[#C8962E]"
                  strokeWidth={1.8}
                />

                <span className="font-serif-inv text-xs sm:text-sm tracking-[0.12em] uppercase font-medium">
                  DATE
                </span>
              </div>

              <p className="font-serif-inv italic text-sm sm:text-lg text-[#6B0F0D] mt-1 font-semibold">
                13 December 2026
              </p>
            </div>

            <div className="flex flex-col items-center pl-3 sm:pl-6">
              <div className="flex items-center gap-1.5 text-[#6B0F0D]">
                <Clock
                  className="w-4 h-4 sm:w-5 sm:h-5 text-[#C8962E]"
                  strokeWidth={1.8}
                />

                <span className="font-serif-inv text-xs sm:text-sm tracking-[0.12em] uppercase font-medium">
                  TIME
                </span>
              </div>

              <p className="font-serif-inv italic text-sm sm:text-lg text-[#6B0F0D] mt-1 font-semibold">
                6:00 PM onwards
              </p>
            </div>
          </div>

          <div className="mt-3.5 sm:mt-4">
            <a
              href={GOOGLE_CALENDAR_SAVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm border border-[#C8962E] bg-[#FDF5E2] hover:bg-[#FAF0D4] active:scale-[0.98] text-[#6B0F0D] font-serif-inv text-[11px] sm:text-xs tracking-[0.08em] uppercase font-medium transition-all"
            >
              <Calendar
                className="w-3.5 h-3.5 text-[#7A1210]"
                strokeWidth={1.8}
              />

              <span>Save the Date in Google Calendar</span>
            </a>
          </div>

          <ScrollFlourishDivider className="mt-4 sm:mt-5 max-w-[300px] sm:max-w-[360px]" />

          <div className="mt-5 sm:mt-6 relative z-20 flex justify-center w-full">
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get Directions to YMCA Auditorium in Google Maps"
              className="group relative inline-flex items-center justify-center w-[76%] max-w-[330px] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B0F0D]"
            >
              <img
                src="/assets/venue/location-ornament.png"
                alt=""
                aria-hidden="true"
                decoding="async"
                draggable={false}
                className="w-full h-auto object-contain select-none pointer-events-none"
              />

              <span className="absolute inset-0 flex items-center justify-center pl-[17%] pr-[9%] text-white font-serif-inv text-[11px] min-[390px]:text-xs sm:text-sm tracking-[0.12em] sm:tracking-[0.14em] uppercase font-semibold whitespace-nowrap">
                GET DIRECTIONS
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      <div
        ref={bottomRef}
        className="pointer-events-none select-none"
      >
        <motion.img
          src="/assets/venue/bottom-flower-left.png"
          alt=""
          aria-hidden="true"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: flowerLeftX,
                  opacity: flowerOpacity,
                }
          }
          className="absolute left-0 bottom-0 z-10 w-[23%] max-w-[166px] h-auto object-contain will-change-transform"
        />

        <motion.img
          src="/assets/venue/bottom-flower-right.png"
          alt=""
          aria-hidden="true"
          decoding="async"
          draggable={false}
          style={
            prefersReduced
              ? {}
              : {
                  x: flowerRightX,
                  opacity: flowerOpacity,
                }
          }
          className="absolute right-0 bottom-0 z-10 w-[23%] max-w-[166px] h-auto object-contain will-change-transform"
        />
      </div>
    </section>
  );
}