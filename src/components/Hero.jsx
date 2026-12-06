import { useState } from 'react';

export default function Hero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 14, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen max-w-5xl mx-auto px-6 sm:px-10 py-8 sm:py-10 flex flex-col justify-between"
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="group flex items-center cursor-pointer"
        >
          <img
            src="/logo.png"
            alt="Anshu Kumar logo"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain mix-blend-multiply transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105"
          />
        </button>
        <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#5E665D]">
          Vol. 02
        </span>
      </header>

      {/* Centered "Portfolio" Editorial Wordmark + Terracotta Annotations */}
      <div className="my-auto py-16 flex items-center justify-center">
        <div
          className="relative inline-block select-none transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          }}
        >
          {/* 1. Handwritten Signature & Curved Arrow (Top-Right) */}
          <div className="absolute -top-14 sm:-top-16 right-1 sm:right-3 flex flex-col items-end pointer-events-none">
            <span className="font-handwriting text-2xl sm:text-3xl text-[#C86442] -rotate-9 origin-bottom-right whitespace-nowrap">
              Anshu Kumar
            </span>
            <svg
              viewBox="0 0 64 52"
              fill="none"
              className="w-12 h-10 sm:w-14 sm:h-12 -mt-1 mr-4"
              aria-hidden="true"
            >
              <path
                d="M46 4 C 30 10, 22 24, 24 44"
                stroke="#C86442"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-draw-stroke"
              />
              <path
                d="M17 37 L 24 45 L 32 38"
                stroke="#C86442"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-draw-stroke-delayed"
              />
            </svg>
          </div>

          {/* 2. Sparkle near "l" / "i" */}
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="absolute -top-3 sm:-top-4 right-[21%] w-5 h-5 sm:w-6 sm:h-6 pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M14 2 L16.2 11.8 L26 14 L16.2 16.2 L14 26 L11.8 16.2 L2 14 L11.8 11.8 Z"
              stroke="#C86442"
              strokeWidth="1.6"
              strokeLinejoin="round"
              className="animate-draw-stroke-delayed"
            />
          </svg>

          {/* Main Wordmark */}
          <h1 className="font-serif-hero text-[68px] sm:text-[108px] md:text-[136px] leading-none tracking-tight text-[#151916]">
            Portfolio
          </h1>

          {/* 2b. Tilted Hand-Drawn Oval Loop around "io" */}
          <svg
            viewBox="0 0 150 96"
            fill="none"
            className="absolute -right-4 sm:-right-6 top-[16%] w-[32%] h-[76%] pointer-events-none -rotate-6"
            aria-hidden="true"
          >
            <ellipse
              cx="75"
              cy="48"
              rx="66"
              ry="38"
              stroke="#C86442"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="animate-draw-stroke"
            />
          </svg>

          {/* 3. Circled Role Pill (Bottom-Right below "io") */}
          <div className="relative flex justify-end mt-3 sm:mt-4 pr-0 sm:pr-2">
            <div className="relative inline-flex items-center justify-center px-5 py-2">
              <svg
                viewBox="0 0 260 68"
                fill="none"
                className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none -rotate-2"
                aria-hidden="true"
              >
                <path
                  d="M22 36 C 18 14, 72 6, 134 8 C 204 10, 248 20, 244 38 C 240 56, 184 62, 126 60 C 58 58, 24 50, 22 36 Z"
                  stroke="#C86442"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="animate-draw-stroke-delayed"
                />
              </svg>
              <span className="relative z-10 font-editorial text-lg sm:text-xl tracking-wider px-4 py-1 rounded-full border border-[#181D1A]/80 bg-[#EFF1EB]/75 backdrop-blur-sm text-[#151916]">
                Developer &amp; ML Engineer
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cue */}
      <div className="flex items-center justify-between pb-10 sm:pb-8">
        <span className="font-editorial text-lg sm:text-xl tracking-wider text-[#5E5448]">
          Scroll to explore
        </span>
        <span className="font-mono-tech text-xs sm:text-sm tracking-[0.22em] uppercase text-[#5E665D]">
          INDIA
        </span>
      </div>
    </section>
  );
}
