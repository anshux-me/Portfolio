export default function Hero() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen max-w-5xl mx-auto px-6 sm:px-10 py-8 sm:py-10 flex flex-col justify-between"
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={scrollToTop}
          className="font-display text-2xl sm:text-[26px] tracking-tight text-[#11100F] hover:text-[#B85D3B] transition-colors duration-300 cursor-pointer"
        >
          anshu.
        </button>
        <span className="font-editorial text-lg sm:text-xl tracking-wider text-[#5E5448]">
          Developer &amp; ML Engineer
        </span>
      </header>

      {/* Editorial Intro */}
      <div className="my-auto py-16 max-w-2xl">
        <p className="font-editorial text-xl sm:text-2xl tracking-wider text-[#5E5448] mb-2">
          Quietly Building.
        </p>
        <h1 className="font-display text-7xl sm:text-8xl md:text-[116px] leading-[0.92] tracking-tight text-[#11100F] mb-6">
          Anshu
        </h1>
        <p className="font-editorial text-[22px] sm:text-[25px] leading-snug tracking-wide text-[#3A3530] max-w-xl">
          Crafting calm, reliable software and applied machine learning systems
          where clarity of thought meets tactile engineering.
        </p>
      </div>

      {/* Bottom Cue */}
      <div className="flex items-center justify-between pb-10 sm:pb-8">
        <span className="font-editorial text-lg sm:text-xl tracking-wider text-[#5E5448]">
          Scroll to explore
        </span>
        <span className="font-mono-tech text-xs sm:text-sm tracking-[0.22em] uppercase text-[#8E7F70]">
          INDIA
        </span>
      </div>
    </section>
  );
}
