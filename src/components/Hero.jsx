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
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain mix-blend-multiply transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105"
          />
        </button>
      </header>

      {/* Centered "Portfolio" Editorial Wordmark + Terracotta Annotations */}
      <div className="my-auto py-16 flex items-center justify-center">
        <div
          className="relative inline-block select-none transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          }}
        >
          {/* Step 1 & 2 — Natural Pen-Writing Reveal for "Anshu Kumar" + Curved Fountain-Pen Arrow */}
          <div className="absolute bottom-[calc(100%+4px)] -right-2 sm:right-0 pointer-events-none">
            <svg viewBox="0 0 260 115" className="w-44 sm:w-56 md:w-64 h-auto overflow-visible" fill="none" aria-hidden="true">
              <defs>
                <mask id="writeNameMask">
                  <path
                    d="M 10,55 L 36,12 L 54,52 L 82,8 L 102,48 L 128,8 L 154,48 L 184,4 L 208,42 L 236,2 L 254,38"
                    stroke="white"
                    strokeWidth="44"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength="1"
                    className="pen-name-mask"
                  />
                </mask>
              </defs>

              <g mask="url(#writeNameMask)">
                <text
                  x="18"
                  y="52"
                  transform="rotate(-9 18 52)"
                  fill="#C86442"
                  style={{ fontFamily: "'Caveat', cursive", fontSize: '40px', fontWeight: 600 }}
                >
                  Anshu Kumar
                </text>
              </g>

              <path
                d="M 148,48 C 136,55 126,68 125,84"
                stroke="#C86442"
                strokeWidth="2.3"
                strokeLinecap="round"
                pathLength="1"
                className="pen-arrow-stem"
              />
              <path
                d="M 117,75 L 125,86 L 135,76"
                stroke="#C86442"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
                className="pen-arrow-head"
              />
            </svg>
          </div>

          {/* Main Wordmark */}
          <h1 className="font-serif-hero text-[68px] sm:text-[108px] md:text-[136px] leading-none tracking-tight text-[#151916]">
            Portfolio
          </h1>

          {/* Step 3 — Natural Flowing Two-Stroke Underline */}
          <div className="-mt-3 sm:-mt-5 mb-4 sm:mb-6">
            <svg
              viewBox="0 0 600 38"
              preserveAspectRatio="none"
              className="w-full h-6 sm:h-8 text-[#C86442] overflow-visible pointer-events-none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 10,24 C 120,10 245,6 375,13 C 465,18 538,14 590,6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                pathLength="1"
                className="pen-underline-main"
              />
              <path
                d="M 145,26 C 245,19 360,19 465,24"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.72"
                pathLength="1"
                className="pen-underline-echo"
              />
            </svg>
          </div>

          {/* Step 4 — Complete Closed Oval Around "Developer & ML Engineer" */}
          <div className="relative flex justify-end pr-0 sm:pr-2">
            <div className="relative inline-flex items-center justify-center px-5 py-2">
              <svg
                viewBox="0 0 290 78"
                preserveAspectRatio="none"
                className="absolute -inset-x-4 -inset-y-2.5 w-[calc(100%+32px)] h-[calc(100%+20px)] text-[#C86442] pointer-events-none z-20 overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 68,12 C 138,3 238,6 270,24 C 292,37 278,61 214,68 C 142,76 42,72 16,52 C -4,36 14,14 78,10 C 122,7 172,8 206,12"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  pathLength="1"
                  className="pen-circle-pill"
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
