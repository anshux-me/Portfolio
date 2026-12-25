import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface EyeFollowButtonProps {
  label?: string;
  to?: string;
  ariaLabel?: string;
  className?: string;
}

interface PupilOffset {
  x: number;
  y: number;
}

const DEFAULT_OFFSET: PupilOffset = { x: 0, y: 0 };

function computePupilOffset(
  eyeEl: HTMLSpanElement | null,
  pointerX: number,
  pointerY: number,
  maxRadius = 4.2,
): PupilOffset {
  if (!eyeEl) return DEFAULT_OFFSET;
  const rect = eyeEl.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const dx = pointerX - centerX;
  const dy = pointerY - centerY;
  const distance = Math.hypot(dx, dy);

  if (distance === 0) return DEFAULT_OFFSET;

  const angle = Math.atan2(dy, dx);
  const clampedDist = Math.min(maxRadius, distance / 18);

  return {
    x: Math.cos(angle) * clampedDist,
    y: Math.sin(angle) * clampedDist,
  };
}

export default function EyeFollowButton({
  label = 'Explore Places',
  to = '/travel',
  ariaLabel = 'Open Misty Atlas travel page',
  className = '',
}: EyeFollowButtonProps) {
  const leftEyeRef = useRef<HTMLSpanElement | null>(null);
  const rightEyeRef = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  const [leftOffset, setLeftOffset] = useState<PupilOffset>(DEFAULT_OFFSET);
  const [rightOffset, setRightOffset] = useState<PupilOffset>(DEFAULT_OFFSET);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setLeftOffset(DEFAULT_OFFSET);
      setRightOffset(DEFAULT_OFFSET);
      return;
    }

    const updateEyes = () => {
      rafRef.current = null;
      const pointer = pointerRef.current;
      if (!pointer) return;
      setLeftOffset(computePupilOffset(leftEyeRef.current, pointer.x, pointer.y));
      setRightOffset(computePupilOffset(rightEyeRef.current, pointer.x, pointer.y));
    };

    const handleMouseMove = (event: MouseEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY };
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateEyes);
      }
    };

    const handleMouseLeave = () => {
      pointerRef.current = null;
      setLeftOffset(DEFAULT_OFFSET);
      setRightOffset(DEFAULT_OFFSET);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reducedMotion]);

  const pupilTransition = reducedMotion
    ? 'none'
    : 'transform 80ms cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <Link
      to={to}
      aria-label={ariaLabel}
      className={`group inline-flex items-center gap-4 rounded-full bg-[#111111] pl-6 pr-3 py-2.5 text-[#F8F7F4] shadow-[0_14px_30px_rgba(17,17,17,0.22)] transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86442] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E6E9E1] ${className}`}
    >
      <span className="font-mono-tech text-xs sm:text-[13px] font-medium tracking-[0.12em] uppercase whitespace-nowrap">
        {label}
      </span>

      <span className="inline-flex items-center gap-1.5" aria-hidden="true">
        <span
          ref={leftEyeRef}
          className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-inner"
        >
          <span
            className="h-3 w-3 rounded-full bg-[#111111] will-change-transform"
            style={{
              transform: `translate(${leftOffset.x}px, ${leftOffset.y}px)`,
              transition: pupilTransition,
            }}
          />
        </span>

        <span
          ref={rightEyeRef}
          className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-inner"
        >
          <span
            className="h-3 w-3 rounded-full bg-[#111111] will-change-transform"
            style={{
              transform: `translate(${rightOffset.x}px, ${rightOffset.y}px)`,
              transition: pupilTransition,
            }}
          />
        </span>
      </span>
    </Link>
  );
}
