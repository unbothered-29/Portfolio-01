import React from "react";

interface NotFoundPageProps {
  onGoHome: () => void;
}

export function NotFoundPage({ onGoHome }: NotFoundPageProps) {
  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onGoHome();
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-[#FAFAFA] dark:bg-[#09080E] text-[#34154E] dark:text-[#F5F3FA] font-sora overflow-hidden transition-colors duration-500">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full blur-[48px]"
        style={{
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.28), transparent 70%)",
        }}
      />
      <main className="relative z-10 w-full max-w-[460px] text-center px-8 py-11 rounded-[28px] bg-white/85 dark:bg-[#181622]/82 border border-[#D6CBFF] dark:border-white/[0.14] backdrop-blur-xl shadow-[0_20px_60px_rgba(24,15,46,0.08)]">
        <img
          src="/star.svg"
          alt=""
          aria-hidden="true"
          className="w-[34px] h-[34px] mx-auto mb-[18px] block"
        />
        <span className="text-[11px] tracking-[0.22em] uppercase text-[#583C7E] dark:text-[#C4B5FD] font-semibold">
          Error 404
        </span>
        <h1 className="mt-3 font-fraunces text-[40px] leading-[1.08] font-bold tracking-[-0.02em]">
          Page not{" "}
          <em className="font-normal italic text-[#583C7E] dark:text-[#C4B5FD]">
            found.
          </em>
        </h1>
        <p className="mt-3.5 text-sm leading-[1.65] text-[#58506E] dark:text-[#A19BAE]">
          The page you are looking for might have been moved or doesn&apos;t
          exist. Let&apos;s get you back to the portfolio.
        </p>
        <a
          href="/"
          onClick={handleHomeClick}
          className="inline-flex items-center justify-center mt-7 px-[26px] py-[13px] rounded-full bg-[#34154E] dark:bg-[#8B5CF6] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-all duration-200 hover:opacity-92 hover:-translate-y-px"
        >
          Back to Portfolio
        </a>
      </main>
    </div>
  );
}
