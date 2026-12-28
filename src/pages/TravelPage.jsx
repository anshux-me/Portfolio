import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import placesData from '../data/places.json';
import WorldMap from '../components/travel/WorldMap';
import PlaceListRow from '../components/travel/PlaceListRow';
import PlaceDetail from '../components/travel/PlaceDetail';
import {
  FaintMountainLine,
  TitleUnderline,
} from '../components/travel/TravelDoodles';

function getHashPlaceId(places) {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (!hash) return null;
  return places.some((p) => p.id === hash) ? hash : null;
}

export default function TravelPage() {
  const [selectedId, setSelectedId] = useState(() => getHashPlaceId(placesData));
  const [hoveredId, setHoveredId] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const visitedPlaces = useMemo(
    () => placesData.filter((p) => p.status === 'visited'),
    [],
  );
  const wishlistPlaces = useMemo(
    () => placesData.filter((p) => p.status === 'wishlist'),
    [],
  );

  const selectedPlace = useMemo(
    () => placesData.find((p) => p.id === selectedId) || null,
    [selectedId],
  );

  const selectedPlaceNumber = useMemo(() => {
    if (!selectedPlace) return 1;
    const idx = placesData.findIndex((p) => p.id === selectedPlace.id);
    return idx >= 0 ? idx + 1 : 1;
  }, [selectedPlace]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Misty Atlas — Anshu Kumar';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedId(getHashPlaceId(placesData));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  const handleClose = useCallback(() => {
    setSelectedId(null);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  return (
    <div
      className="min-h-screen w-full flex flex-col md:flex-row"
      style={{ backgroundColor: '#F6F1E6', color: '#283A42' }}
    >
      {/* Left Panel (Cream #F6F1E6) */}
      <aside className="order-2 md:order-1 w-full md:w-[460px] lg:w-[480px] shrink-0 flex flex-col md:h-screen md:overflow-y-auto border-t md:border-t-0 md:border-r border-[#283A42]/10 relative">
        {/* Header: clean bottom padding so mountain silhouette sits strictly BELOW text */}
        <header className="relative px-7 pt-6 pb-14 shrink-0 border-b border-[#283A42]/10 overflow-hidden">
          <div className="relative z-10">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full py-1 pr-3 text-sm font-medium text-[#283A42]/85 transition-colors hover:text-[#A94F2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Portfolio</span>
            </Link>

            <div className="mt-4">
              <div className="relative inline-block">
                <h1
                  className="text-4xl sm:text-[42px] leading-[1.08] tracking-tight text-[#283A42]"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  Places &amp; pauses
                </h1>
                <TitleUnderline className="mt-1 h-3 w-48 sm:w-56" />
              </div>

              <p
                className="mt-2.5 text-sm text-[#283A42]/80 max-w-xs leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                A quiet notebook of roads wandered and valleys still waiting on the map.
              </p>
            </div>
          </div>

          <FaintMountainLine className="pointer-events-none absolute inset-x-0 bottom-0 h-11 w-full" />
        </header>

        {/* Desktop Editorial Detail View */}
        {selectedPlace && (
          <div className="hidden md:flex md:flex-1 md:flex-col">
            <PlaceDetail
              place={selectedPlace}
              placeNumber={selectedPlaceNumber}
              totalVisited={visitedPlaces.length}
              onClose={handleClose}
              variant="panel"
            />
          </div>
        )}

        {/* Full-Bleed List View */}
        <div className={selectedPlace ? 'block md:hidden pb-12' : 'block pb-12'}>
          {/* Section 1: Places I've been */}
          <section aria-labelledby="visited-heading" className="pt-6">
            <div
              className="flex items-baseline justify-between px-7 pb-3"
              style={{ borderBottom: '1px solid rgba(40, 58, 66, 0.08)' }}
            >
              <h2
                id="visited-heading"
                className="text-[28px] leading-none text-[#A94F2B]"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Places I&apos;ve been
              </h2>
              <span
                className="text-xs font-semibold tracking-[0.14em] text-[#A94F2B] tabular-nums"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {String(visitedPlaces.length).padStart(2, '0')}
              </span>
            </div>

            <div>
              {visitedPlaces.map((place, idx) => (
                <PlaceListRow
                  key={place.id}
                  place={place}
                  index={idx}
                  isSelected={selectedId === place.id}
                  isHovered={hoveredId === place.id}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                  onLeave={() => setHoveredId(null)}
                />
              ))}
            </div>
          </section>

          {/* Section 2: Someday */}
          <section aria-labelledby="wishlist-heading" className="pt-10">
            <div
              className="flex items-baseline justify-between px-7 pb-3"
              style={{ borderBottom: '1px solid rgba(40, 58, 66, 0.08)' }}
            >
              <h2
                id="wishlist-heading"
                className="text-[28px] leading-none text-[#3E6475]"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Someday
              </h2>
              <span
                className="text-xs font-semibold tracking-[0.14em] text-[#3E6475] tabular-nums"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {String(wishlistPlaces.length).padStart(2, '0')}
              </span>
            </div>

            <div>
              {wishlistPlaces.map((place, idx) => (
                <PlaceListRow
                  key={place.id}
                  place={place}
                  index={visitedPlaces.length + idx}
                  isSelected={selectedId === place.id}
                  isHovered={hoveredId === place.id}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                  onLeave={() => setHoveredId(null)}
                />
              ))}
            </div>
          </section>
        </div>
      </aside>

      {/* Right Map Panel (Dark Charcoal #16181A) */}
      <main className="order-1 md:order-2 relative w-full h-[45vh] min-h-[300px] md:h-screen md:flex-1">
        <WorldMap
          places={placesData}
          selectedId={selectedId}
          hoveredId={hoveredId}
          reducedMotion={reducedMotion}
          onSelect={handleSelect}
          onHover={setHoveredId}
          onLeave={() => setHoveredId(null)}
          onReset={handleClose}
        />
      </main>

      {/* Mobile Bottom Sheet when a place is selected */}
      {selectedPlace && (
        <div
          className="md:hidden fixed inset-0 z-50 flex items-end bg-[#16181A]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${selectedPlace.name}`}
          onClick={handleClose}
        >
          <div
            className="w-full max-h-[82vh] flex flex-col rounded-t-[28px] bg-[#F6F1E6] px-6 pt-3 pb-8 shadow-2xl border-t border-[#283A42]/12"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#283A42]/20 shrink-0"
            />
            <PlaceDetail
              place={selectedPlace}
              placeNumber={selectedPlaceNumber}
              totalVisited={visitedPlaces.length}
              onClose={handleClose}
              variant="sheet"
            />
          </div>
        </div>
      )}
    </div>
  );
}
