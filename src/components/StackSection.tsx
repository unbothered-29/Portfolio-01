import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiVite,
  SiHtml5,
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";

interface TechLogo {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROW_1: TechLogo[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Vite", icon: SiVite },
];

const ROW_2: TechLogo[] = [
  { name: "Java", icon: FaJava },
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss },
  { name: "Figma", icon: SiFigma },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
];

// Replicated arrays to ensure continuous infinite loop in both directions
const ROW_1_ITEMS = [...ROW_1, ...ROW_1, ...ROW_1, ...ROW_1];
const ROW_2_ITEMS = [...ROW_2, ...ROW_2, ...ROW_2, ...ROW_2];

// Duration in seconds matching the previous 28s loop feel
const LOOP_DURATION_SECONDS = 28;

function wrapPosition(value: number, period: number): number {
  if (period <= 0) return 0;
  let wrapped = value % period;
  if (wrapped > 0) wrapped -= period;
  return wrapped;
}

function getPeriod(el: HTMLDivElement | null): number {
  if (!el) return 0;
  const styles = window.getComputedStyle(el);
  const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
  return (el.scrollWidth + gap) / 2;
}

function getStepSize(el: HTMLDivElement | null): number {
  if (!el || !el.firstElementChild) return 190;
  const styles = window.getComputedStyle(el);
  const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
  const cardWidth = (el.firstElementChild as HTMLElement).offsetWidth || 170;
  return cardWidth + gap;
}

export function StackSection() {
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);

  const isPausedRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);

  // Position state stored in refs for 60fps transforms without React re-renders
  const row1BaseRef = useRef(0);
  const row2BaseRef = useRef(0);
  const nudgeCurrentRef = useRef(0);
  const nudgeTargetRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = (period1: number, period2: number) => {
      if (row1Ref.current) {
        const x1 = wrapPosition(row1BaseRef.current + nudgeCurrentRef.current, period1);
        row1Ref.current.style.transform = `translate3d(${x1}px, 0, 0)`;
      }
      if (row2Ref.current) {
        const x2 = wrapPosition(row2BaseRef.current + nudgeCurrentRef.current, period2);
        row2Ref.current.style.transform = `translate3d(${x2}px, 0, 0)`;
      }
    };

    // Initialize row 1 at the start of the wrapped range so moving right stays seamless
    const initPeriod1 = getPeriod(row1Ref.current);
    const initPeriod2 = getPeriod(row2Ref.current);
    if (initPeriod1 > 0) row1BaseRef.current = -initPeriod1 * 0.5;
    if (initPeriod2 > 0) row2BaseRef.current = 0;
    applyTransforms(initPeriod1, initPeriod2);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const period1 = getPeriod(row1Ref.current);
      const period2 = getPeriod(row2Ref.current);

      if (!isPausedRef.current && !prefersReducedMotion) {
        if (period1 > 0) row1BaseRef.current += (period1 / LOOP_DURATION_SECONDS) * dt;
        if (period2 > 0) row2BaseRef.current -= (period2 / LOOP_DURATION_SECONDS) * dt;
      }

      // Smoothly ease manual arrow shifts whether paused or moving
      const diff = nudgeTargetRef.current - nudgeCurrentRef.current;
      if (Math.abs(diff) > 0.1) {
        nudgeCurrentRef.current += diff * (1 - Math.exp(-10 * dt));
      } else if (diff !== 0) {
        nudgeCurrentRef.current = nudgeTargetRef.current;
      }

      // Keep base offsets bounded so numbers never grow indefinitely
      if (period1 > 0 && Math.abs(row1BaseRef.current) > period1 * 4) {
        row1BaseRef.current = wrapPosition(row1BaseRef.current, period1);
      }
      if (period2 > 0 && Math.abs(row2BaseRef.current) > period2 * 4) {
        row2BaseRef.current = wrapPosition(row2BaseRef.current, period2);
      }

      applyTransforms(period1, period2);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSlide = (direction: "left" | "right") => {
    const step = getStepSize(row1Ref.current);
    // Left arrow moves tracks right (reveals items on the left); right arrow moves tracks left
    nudgeTargetRef.current += direction === "left" ? step : -step;
  };

  const handleMouseEnter = () => {
    isPausedRef.current = true;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
    setIsHovered(false);
  };

  const handleFocus = () => {
    isPausedRef.current = true;
    setIsHovered(true);
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      isPausedRef.current = false;
      setIsHovered(false);
    }
  };

  const arrowBaseClasses =
    "z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center bg-white/90 dark:bg-[#181622]/90 hover:bg-white dark:hover:bg-[#242033] backdrop-blur-xl border border-[#D6CBFF] dark:border-white/15 text-[#34154E] dark:text-[#F5F3FA] hover:text-[#583C7E] dark:hover:text-[#C4B5FD] shadow-[0_8px_24px_rgba(24,15,46,0.14)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.55)] cursor-pointer transition-all duration-300 ease-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#583C7E] dark:focus-visible:ring-[#C4B5FD]";

  return (
    <section
      id="stack"
      className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-8 md:px-12 pt-16 sm:pt-24 pb-20 sm:pb-28 md:pb-36 overflow-hidden"
    >
      {/* Section Header: Minimal, matching the site style */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 sm:pb-12 border-b border-[#D6CBFF] dark:border-[#201D2A] mb-10 sm:mb-14">
        <div>
          <span className="font-sora text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-[#583C7E]/75 dark:text-[#8D879C]">
            02 / MY STACK
          </span>
          <h2 className="mt-2.5 sm:mt-3 font-fraunces text-[32px] sm:text-[46px] md:text-[60px] font-bold tracking-tight text-[#34154E] dark:text-[#F5F3FA] leading-[1.04]">
            My <span className="font-fraunces italic font-normal text-[#583C7E] dark:text-[#C4B5FD]">stack.</span>
          </h2>
        </div>
      </div>

      {/* Marquee Wrapper with Edge Blur, Hover Pause, and Side Arrow Controls */}
      <div
        className="group/marquee relative w-full overflow-hidden pt-3 pb-12 sm:pb-16 md:pb-20 select-none"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        {/* Inner Rows + Centered Controls Wrapper */}
        <div className="relative">
          {/* Left Edge Blur & Fade Out */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 z-20 bg-gradient-to-r from-[#FAFAFA] via-[#FAFAFA]/80 dark:from-[#09080E] dark:via-[#09080E]/80 to-transparent backdrop-blur-[2px]"
          />

          {/* Right Edge Blur & Fade Out */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 z-20 bg-gradient-to-l from-[#FAFAFA] via-[#FAFAFA]/80 dark:from-[#09080E] dark:via-[#09080E]/80 to-transparent backdrop-blur-[2px]"
          />

          {/* Left Navigation Arrow (appears on hover on desktop, accessible on touch) */}
          <button
            type="button"
            onClick={() => handleSlide("left")}
            aria-label="Move stack left"
            className={`${arrowBaseClasses} absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 ${
              isHovered
                ? "opacity-100 translate-x-0 pointer-events-auto"
                : "opacity-85 sm:opacity-0 sm:-translate-x-2 sm:pointer-events-none"
            }`}
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </button>

          {/* Right Navigation Arrow (appears on hover on desktop, accessible on touch) */}
          <button
            type="button"
            onClick={() => handleSlide("right")}
            aria-label="Move stack right"
            className={`${arrowBaseClasses} absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 ${
              isHovered
                ? "opacity-100 translate-x-0 pointer-events-auto"
                : "opacity-85 sm:opacity-0 sm:translate-x-2 sm:pointer-events-none"
            }`}
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </button>

          {/* Container for Both Moving Rows */}
          <div className="flex flex-col gap-4 sm:gap-5 marquee-fade-mask py-2">
            {/* Row 1: Auto-moves right */}
            <div
              ref={row1Ref}
              className="flex w-max gap-4 sm:gap-5 will-change-transform"
            >
              {ROW_1_ITEMS.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`row1-${tech.name}-${idx}`}
                    className="w-[145px] sm:w-[170px] shrink-0 group relative flex flex-col items-center justify-center gap-3 p-5 sm:p-6 rounded-2xl bg-white/[0.80] dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.09] backdrop-blur-[20px] backdrop-saturate-[180%] border border-[#D6CBFF] dark:border-white/10 shadow-[0_8px_30px_rgba(24,15,46,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_40px_rgba(66,55,100,0.14)] dark:hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    {/* Actual Official Logo */}
                    <div className="text-[#34154E] dark:text-[#F5F3FA] group-hover:text-[#583C7E] dark:group-hover:text-[#C4B5FD] transition-colors">
                      <Icon className="w-8 h-8 sm:w-9 sm:h-9" />
                    </div>

                    {/* Technology Name */}
                    <span className="font-sora text-[12px] sm:text-[13px] font-medium tracking-tight text-[#583C7E]/85 dark:text-[#A099AD] group-hover:text-[#34154E] dark:group-hover:text-white transition-colors text-center">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Row 2: Auto-moves left */}
            <div
              ref={row2Ref}
              className="flex w-max gap-4 sm:gap-5 will-change-transform"
            >
              {ROW_2_ITEMS.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`row2-${tech.name}-${idx}`}
                    className="w-[145px] sm:w-[170px] shrink-0 group relative flex flex-col items-center justify-center gap-3 p-5 sm:p-6 rounded-2xl bg-white/[0.80] dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.09] backdrop-blur-[20px] backdrop-saturate-[180%] border border-[#D6CBFF] dark:border-white/10 shadow-[0_8px_30px_rgba(24,15,46,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_40px_rgba(66,55,100,0.14)] dark:hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    {/* Actual Official Logo */}
                    <div className="text-[#34154E] dark:text-[#F5F3FA] group-hover:text-[#583C7E] dark:group-hover:text-[#C4B5FD] transition-colors">
                      <Icon className="w-8 h-8 sm:w-9 sm:h-9" />
                    </div>

                    {/* Technology Name */}
                    <span className="font-sora text-[12px] sm:text-[13px] font-medium tracking-tight text-[#583C7E]/85 dark:text-[#A099AD] group-hover:text-[#34154E] dark:group-hover:text-white transition-colors text-center">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
