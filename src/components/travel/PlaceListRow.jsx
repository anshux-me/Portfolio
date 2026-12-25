import { useEffect, useRef, useState } from 'react';
import { fetchPlacePhotos } from '../../lib/cloudinary';
import { SelectedCircle, WishlistDoodle } from './TravelDoodles';

function ScenicThumbnailPlaceholder({ index = 0 }) {
  const palettes = [
    { sky: '#D9C6B2', ridgeBack: '#7B8D93', ridgeFront: '#283A42', sun: '#D9784F' },
    { sky: '#C9D5D8', ridgeBack: '#5E7C8A', ridgeFront: '#283A42', sun: '#D9784F' },
    { sky: '#E4CCB6', ridgeBack: '#9A634C', ridgeFront: '#3D231C', sun: '#F6F1E6' },
  ];
  const p = palettes[index % palettes.length];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 50"
      className="h-full w-full block"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="72" height="50" fill={p.sky} />
      <circle cx="52" cy="15" r="6" fill={p.sun} fillOpacity="0.9" />
      <path d="M0 36L18 22L34 33L50 18L72 34V50H0Z" fill={p.ridgeBack} fillOpacity="0.72" />
      <path d="M0 40L14 30L29 39L46 27L62 38L72 32V50H0Z" fill={p.ridgeFront} />
    </svg>
  );
}

export default function PlaceListRow({
  place,
  index,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  onLeave,
}) {
  const rowRef = useRef(null);
  const [thumbnail, setThumbnail] = useState(null);
  const isVisited = place.status === 'visited';

  useEffect(() => {
    if (!isVisited || !place.tag) return;
    const node = rowRef.current;
    if (!node) return;

    let cancelled = false;
    let observer = null;

    const loadThumb = () => {
      fetchPlacePhotos(place.tag, place.name).then((result) => {
        if (!cancelled && result.status === 'ready' && result.photos[0]) {
          setThumbnail(result.photos[0]);
        }
      });
    };

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadThumb();
            observer.disconnect();
          }
        },
        { rootMargin: '120px' },
      );
      observer.observe(node);
    } else {
      loadThumb();
    }

    return () => {
      cancelled = true;
      if (observer) observer.disconnect();
    };
  }, [isVisited, place.tag, place.name]);

  const numLabel = String(index + 1).padStart(2, '0');

  return (
    <button
      ref={rowRef}
      type="button"
      onClick={() => onSelect(place.id)}
      onMouseEnter={() => onHover(place.id)}
      onMouseLeave={onLeave}
      onFocus={() => onHover(place.id)}
      onBlur={onLeave}
      aria-pressed={isSelected}
      aria-label={`${place.name}, ${place.state} (${isVisited ? 'Visited' : 'Someday'})`}
      style={{
        borderBottom: '1px solid rgba(40, 58, 66, 0.08)',
        backgroundColor: isSelected || isHovered ? '#ECE3D2' : 'transparent',
      }}
      className="group relative w-full flex items-center gap-3.5 px-7 py-[13px] rounded-none text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9784F] cursor-pointer"
    >
      {/* Index */}
      <span
        className="w-6 shrink-0 text-[11px] font-medium tracking-[0.08em] text-[#283A42]/65 tabular-nums"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {numLabel}
      </span>

      {/* Name + State */}
      <div className="relative flex-1 min-w-0 py-0.5">
        <span className="relative inline-block">
          <span
            className="relative z-10 text-[19px] leading-snug text-[#283A42] transition-colors group-hover:text-[#A94F2B]"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            {place.name}
          </span>
          {isSelected && (
            <SelectedCircle className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)]" />
          )}
        </span>
        <p
          className="text-xs text-[#283A42]/75 truncate mt-0.5"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {place.state}
        </p>
      </div>

      {/* Right Thumbnail (72x50px) */}
      {isVisited ? (
        <div className="shrink-0 w-[72px] h-[50px] rounded-md overflow-hidden border border-[#283A42]/12 bg-[#ECE3D2]">
          {thumbnail ? (
            <img
              src={thumbnail.thumbSrc}
              width={72}
              height={50}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <ScenicThumbnailPlaceholder index={index} />
          )}
        </div>
      ) : (
        <div className="shrink-0 w-[72px] h-[50px] rounded-md border border-dashed border-[#3E6475]/35 bg-[#F6F1E6]/80 flex items-center justify-center">
          <WishlistDoodle variant={place.doodle || 'mountains'} className="w-12 h-8" />
        </div>
      )}
    </button>
  );
}
