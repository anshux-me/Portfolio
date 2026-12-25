import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function PhotoViewer({ photos, index, onClose, onSelect }) {
  const isOpen = index !== null && index >= 0 && index < photos.length;
  const photo = isOpen ? photos[index] : null;
  const total = photos.length;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1) {
        onSelect((index + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onSelect((index - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, index, total, onClose, onSelect]);

  if (!isOpen || !photo) return null;

  const goPrev = () => onSelect((index - 1 + total) % total);
  const goNext = () => onSelect((index + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${photo.alt}`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#182429]/95 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-5xl flex items-center justify-between text-[#F6F1E6] mb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm tracking-wide text-[#C9D5D8]" style={{ fontFamily: "'Inter', sans-serif" }}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F1E6]/25 bg-[#F6F1E6]/10 text-[#F6F1E6] transition-colors hover:bg-[#F6F1E6]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Image Stage */}
      <div
        className="relative flex w-full max-w-5xl flex-1 items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="absolute left-0 sm:left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F1E6]/25 bg-[#182429]/75 text-[#F6F1E6] transition-transform hover:scale-105 hover:bg-[#283A42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="(max-width: 1024px) 95vw, 1024px"
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
        />

        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="absolute right-0 sm:right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F1E6]/25 bg-[#182429]/75 text-[#F6F1E6] transition-transform hover:scale-105 hover:bg-[#283A42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption */}
      {(photo.caption || photo.alt) && (
        <p
          className="mt-4 max-w-xl text-center text-sm text-[#F6F1E6]/85"
          style={{ fontFamily: "'Inter', sans-serif" }}
          onClick={(e) => e.stopPropagation()}
        >
          {photo.caption || photo.alt}
        </p>
      )}
    </div>
  );
}
