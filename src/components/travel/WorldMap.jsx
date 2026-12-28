import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowLeft, Minus, Plus } from 'lucide-react';

const DEFAULT_CENTER = [22.5, 83.8];
const DEFAULT_ZOOM = 5;
const FOCUS_ZOOM = 6;
const MIN_ZOOM = 3;
const MAX_ZOOM = 18;
const CARTO_KEY = (import.meta.env.VITE_CARTO_KEY || '').trim();

const COUNTRY_LABELS = [
  { name: 'INDIA', coords: [22.2, 79.0] },
  { name: 'PAKISTAN', coords: [30.0, 69.5] },
  { name: 'CHINA', coords: [35.2, 92.5] },
  { name: 'NEPAL', coords: [28.4, 84.1] },
  { name: 'BHUTAN', coords: [27.5, 90.4] },
  { name: 'BANGLADESH', coords: [23.8, 90.3] },
  { name: 'MYANMAR', coords: [21.2, 96.2] },
  { name: 'SRI LANKA', coords: [7.8, 80.7] },
];

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function createPinIcon(place, { isSelected, isHovered }) {
  const isVisited = place.status === 'visited';
  const active = isSelected || isHovered;
  const safeName = escapeHtml(place.name);
  const safeLabel = escapeHtml(
    `${place.name}, ${place.state} (${isVisited ? 'Visited' : 'Someday'})`,
  );

  const classes = [
    'travel-pin-btn',
    isVisited ? 'travel-pin-visited' : 'travel-pin-wishlist',
    isSelected ? 'is-selected' : '',
    active ? 'is-active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const html = `
    <span class="${classes}" role="presentation">
      <span class="travel-pin-glow" aria-hidden="true"></span>
      <span class="travel-pin-dot" aria-hidden="true">
        <span class="travel-pin-core"></span>
      </span>
      <span class="travel-pin-label" aria-hidden="true">${safeName}</span>
    </span>
  `;

  return L.divIcon({
    className: 'travel-pin-icon',
    html,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    ariaLabel: safeLabel,
  });
}

export default function WorldMap({
  places,
  selectedId,
  hoveredId,
  reducedMotion,
  onSelect,
  onHover,
  onLeave,
  onReset,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef(new Map());
  const callbacksRef = useRef({ onSelect, onHover, onLeave });
  const prevSelectedIdRef = useRef(selectedId);

  useEffect(() => {
    callbacksRef.current = { onSelect, onHover, onLeave };
  }, [onSelect, onHover, onLeave]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      minZoom: MIN_ZOOM,
      maxZoom: MAX_ZOOM,
      zoomControl: false,
      attributionControl: true,
      worldCopyJump: true,
      dragging: true,
      touchZoom: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      boxZoom: true,
      keyboard: true,
      maxBounds: [
        [-85, -Infinity],
        [85, Infinity],
      ],
      maxBoundsViscosity: 0.8,
    });

    L.tileLayer(
      `https://basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}.png?key=${encodeURIComponent(CARTO_KEY)}`,
      {
        maxZoom: MAX_ZOOM,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions" target="_blank" rel="noreferrer">CARTO</a>',
      },
    ).addTo(map);

    map.attributionControl.setPrefix(false);

    // Custom panes so borders and labels stay strictly below pins
    const bordersPane = map.createPane('stateBordersPane');
    bordersPane.style.zIndex = '350';
    bordersPane.style.pointerEvents = 'none';

    const labelsPane = map.createPane('countryLabelsPane');
    labelsPane.style.zIndex = '450';
    labelsPane.style.pointerEvents = 'none';

    // Non-clickable country labels
    COUNTRY_LABELS.forEach(({ name, coords }) => {
      L.marker(coords, {
        pane: 'countryLabelsPane',
        interactive: false,
        keyboard: false,
        icon: L.divIcon({
          className: 'travel-country-label-icon',
          html: `<span class="travel-country-label" aria-hidden="true">${escapeHtml(name)}</span>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        }),
      }).addTo(map);
    });

    mapRef.current = map;

    let cancelled = false;
    let stateLayer = null;

    import('./india-states.simplified.json')
      .then((mod) => {
        if (cancelled || !mapRef.current) return;
        const geoData = mod.default || mod;
        if (!geoData || geoData.type !== 'FeatureCollection') return;

        stateLayer = L.geoJSON(geoData, {
          pane: 'stateBordersPane',
          interactive: false,
          style: {
            color: '#A94F2B',
            weight: 1,
            opacity: 0.6,
            fill: false,
          },
        }).addTo(map);
      })
      .catch((err) => {
        if (!cancelled) {
          console.warn('Could not load India state boundaries:', err);
        }
      });

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      if (stateLayer) {
        stateLayer.remove();
        stateLayer = null;
      }
      markersRef.current.clear();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Create / sync one pin per place (no clustering)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const currentIds = new Set(places.map((p) => p.id));

    for (const [id, marker] of markersRef.current.entries()) {
      if (!currentIds.has(id)) {
        marker.remove();
        markersRef.current.delete(id);
      }
    }

    for (const place of places) {
      if (typeof place.lat !== 'number' || typeof place.lng !== 'number') continue;

      const isSelected = place.id === selectedId;
      const isHovered = place.id === hoveredId;
      const icon = createPinIcon(place, { isSelected, isHovered });

      let marker = markersRef.current.get(place.id);
      if (!marker) {
        marker = L.marker([place.lat, place.lng], {
          icon,
          keyboard: true,
          alt: `${place.name}, ${place.state} (${place.status === 'visited' ? 'Visited' : 'Someday'})`,
          riseOnHover: true,
        });

        marker.on('click', () => {
          callbacksRef.current.onSelect(place.id);
        });
        marker.on('mouseover', () => {
          callbacksRef.current.onHover(place.id);
        });
        marker.on('mouseout', () => {
          callbacksRef.current.onLeave();
        });

        marker.addTo(map);

        const el = marker.getElement();
        if (el) {
          el.setAttribute('role', 'button');
          el.setAttribute('aria-pressed', String(isSelected));
          el.addEventListener('focus', () => callbacksRef.current.onHover(place.id));
          el.addEventListener('blur', () => callbacksRef.current.onLeave());
        }

        markersRef.current.set(place.id, marker);
      } else {
        marker.setLatLng([place.lat, place.lng]);
        marker.setIcon(icon);
        const el = marker.getElement();
        if (el) {
          el.setAttribute('aria-pressed', String(isSelected));
        }
      }

      marker.setZIndexOffset(isSelected ? 1000 : isHovered ? 500 : 0);
    }
  }, [places, selectedId, hoveredId]);

  // Fly to selected place (or reset to world view when cleared)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const prevId = prevSelectedIdRef.current;
    prevSelectedIdRef.current = selectedId;

    if (selectedId) {
      const place = places.find((p) => p.id === selectedId);
      if (!place || typeof place.lat !== 'number' || typeof place.lng !== 'number') return;

      const targetZoom = Math.max(map.getZoom(), FOCUS_ZOOM);
      if (reducedMotion) {
        map.setView([place.lat, place.lng], targetZoom, { animate: false });
      } else {
        map.flyTo([place.lat, place.lng], targetZoom, {
          duration: 0.85,
          easeLinearity: 0.25,
        });
      }
    } else if (prevId) {
      if (reducedMotion) {
        map.setView(DEFAULT_CENTER, DEFAULT_ZOOM, { animate: false });
      } else {
        map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, {
          duration: 0.75,
          easeLinearity: 0.25,
        });
      }
    }
  }, [selectedId, places, reducedMotion]);

  const handleZoomIn = () => {
    mapRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut();
  };

  const showAllPlacesButton = Boolean(selectedId);

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{ backgroundColor: '#16181A' }}
    >
      {/* Floating ← ALL PLACES button (top-left of map canvas) */}
      {showAllPlacesButton && (
        <button
          type="button"
          onClick={onReset}
          className="absolute top-4 left-4 z-[500] inline-flex items-center gap-2 rounded-md border border-[#3E434B] bg-[#22252A]/90 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E6DFD3] backdrop-blur-sm transition-colors hover:bg-[#2E3238] hover:border-[#D9784F]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9784F] cursor-pointer"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All places</span>
        </button>
      )}

      {/* Floating Zoom Controls (+ / −) top-right of map canvas */}
      <div
        className="absolute top-4 right-4 z-[500] flex flex-col overflow-hidden rounded-md border border-[#3E434B] bg-[#22252A]/90 backdrop-blur-sm"
        role="group"
        aria-label="Map zoom controls"
      >
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          className="flex h-9 w-9 items-center justify-center text-[#E6DFD3] border-b border-[#3E434B] transition-colors hover:bg-[#2E3238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9784F] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          className="flex h-9 w-9 items-center justify-center text-[#E6DFD3] transition-colors hover:bg-[#2E3238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9784F] cursor-pointer"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Leaflet Map Canvas */}
      <div
        ref={containerRef}
        className="travel-leaflet-map w-full h-full"
        aria-label="Interactive world map showing visited and wishlist places"
      />
    </div>
  );
}
