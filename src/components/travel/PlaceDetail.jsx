import { useEffect, useState } from 'react';
import { Camera, MapPin, RefreshCw, Sparkles, X } from 'lucide-react';
import { fetchPlacePhotos } from '../../lib/cloudinary';
import { WishlistDoodle } from './TravelDoodles';
import PhotoViewer from './PhotoViewer';

function formatVisitedMonthYear(ym) {
  if (!ym || typeof ym !== 'string') return '';
  const [year, month] = ym.split('-');
  const monthIdx = Number(month) - 1;
  if (!year || Number.isNaN(monthIdx) || monthIdx < 0 || monthIdx > 11) {
    return ym;
  }
  const date = new Date(Number(year), monthIdx, 1);
  const monthName = date.toLocaleDateString('en-US', { month: 'long' });
  return `${monthName} ${year}`;
}

function normalizeManualPhotos(photos, placeName) {
  if (!Array.isArray(photos) || photos.length === 0) return [];
  return photos
    .map((entry, idx) => {
      if (typeof entry === 'string' && entry.trim()) {
        return {
          id: `local-${idx}-${entry}`,
          src: entry,
          thumbSrc: entry,
          alt: `${placeName} photo ${idx + 1}`,
        };
      }
      if (entry && typeof entry === 'object' && entry.src) {
        return {
          id: entry.id || `local-${idx}-${entry.src}`,
          src: entry.src,
          srcSet: entry.srcSet,
          thumbSrc: entry.thumbSrc || entry.src,
          width: entry.width,
          height: entry.height,
          alt: entry.alt || `${placeName} photo ${idx + 1}`,
        };
      }
      return null;
    })
    .filter(Boolean);
}

function HeroPlaceholder({ placeName }) {
  return (
    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#283A42]/12 bg-[#ECE3D2]">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        className="h-full w-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="300" fill="#DDD2C0" />
        <circle cx="292" cy="88" r="34" fill="#D9784F" fillOpacity="0.88" />
        <path d="M0 218L92 134L178 198L276 112L400 202V300H0Z" fill="#6F8289" fillOpacity="0.72" />
        <path d="M0 242L78 176L164 232L258 156L342 222L400 186V300H0Z" fill="#283A42" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16181A]/75 via-[#16181A]/25 to-transparent px-4 py-3.5">
        <p
          className="text-lg text-[#F6F1E6]"
          style={{ fontFamily: "'Caveat', cursive" }}
        >
          No photos yet for {placeName}
        </p>
      </div>
    </div>
  );
}

export default function PlaceDetail({
  place,
  placeNumber = 1,
  totalVisited = 1,
  onClose,
  variant = 'panel',
}) {
  const [photoState, setPhotoState] = useState({ status: 'idle', photos: [], error: null });
  const [viewerIndex, setViewerIndex] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const isVisited = place?.status === 'visited';

  useEffect(() => {
    setViewerIndex(null);
    if (!place || !isVisited) {
      setPhotoState({ status: 'idle', photos: [], error: null });
      return;
    }

    const manualPhotos = normalizeManualPhotos(place.photos, place.name);
    if (manualPhotos.length > 0) {
      setPhotoState({ status: 'ready', photos: manualPhotos, error: null });
      return;
    }

    let cancelled = false;
    setPhotoState({ status: 'loading', photos: [], error: null });

    fetchPlacePhotos(place.tag, place.name, { force: reloadKey > 0 }).then((result) => {
      if (!cancelled) {
        setPhotoState(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [place, isVisited, reloadKey]);

  if (!place) return null;

  const indexLabel = String(placeNumber).padStart(2, '0');
  const totalVisitedLabel = String(totalVisited).padStart(2, '0');
  const photoCount = photoState.photos.length;
  const heroPhoto = photoState.photos[0] || null;
  const restPhotos = photoState.photos.slice(1);

  return (
    <div className={`flex flex-col h-full ${variant === 'panel' ? 'px-7 pt-5 pb-10' : 'pt-1'}`}>
      {/* Top Row: Index, Place Name, State Subtitle, Square Close Button */}
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#283A42]/10">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <span
              className="text-xs font-medium tracking-[0.1em] text-[#283A42]/60 tabular-nums shrink-0"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {indexLabel}
            </span>
            <h2
              className="text-3xl sm:text-[34px] leading-tight text-[#283A42] truncate"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              {place.name}
            </h2>
          </div>

          <p
            className="mt-1 ml-7 inline-flex items-center gap-1.5 text-xs font-medium text-[#283A42]/75"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <MapPin className="h-3.5 w-3.5 text-[#A94F2B]" />
            {place.state}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={`Close details for ${place.name}`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#283A42]/20 bg-[#F6F1E6] text-[#283A42] transition-colors hover:bg-[#ECE3D2] hover:border-[#283A42]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Editorial Body */}
      <div className={`pt-5 space-y-5 ${variant === 'sheet' ? 'overflow-y-auto pr-0.5' : 'flex-1'}`}>
        {isVisited ? (
          <>
            {/* Hero Photo Card */}
            {photoState.status === 'loading' ? (
              <div
                className="w-full aspect-[4/3] rounded-xl bg-[#ECE3D2] animate-pulse"
                aria-busy="true"
                aria-label="Loading hero photo"
              />
            ) : heroPhoto ? (
              <button
                type="button"
                onClick={() => setViewerIndex(0)}
                aria-label={`Open hero photo: ${heroPhoto.alt}`}
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-xl border border-[#283A42]/12 bg-[#ECE3D2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
              >
                <img
                  src={heroPhoto.src}
                  srcSet={heroPhoto.srcSet}
                  sizes="(max-width: 768px) 92vw, 424px"
                  width={heroPhoto.width}
                  height={heroPhoto.height}
                  alt={heroPhoto.alt}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </button>
            ) : (
              <HeroPlaceholder placeName={place.name} />
            )}

            {/* Counter Row */}
            <div
              className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#283A42]/70"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span>
                PLACE {indexLabel} / {totalVisitedLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5 text-[#A94F2B]" />
                {photoCount} {photoCount === 1 ? 'PHOTO' : 'PHOTOS'}
              </span>
            </div>

            {/* Status Line */}
            <div
              className="flex items-center gap-2 border-y border-[#283A42]/10 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A94F2B]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#D9784F] border border-[#A94F2B]"
              />
              <span>
                VISITED
                {place.visited && (
                  <>
                    {' · '}
                    <span className="normal-case tracking-[0.02em]">
                      {formatVisitedMonthYear(place.visited)}
                    </span>
                  </>
                )}
              </span>
            </div>

            {/* Memory Note (Caveat) */}
            {place.note && (
              <blockquote
                className="text-[26px] leading-[1.28] text-[#283A42] pt-1"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                &ldquo;{place.note}&rdquo;
              </blockquote>
            )}

            {/* Error State */}
            {photoState.status === 'error' && (
              <div className="rounded-xl border border-[#A94F2B]/30 bg-[#ECE3D2]/60 p-4 text-center">
                <p
                  className="text-xs text-[#283A42]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Couldn&apos;t load photos right now. {photoState.error}
                </p>
                <button
                  type="button"
                  onClick={() => setReloadKey((k) => k + 1)}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#283A42] px-3.5 py-1.5 text-xs font-medium text-[#F6F1E6] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Try again
                </button>
              </div>
            )}

            {/* Empty / Unconfigured Helper Note */}
            {(photoState.status === 'empty' || photoState.status === 'unconfigured') && (
              <p
                className="text-xs leading-relaxed text-[#283A42]/65"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {photoState.status === 'unconfigured'
                  ? `Set VITE_CLOUDINARY_CLOUD_NAME and tag photos "${place.tag}" to load real frames here.`
                  : `Upload photos tagged "${place.tag}" on Cloudinary to populate this feed.`}
              </p>
            )}

            {/* Scrollable Photo Feed Below Hero */}
            {restPhotos.length > 0 && (
              <div className="space-y-3 pt-2">
                {restPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setViewerIndex(idx + 1)}
                    aria-label={`Open photo ${idx + 2}: ${photo.alt}`}
                    className="group block w-full overflow-hidden rounded-xl border border-[#283A42]/12 bg-[#ECE3D2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 768px) 92vw, 424px"
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-auto max-h-72 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Wishlist / Someday Editorial View */
          <div className="space-y-5">
            <div className="flex items-center justify-center rounded-xl border border-dashed border-[#3E6475]/35 bg-[#ECE3D2]/45 py-10">
              <WishlistDoodle variant={place.doodle || 'mountains'} className="w-40 h-24" />
            </div>

            <div
              className="flex items-center gap-2 border-y border-[#283A42]/10 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3E6475]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>SOMEDAY · {place.bestSeason || 'ANY SEASON'}</span>
            </div>

            <div>
              <h3
                className="text-2xl text-[#3E6475] mb-1.5"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Why this place calls me
              </h3>
              <p
                className="text-[15px] leading-relaxed text-[#283A42]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {place.why}
              </p>
            </div>
          </div>
        )}
      </div>

      <PhotoViewer
        photos={photoState.photos}
        index={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onSelect={setViewerIndex}
      />
    </div>
  );
}
