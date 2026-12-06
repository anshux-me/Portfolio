import { useEffect, useState } from 'react';

export default function InkWashHeroBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.85 || 1;
      const progress = Math.min(1, Math.max(0, window.scrollY / threshold));
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const opacity = Math.max(0, 1 - scrollProgress * 1.15);
  const translateY = scrollProgress * 70;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <img
        src="/images/hero-lake.jpg"
        alt=""
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#E6E9E1]/20 via-transparent to-[#E6E9E1]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#E6E9E1] via-[#E6E9E1]/80 to-transparent" />
    </div>
  );
}
