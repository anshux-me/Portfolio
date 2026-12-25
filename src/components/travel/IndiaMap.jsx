import { useEffect, useMemo, useState } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import indiaStatesTopology from '../../data/india-states.json';
import neighborsTopology from '../../data/neighbors-topo.json';

const MAP_WIDTH = 720;
const MAP_HEIGHT = 760;
const PADDING = 44;

const COUNTRY_LABELS = [
  { name: 'INDIA', coords: [79.0, 22.1], size: 12, opacity: 0.72 },
  { name: 'PAKISTAN', coords: [69.6, 29.8], size: 11, opacity: 0.9 },
  { name: 'NEPAL', coords: [84.1, 28.4], size: 10.5, opacity: 0.9 },
  { name: 'BHUTAN', coords: [90.4, 27.4], size: 9.5, opacity: 0.9 },
  { name: 'BANGLADESH', coords: [90.3, 23.7], size: 10, opacity: 0.9 },
  { name: 'SRI LANKA', coords: [80.7, 7.8], size: 10, opacity: 0.9 },
];

export default function IndiaMap({
  places,
  selectedId,
  hoveredId,
  reducedMotion,
  onSelect,
  onHover,
  onLeave,
  onReset,
}) {
  const [manualZoom, setManualZoom] = useState(1);

  const visitedPlaces = useMemo(
    () => places.filter((p) => p.status === 'visited'),
    [places],
  );

  const visitedStates = useMemo(
    () => new Set(visitedPlaces.map((p) => p.state)),
    [visitedPlaces],
  );

  const {
    neighborFeatures,
    unvisitedFeatures,
    visitedFeatures,
    pathGenerator,
    projection,
    projectedPins,
    projectedLabels,
  } = useMemo(() => {
    const statesGeo = feature(indiaStatesTopology, indiaStatesTopology.objects.states);
    const neighborsGeo = feature(neighborsTopology, neighborsTopology.objects.neighbors);

    const proj = geoMercator().fitExtent(
      [
        [PADDING, PADDING],
        [MAP_WIDTH - PADDING, MAP_HEIGHT - PADDING],
      ],
      statesGeo,
    );
    const pathGen = geoPath(proj);

    const unvisited = [];
    const visited = [];
    for (const feat of statesGeo.features) {
      const stateName = feat.properties?.name || '';
      if (visitedStates.has(stateName)) {
        visited.push(feat);
      } else {
        unvisited.push(feat);
      }
    }

    const pins = visitedPlaces
      .map((place) => {
        const coords = proj([place.lng, place.lat]);
        if (!coords) return null;
        return { ...place, x: coords[0], y: coords[1] };
      })
      .filter(Boolean);

    const labels = COUNTRY_LABELS.map((item) => {
      const coords = proj(item.coords);
      if (!coords) return null;
      return { ...item, x: coords[0], y: coords[1] };
    }).filter(Boolean);

    return {
      neighborFeatures: neighborsGeo.features || [],
      unvisitedFeatures: unvisited,
      visitedFeatures: visited,
      pathGenerator: pathGen,
      projection: proj,
      projectedPins: pins,
      projectedLabels: labels,
    };
  }, [visitedPlaces, visitedStates]);

  // Only zoom the map when a VISITED place is selected.
  const selectedVisitedPin = useMemo(
    () => projectedPins.find((p) => p.id === selectedId) || null,
    [projectedPins, selectedId],
  );

  // Reset manual zoom multiplier when switching between overview and a place
  useEffect(() => {
    setManualZoom(1);
  }, [selectedVisitedPin?.id]);

  const baseScale = selectedVisitedPin ? 2.15 : 1;
  const effectiveScale = Math.min(4, Math.max(0.85, baseScale * manualZoom));

  const stageTransform = useMemo(() => {
    if (!selectedVisitedPin) {
      return `translate3d(0%, 0%, 0) scale(${effectiveScale})`;
    }
    const xPct = (50 - (selectedVisitedPin.x / MAP_WIDTH) * 100) * effectiveScale;
    const yPct = (50 - (selectedVisitedPin.y / MAP_HEIGHT) * 100) * effectiveScale;
    return `translate3d(${xPct}%, ${yPct}%, 0) scale(${effectiveScale})`;
  }, [selectedVisitedPin, effectiveScale]);

  const showAllPlacesButton = Boolean(selectedId);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center select-none"
      style={{ backgroundColor: '#16181A' }}
    >
      {/* Floating ← ALL PLACES button (top-left of map canvas) */}
      {showAllPlacesButton && (
        <button
          type="button"
          onClick={onReset}
          className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 rounded-md border border-[#3E434B] bg-[#22252A]/90 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E6DFD3] backdrop-blur-sm transition-colors hover:bg-[#2E3238] hover:border-[#D9784F]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All places</span>
        </button>
      )}

      {/* Floating Zoom Controls (+ / −) top-right of map canvas */}
      <div
        className="absolute top-4 right-4 z-20 flex flex-col overflow-hidden rounded-md border border-[#3E434B] bg-[#22252A]/90 backdrop-blur-sm"
        role="group"
        aria-label="Map zoom controls"
      >
        <button
          type="button"
          onClick={() => setManualZoom((z) => Math.min(2.2, +(z * 1.25).toFixed(2)))}
          aria-label="Zoom in"
          className="flex h-9 w-9 items-center justify-center text-[#E6DFD3] border-b border-[#3E434B] transition-colors hover:bg-[#2E3238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9784F] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setManualZoom((z) => Math.max(0.75, +(z / 1.25).toFixed(2)))}
          aria-label="Zoom out"
          className="flex h-9 w-9 items-center justify-center text-[#E6DFD3] transition-colors hover:bg-[#2E3238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9784F] cursor-pointer"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Aspect-Locked Stage so SVG paths and HTML button pins stay locked during zoom */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div
          className="relative w-full h-full max-h-full"
          style={{
            aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}`,
            maxWidth: '100%',
            width: 'auto',
          }}
        >
          <div
            className="relative w-full h-full will-change-transform"
            style={{
              transform: stageTransform,
              transformOrigin: 'center center',
              transition: reducedMotion
                ? 'none'
                : 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* SVG Map Layers (strict bottom -> top order) */}
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="w-full h-full block overflow-visible"
              role="img"
              aria-label="Dark editorial map of India highlighting visited states and places"
            >
              {/* Layer 1: Neighboring countries */}
              <g aria-hidden="true">
                {neighborFeatures.map((feat, idx) => (
                  <path
                    key={feat.properties?.name || idx}
                    d={pathGenerator(feat) || ''}
                    fill="#1F2124"
                    stroke="#383C42"
                    strokeWidth={0.8 / Math.sqrt(effectiveScale)}
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Layer 2: Unvisited Indian states */}
              <g>
                {unvisitedFeatures.map((feat, idx) => (
                  <path
                    key={feat.properties?.name || idx}
                    d={pathGenerator(feat) || ''}
                    fill="#25272A"
                    stroke="#454A52"
                    strokeWidth={0.8 / Math.sqrt(effectiveScale)}
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Layer 3: Visited Indian states (drawn ON TOP so #D9784F border isn't clipped) */}
              <g>
                {visitedFeatures.map((feat, idx) => (
                  <path
                    key={feat.properties?.name || idx}
                    d={pathGenerator(feat) || ''}
                    fill="#4A2B23"
                    stroke="#D9784F"
                    strokeWidth={1.4 / Math.sqrt(effectiveScale)}
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Layer 4: Country labels */}
              <g aria-hidden="true">
                {projectedLabels.map((label) => (
                  <text
                    key={label.name}
                    x={label.x}
                    y={label.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#6E747B"
                    fillOpacity={label.opacity}
                    fontSize={label.size / Math.sqrt(effectiveScale)}
                    fontWeight="500"
                    letterSpacing="0.14em"
                    style={{ fontFamily: "'Inter', sans-serif", pointerEvents: 'none' }}
                  >
                    {label.name}
                  </text>
                ))}
              </g>
            </svg>

            {/* Layer 5: Visited-only pins as accessible HTML buttons (>= 44x44px tap area) */}
            {projectedPins.map((pin) => {
              const isSelected = pin.id === selectedId;
              const isHovered = pin.id === hoveredId;
              const active = isSelected || isHovered;
              const leftPct = (pin.x / MAP_WIDTH) * 100;
              const topPct = (pin.y / MAP_HEIGHT) * 100;
              const counterScale = 1 / effectiveScale;

              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => onSelect(pin.id)}
                  onMouseEnter={() => onHover(pin.id)}
                  onMouseLeave={onLeave}
                  onFocus={() => onHover(pin.id)}
                  onBlur={onLeave}
                  aria-label={`${pin.name}, ${pin.state} (Visited)`}
                  aria-pressed={isSelected}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: `translate(-50%, -50%) scale(${counterScale})`,
                    transition: reducedMotion
                      ? 'none'
                      : 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="group absolute flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
                >
                  {/* Soft glow ring when active */}
                  <span
                    aria-hidden="true"
                    className={`absolute h-7 w-7 rounded-full transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ backgroundColor: 'rgba(217, 120, 79, 0.24)' }}
                  />

                  {/* Visited circular marker: #3D231C fill, #D9784F 1.5px border, tiny #F6F1E6 inner dot */}
                  <span
                    aria-hidden="true"
                    className={`relative flex items-center justify-center rounded-full transition-transform duration-200 ${
                      active ? 'scale-125' : 'group-hover:scale-115'
                    }`}
                    style={{
                      width: isSelected ? 15 : 13,
                      height: isSelected ? 15 : 13,
                      backgroundColor: '#3D231C',
                      border: '1.5px solid #D9784F',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.45)',
                    }}
                  >
                    <span
                      className="block rounded-full"
                      style={{
                        width: 4,
                        height: 4,
                        backgroundColor: '#F6F1E6',
                      }}
                    />
                  </span>

                  {/* City name cleanly below the pin */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[calc(50%+11px)] left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tracking-[0.02em] transition-opacity duration-200 ${
                      active ? 'text-[#F6F1E6]' : 'text-[#E6DFD3]'
                    }`}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      textShadow: '0 1px 4px rgba(0, 0, 0, 0.85)',
                    }}
                  >
                    {pin.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
