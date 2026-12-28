import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
} from "lucide-react";

import { SoundtrackPlayer } from "./SoundtrackPlayer";
import musicImg from "../assets/images/neighbourhood_softcore.jpg";
import foodImg from "../assets/images/food_waffle.webp";
import travelImg from "../assets/images/wanderlust_summit.jpg";
import designImg from "../assets/images/polaroid_design_1797753849253.webp";

interface PersonalPlate {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  reflection: string;
  currentNote?: string;
  detailLine: string;
  image: string;
  alt: string;
  fallbackGradient: string;
  objectPosition: string;
}

const PLATES: PersonalPlate[] = [
  {
    id: "music",
    number: "01",
    title: "Soundtrack",
    subtitle: "The Weeknd · The Neighbourhood",
    reflection:
      "Mostly The Weeknd, The Neighbourhood, and Hindi tracks on repeat.",
    currentNote: "Currently listening to Softcore by The Neighbourhood.",
    detailLine: "On loop after midnight · Analog warmth",
    image: musicImg,
    alt: "The Neighbourhood — Hard To Imagine The Neighbourhood Ever Changing album cover",
    fallbackGradient: "from-[#2B2920] via-[#1C1A15] to-[#11100E]",
    objectPosition: "center center",
  },
  {
    id: "food",
    number: "02",
    title: "Comfort food",
    subtitle: "Coffee · Desserts · Pasta · Fries",
    reflection:
      "Coffee, desserts, creamy pasta, and crispy fries—always.",
    detailLine: "Quiet corners · Good company",
    image: foodImg,
    alt: "Close-up of a crisp waffle drizzled with dark, milk, and white chocolate sauces and topped with chocolate chips in a white paper tray",
    fallbackGradient: "from-[#5A4234] via-[#886953] to-[#32241C]",
    objectPosition: "center 48%",
  },
  {
    id: "travel",
    number: "03",
    title: "Wanderlust",
    subtitle: "Travelling · Trekking · Hikes",
    reflection:
      "Trekking, mountain hikes, and chasing a bit of adventure.",
    detailLine: "Window seat · Open horizons",
    image: travelImg,
    alt: "Standing on a rocky mountain summit overlooking a vast sea of clouds and distant peaks under a crisp blue sky",
    fallbackGradient: "from-[#3F435E] via-[#6B6488] to-[#1E2034]",
    objectPosition: "center 72%",
  },
  {
    id: "design",
    number: "04",
    title: "Visual craft",
    subtitle: "Designing · Posters · Canva",
    reflection:
      "Designing posters, itineraries, and visual layouts on Canva.",
    detailLine: "Proportion · Texture · Restraint",
    image: designImg,
    alt: "Serene wooden studio desk with lilac and cream paper swatches fanned across an open sketchbook",
    fallbackGradient: "from-[#4A316B] via-[#7A5DA0] to-[#231636]",
    objectPosition: "center 50%",
  },
];

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export function PersonalEditorialSpread() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);

  const activePlate = PLATES[activeIndex];

  // Subtle physical parallax inside the photograph frame
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-nx * 14);
    rawY.set(-ny * 10);
  };

  const handleStageMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % PLATES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + PLATES.length) % PLATES.length);
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, goNext, goPrev]);

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-8 md:px-12 pt-8 pb-12 md:pt-10 md:pb-16 font-sora"
    >
      {/* Top quiet hairline framing the spread */}
      <div
        aria-hidden="true"
        className="w-full h-px bg-[#D6CBFF]/70 dark:bg-white/[0.08] mb-6 sm:mb-8 md:mb-10"
      />

      {/* Asymmetric Monograph Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-11 lg:gap-12 items-center">
        {/* LEFT COLUMN: Editorial Headline & Interactive Chapter Index */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-[#583C7E]/75 dark:text-[#9E98AB] block mb-2.5 sm:mb-3">
              Off the clock
            </span>

            <h2
              id="beyond-heading"
              className="font-fraunces text-[30px] sm:text-[42px] md:text-[48px] lg:text-[50px] font-bold tracking-tight text-[#34154E] dark:text-[#F5F3FA] leading-[1.05] text-balance"
            >
              Life outside{" "}
              <span className="font-fraunces italic font-normal text-[#583C7E] dark:text-[#C4B5FD]">
                the viewport.
              </span>
            </h2>
          </div>

          {/* Interactive Hairline-Divided Index */}
          <div
            role="tablist"
            aria-label="Personal interests"
            className="mt-7 sm:mt-9 lg:mt-11 border-t border-[#D6CBFF]/80 dark:border-white/[0.1]"
          >
            {PLATES.map((plate, idx) => {
              const isActive = idx === activeIndex;

              return (
                <div
                  key={plate.id}
                  className="relative border-b border-[#D6CBFF]/80 dark:border-white/[0.1]"
                >
                  {/* Luminous gliding active rule */}
                  {isActive && (
                    <motion.div
                      layoutId="active-editorial-rule"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                      className="pointer-events-none absolute -top-px inset-x-0 h-[1.5px] bg-[#34154E] dark:bg-[#C4B5FD]"
                    />
                  )}

                  <button
                    type="button"
                    role="tab"
                    id={`plate-tab-${plate.id}`}
                    aria-selected={isActive}
                    aria-controls={`plate-panel-${plate.id}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className="group w-full py-3.5 sm:py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B5CF6]/60"
                  >
                    <div
                      className={`flex items-baseline gap-3 sm:gap-4 transition-transform duration-300 ease-out ${
                        isActive ? "translate-x-1 sm:translate-x-1.5" : "group-hover:translate-x-1"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10.5px] sm:text-[11px] tabular-nums transition-colors duration-200 ${
                          isActive
                            ? "text-[#34154E] font-semibold dark:text-[#C4B5FD]"
                            : "text-[#583C7E]/80 dark:text-[#B4ACC8]"
                        }`}
                      >
                        {plate.number}
                      </span>
                      <span
                        className={`font-fraunces text-[21px] sm:text-[26px] md:text-[28px] leading-none tracking-[-0.015em] transition-all duration-300 ${
                          isActive
                            ? "italic font-normal text-[#34154E] dark:text-[#F5F3FA]"
                            : "font-normal text-[#34154E]/75 dark:text-[#D5CEE3] group-hover:text-[#34154E] dark:group-hover:text-white"
                        }`}
                      >
                        {plate.title}
                      </span>
                    </div>

                    {/* Expanding Editorial Reflection */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key={`desc-${plate.id}`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pl-7 sm:pl-9 pt-2.5 sm:pt-3 pr-2 text-[13px] sm:text-[13.5px] leading-[1.65] text-[#4B3966] dark:text-[#CFC8DF] max-w-[44ch]">
                            {plate.reflection}
                          </p>
                          {plate.currentNote && (
                            <p className="pl-7 sm:pl-9 pt-2 pr-2 text-[12px] sm:text-[12.5px] italic text-[#583C7E] dark:text-[#C4B5FD]">
                              {plate.currentNote}
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Uniform Square Plate Stage & Contact Sheet Strip */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="w-full max-w-[540px] mx-auto lg:ml-auto lg:mr-0 flex flex-col gap-3.5 sm:gap-4">
            {/* Primary Framed Viewport — identical square size across all four plates */}
            <div
              ref={stageRef}
              id={`plate-panel-${activePlate.id}`}
              role="tabpanel"
              aria-labelledby={`plate-tab-${activePlate.id}`}
              onMouseMove={activePlate.id === "music" ? undefined : handleStageMouseMove}
              onMouseLeave={activePlate.id === "music" ? undefined : handleStageMouseLeave}
              className="group relative aspect-square w-full overflow-hidden rounded-[20px] sm:rounded-[22px] bg-[#161124] border border-[#34154E]/[0.08] dark:border-white/[0.1] shadow-[0_26px_70px_rgba(52,21,78,0.13)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
            >
            {activePlate.id === "music" ? (
              <div className="relative w-full h-full">
                {!lightboxOpen ? (
                  <SoundtrackPlayer />
                ) : (
                  <div className="relative w-full h-full overflow-hidden bg-[#1D1B16]">
                    <img
                      src={activePlate.image}
                      alt={activePlate.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Top-right subtle expand affordance */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open fullscreen player"
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-[11.5px] font-medium text-white bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 transition-all duration-200 cursor-pointer opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 min-h-[34px] sm:min-h-[38px]"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <>
                {/* Cross-dissolving Photograph Layer with gentle parallax */}
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={activePlate.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.07 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.99 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.15 : 0.72,
                      ease: EDITORIAL_EASE,
                    }}
                    style={{ x: parallaxX, y: parallaxY }}
                    className={`absolute -inset-4 bg-gradient-to-br ${activePlate.fallbackGradient} transform-gpu will-change-transform`}
                  >
                    {!failedImages[activePlate.id] && (
                      <img
                        src={activePlate.image}
                        alt={activePlate.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: activePlate.objectPosition }}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [activePlate.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover select-none"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Soft bottom scrim for legible title */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/8 to-transparent"
                />

                {/* Clickable area to open unobstructed fullscreen viewer */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`View ${activePlate.title} photograph fullscreen`}
                  className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70"
                />

                {/* Top-right subtle expand affordance */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open fullscreen plate viewer"
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-[11.5px] font-medium text-white bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 transition-all duration-200 cursor-pointer opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 min-h-[34px] sm:min-h-[38px]"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                {/* Bottom Gallery Title */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`cap-${activePlate.id}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="font-fraunces italic text-[22px] sm:text-[30px] leading-tight text-white"
                    >
                      {activePlate.title}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </>
            )}
            </div>

            {/* Film Contact Sheet Proof Strip */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {PLATES.map((plate, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`thumb-${plate.id}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${plate.title}`}
                  aria-pressed={isActive}
                  className="group relative text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/70 rounded-[10px]"
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-gradient-to-br ${plate.fallbackGradient} transition-all duration-300 ${
                      isActive
                        ? "opacity-100 ring-1 ring-[#34154E]/35 dark:ring-[#C4B5FD]/60"
                        : "opacity-70 grayscale-[25%] hover:opacity-95 hover:grayscale-0"
                    }`}
                  >
                    {!failedImages[plate.id] && (
                      <img
                        src={plate.image}
                        alt=""
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: plate.objectPosition }}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <span
                    className={`mt-1.5 sm:mt-2 block px-0.5 text-[10.5px] sm:text-[11px] truncate transition-colors ${
                      isActive
                        ? "font-semibold text-[#34154E] dark:text-[#F5F3FA]"
                        : "text-[#4B3966]/90 dark:text-[#C4BDD4] group-hover:text-[#34154E] dark:group-hover:text-white"
                    }`}
                  >
                    {plate.title}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="contact-sheet-indicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="mt-1 sm:mt-1.5 h-[1.5px] w-full bg-[#34154E] dark:bg-[#C4B5FD]"
                    />
                  )}
                </button>
              );
            })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom quiet hairline */}
      <div
        aria-hidden="true"
        className="w-full h-px bg-[#D6CBFF]/70 dark:bg-white/[0.08] mt-8 sm:mt-10 md:mt-12"
      />

      {/* Fullscreen Monograph Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activePlate.title} fullscreen view`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8 bg-[#09080E]/92 backdrop-blur-xl"
          >
            {/* Top-right Close */}
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen viewer"
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white bg-white/12 hover:bg-white/22 border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[900px] max-h-[92dvh] flex flex-col sm:flex-row items-stretch overflow-y-auto sm:overflow-hidden rounded-[20px] sm:rounded-[22px] bg-[#13101C] border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
            >
              <div className="relative aspect-square w-full sm:w-auto sm:h-[min(80dvh,560px)] shrink-0 overflow-hidden bg-black">
                {activePlate.id === "music" ? (
                  <SoundtrackPlayer />
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`lb-${activePlate.id}`}
                      src={activePlate.image}
                      alt={activePlate.alt}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: activePlate.objectPosition }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                )}
              </div>

              <div className="w-full sm:w-[300px] md:w-[340px] p-5 sm:p-8 flex flex-col justify-between text-white">
                <div>
                  <h4 className="font-fraunces italic text-[26px] sm:text-[34px] leading-tight text-white">
                    {activePlate.title}
                  </h4>

                  <div className="w-10 h-px bg-white/15 my-4 sm:my-6" />

                  <p className="text-[13.5px] sm:text-[14px] leading-[1.68] text-white/80">
                    {activePlate.reflection}
                  </p>
                  {activePlate.currentNote && (
                    <p className="mt-2.5 sm:mt-3 text-[12.5px] sm:text-[13px] italic text-[#C4B5FD]">
                      {activePlate.currentNote}
                    </p>
                  )}
                </div>

                <div className="pt-4 mt-5 sm:pt-6 sm:mt-6 border-t border-white/10 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous plate"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next plate"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
