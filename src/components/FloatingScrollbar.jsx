import { useCallback, useEffect, useRef, useState } from 'react';

export default function FloatingScrollbar() {
  const trackRef = useRef(null);
  const [thumbHeight, setThumbHeight] = useState(0);
  const [thumbTop, setThumbTop] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartY = useRef(0);
  const dragStartScrollY = useRef(0);

  const updateScrollbar = useCallback(() => {
    const doc = document.documentElement;
    const scrollHeight = doc.scrollHeight;
    const clientHeight = window.innerHeight;
    const maxScroll = scrollHeight - clientHeight;

    if (maxScroll <= 0) {
      setIsScrollable(false);
      return;
    }

    setIsScrollable(true);

    const trackHeight = trackRef.current?.clientHeight || clientHeight - 32;
    const ratio = clientHeight / scrollHeight;
    const computedHeight = Math.min(120, Math.max(64, Math.round(trackHeight * ratio)));
    const maxThumbTop = Math.max(0, trackHeight - computedHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    setThumbHeight(computedHeight);
    setThumbTop(progress * maxThumbTop);
  }, []);

  useEffect(() => {
    updateScrollbar();

    window.addEventListener('scroll', updateScrollbar, { passive: true });
    window.addEventListener('resize', updateScrollbar, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollbar);
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener('scroll', updateScrollbar);
      window.removeEventListener('resize', updateScrollbar);
      resizeObserver.disconnect();
    };
  }, [updateScrollbar]);

  useEffect(() => {
    if (!isDragging) return undefined;

    const handleMouseMove = (event) => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const trackHeight = trackRef.current?.clientHeight || window.innerHeight - 32;
      const maxThumbTop = Math.max(1, trackHeight - thumbHeight);

      const deltaY = event.clientY - dragStartY.current;
      const scrollDelta = (deltaY / maxThumbTop) * maxScroll;

      window.scrollTo({
        top: Math.min(maxScroll, Math.max(0, dragStartScrollY.current + scrollDelta)),
        behavior: 'instant',
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, thumbHeight]);

  const handleMouseDown = (event) => {
    event.preventDefault();
    setIsDragging(true);
    dragStartY.current = event.clientY;
    dragStartScrollY.current = window.scrollY;
  };

  if (!isScrollable) return null;

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="fixed right-2.5 top-4 bottom-4 z-50 w-3 hidden md:flex justify-end pointer-events-none select-none"
    >
      <div
        onMouseDown={handleMouseDown}
        style={{
          height: `${thumbHeight}px`,
          transform: `translateY(${thumbTop}px)`,
        }}
        className={`pointer-events-auto rounded-full bg-[#C86442] transition-[width,opacity] duration-150 cursor-grab active:cursor-grabbing ${
          isDragging
            ? 'w-[7px] opacity-100'
            : 'w-[5px] opacity-85 hover:w-[7px] hover:opacity-100'
        }`}
      />
    </div>
  );
}
