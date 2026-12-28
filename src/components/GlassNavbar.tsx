import React, { useState, useEffect } from "react";
import { cn } from "../lib/utils";
import { DESIGNER_NAME } from "../data/portfolioData";
import { ThemeToggle } from "./ThemeToggle";

interface GlassNavbarProps {
  onNavigate: (sectionId: string) => void;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

export function GlassNavbar({ onNavigate, isMenuOpen, onToggleMenu }: GlassNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const surfaceClass = isScrolled
    ? "bg-white/92 dark:bg-[#12101D]/92"
    : "bg-white/75 dark:bg-[#12101D]/75";

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center pointer-events-none overflow-x-clip">
      {/* Hidden SVG Definitions for Precision S-Curve Clip-Paths */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          {/* Compact mobile S-curves (32x52) so curves + content stay on one line at 320px */}
          <clipPath id="navbar-left-ear-clip-sm" clipPathUnits="userSpaceOnUse">
            <path d="M 0 0 C 15 0, 17 52, 32 52 L 32 0 Z" />
          </clipPath>
          <clipPath id="navbar-right-ear-clip-sm" clipPathUnits="userSpaceOnUse">
            <path d="M 0 52 C 15 52, 17 0, 32 0 L 0 0 Z" />
          </clipPath>
          {/* Desktop S-curves (68x52) */}
          <clipPath id="navbar-left-ear-clip" clipPathUnits="userSpaceOnUse">
            <path d="M 0 0 C 32 0, 36 52, 68 52 L 68 0 Z" />
          </clipPath>
          <clipPath id="navbar-right-ear-clip" clipPathUnits="userSpaceOnUse">
            <path d="M 0 52 C 32 52, 36 0, 68 0 L 0 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Hanging Inverted Notch / Shelf Shell — drop-shadow follows the curved silhouette */}
      <div
        className={cn(
          "relative pointer-events-auto filter transition-[filter] duration-300 ease-out",
          isScrolled
            ? "drop-shadow-[0_10px_28px_rgba(24,15,46,0.20)] drop-shadow-[0_2px_6px_rgba(52,21,78,0.12)] dark:drop-shadow-[0_14px_34px_rgba(0,0,0,0.82)] dark:drop-shadow-[0_1px_4px_rgba(196,181,253,0.22)]"
            : "drop-shadow-[0_10px_24px_rgba(24,15,46,0.08)] dark:drop-shadow-[0_12px_30px_rgba(0,0,0,0.55)]"
        )}
      >
        {/* Left Liquid Glass Shoulder (Mobile 32px) */}
        <div
          aria-hidden="true"
          style={{ clipPath: "url(#navbar-left-ear-clip-sm)" }}
          className={cn(
            "sm:hidden absolute top-0 right-[calc(100%-0.5px)] w-[32px] h-[52px] pointer-events-none select-none z-10 transition-colors duration-200",
            "backdrop-blur-[24px] backdrop-saturate-[180%]",
            surfaceClass
          )}
        />
        {/* Left Liquid Glass Shoulder (Desktop 68px) */}
        <div
          aria-hidden="true"
          style={{ clipPath: "url(#navbar-left-ear-clip)" }}
          className={cn(
            "hidden sm:block absolute top-0 right-[calc(100%-0.5px)] w-[68px] h-[52px] pointer-events-none select-none z-10 transition-colors duration-200",
            "backdrop-blur-[24px] backdrop-saturate-[180%]",
            surfaceClass
          )}
        />

        {/* Right Liquid Glass Shoulder (Mobile 32px) */}
        <div
          aria-hidden="true"
          style={{ clipPath: "url(#navbar-right-ear-clip-sm)" }}
          className={cn(
            "sm:hidden absolute top-0 left-[calc(100%-0.5px)] w-[32px] h-[52px] pointer-events-none select-none z-10 transition-colors duration-200",
            "backdrop-blur-[24px] backdrop-saturate-[180%]",
            surfaceClass
          )}
        />
        {/* Right Liquid Glass Shoulder (Desktop 68px) */}
        <div
          aria-hidden="true"
          style={{ clipPath: "url(#navbar-right-ear-clip)" }}
          className={cn(
            "hidden sm:block absolute top-0 left-[calc(100%-0.5px)] w-[68px] h-[52px] pointer-events-none select-none z-10 transition-colors duration-200",
            "backdrop-blur-[24px] backdrop-saturate-[180%]",
            surfaceClass
          )}
        />

        {/* Central Hanging Notch Body (Frosted Translucent Liquid Glass) */}
        <nav
          aria-label="Main Navigation Shell"
          className={cn(
            "group relative flex items-center justify-between gap-1 min-[360px]:gap-2 sm:gap-4 md:gap-5 px-2.5 min-[360px]:px-3.5 sm:px-6 h-[52px] border-0 rounded-none transition-colors duration-200 ease-out select-none font-sora",
            "backdrop-blur-[24px] backdrop-saturate-[180%]",
            surfaceClass
          )}
        >
          {/* Brand Logo / Monogram */}
          <button
            id="navbar-brand-button"
            type="button"
            onClick={() => {
              if (isMenuOpen) onToggleMenu();
              onNavigate("top");
            }}
            className="relative z-10 whitespace-nowrap shrink-0 font-lobster-two text-[13px] min-[360px]:text-sm sm:text-[15.5px] font-normal tracking-wide text-[#34154E] dark:text-[#F5F3FA] hover:text-[#583C7E] dark:hover:text-[#C4B5FD] transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#583C7E] dark:focus-visible:ring-[#C4B5FD] focus-visible:ring-inset rounded-full cursor-pointer px-1 py-1"
          >
            {DESIGNER_NAME}
          </button>

          {/* Subtle Separator */}
          <span
            aria-hidden="true"
            className="relative z-10 shrink-0 text-[#34154E]/55 dark:text-white/55 text-xs select-none"
          >
            |
          </span>

          {/* Theme Atmosphere Toggle (44x44px minimum tap area) */}
          <div className="relative z-10 flex items-center shrink-0">
            <ThemeToggle className="w-11 h-11 min-w-[44px] min-h-[44px] p-0 text-[#250D3A] dark:text-white [&_svg]:text-[#250D3A] dark:[&_svg]:text-white group-hover/toggle:[&_svg]:text-[#6D3DF5] dark:group-hover/toggle:[&_svg]:text-[#FDE047] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#583C7E] dark:focus-visible:ring-[#C4B5FD] focus-visible:ring-inset" />
          </div>

          {/* Subtle Separator */}
          <span
            aria-hidden="true"
            className="relative z-10 shrink-0 text-[#34154E]/55 dark:text-white/55 text-xs select-none"
          >
            |
          </span>

          {/* Minimal Menu Trigger Button (44x44px minimum tap area) */}
          <button
            id="navbar-menu-trigger"
            type="button"
            onClick={onToggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="group/trigger relative z-10 shrink-0 p-0 w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#250D3A] dark:text-white hover:bg-[#34154E]/[0.06] dark:hover:bg-white/10 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#583C7E] dark:focus-visible:ring-[#C4B5FD] focus-visible:ring-inset"
          >
            <div className="relative w-4 h-3.5 flex flex-col justify-between items-center overflow-hidden">
              {/* Top bar / diagonal line */}
              <span
                className={cn(
                  "h-[1.75px] bg-current rounded-full transition-all duration-300 ease-out origin-center",
                  isMenuOpen
                    ? "w-4 translate-y-[5.8px] rotate-45"
                    : "w-4 group-hover/trigger:w-3.5"
                )}
              />
              {/* Bottom bar / diagonal line */}
              <span
                className={cn(
                  "h-[1.75px] bg-current rounded-full transition-all duration-300 ease-out origin-center",
                  isMenuOpen
                    ? "w-4 -translate-y-[5.8px] -rotate-45"
                    : "w-3 group-hover/trigger:w-4"
                )}
              />
            </div>
          </button>
        </nav>
      </div>
    </header>
  );
}
