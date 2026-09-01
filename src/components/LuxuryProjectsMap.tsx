import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Property } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import {
  MapPin,
  Building2,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Filter,
  Layers,
  Maximize2,
  Compass,
  ArrowUpRight,
  TrendingUp,
  Award,
  Calendar,
  Bed,
  CheckCircle2,
  PhoneCall
} from 'lucide-react';

interface LuxuryProjectsMapProps {
  properties: Property[];
  onOpenEnquire?: (propertyTitle?: string) => void;
  className?: string;
  initialCommunity?: string;
}

// Dubai hotspots preset coordinates & bounds
const DUBAI_HOTSPOTS = [
  { id: 'all', name: 'All Dubai', lat: 25.145, lng: 55.235, zoom: 11 },
  { id: 'palm-jumeirah', name: 'Palm Jumeirah', lat: 25.118, lng: 55.138, zoom: 13 },
  { id: 'downtown-dubai', name: 'Downtown Dubai', lat: 25.195, lng: 55.275, zoom: 14 },
  { id: 'dubai-marina', name: 'Dubai Marina & Harbour', lat: 25.088, lng: 55.144, zoom: 14 },
  { id: 'business-bay', name: 'Business Bay', lat: 25.184, lng: 55.265, zoom: 14 },
  { id: 'dubai-hills-estate', name: 'Dubai Hills Estate', lat: 25.115, lng: 55.253, zoom: 13 },
  { id: 'mbr-city', name: 'MBR City & Hartland', lat: 25.170, lng: 55.308, zoom: 13 },
  { id: 'dubai-creek-harbour', name: 'Dubai Creek Harbour', lat: 25.204, lng: 55.348, zoom: 13 }
];

const COMMUNITY_COORDS: Record<string, { lat: number; lng: number }> = {
  'palm-jumeirah': { lat: 25.118, lng: 55.138 },
  'downtown-dubai': { lat: 25.195, lng: 55.275 },
  'dubai-marina': { lat: 25.088, lng: 55.144 },
  'business-bay': { lat: 25.184, lng: 55.265 },
  'dubai-hills-estate': { lat: 25.115, lng: 55.253 },
  'mbr-city': { lat: 25.170, lng: 55.308 },
  'dubai-creek-harbour': { lat: 25.204, lng: 55.348 }
};

// Safe coordinate extractor guaranteeing [lat, lng] as finite numbers
export const getPropertyCoordinates = (p: Property): [number, number] => {
  if (p?.coordinates) {
    const lat = typeof p.coordinates.lat === 'number' ? p.coordinates.lat : parseFloat(String(p.coordinates.lat));
    const lng = typeof p.coordinates.lng === 'number' ? p.coordinates.lng : parseFloat(String(p.coordinates.lng));
    if (Number.isFinite(lat) && Number.isFinite(lng) && !Number.isNaN(lat) && !Number.isNaN(lng)) {
      return [lat, lng];
    }
  }

  // Fallback to community coords
  if (p?.communitySlug && COMMUNITY_COORDS[p.communitySlug]) {
    return [COMMUNITY_COORDS[p.communitySlug].lat, COMMUNITY_COORDS[p.communitySlug].lng];
  }

  if (p?.community) {
    const commLower = p.community.toLowerCase();
    for (const [slug, coords] of Object.entries(COMMUNITY_COORDS)) {
      if (commLower.includes(slug.replace(/-/g, ' ')) || slug.includes(commLower.replace(/\s+/g, '-'))) {
        return [coords.lat, coords.lng];
      }
    }
  }

  // Default Dubai center fallback
  return [25.145, 55.235];
};

// Helper sub-component to control map viewport smoothly without LatLng errors
const MapViewportController: React.FC<{
  center: [number, number];
  zoom: number;
  selectedCoord?: [number, number] | null;
}> = ({ center, zoom, selectedCoord }) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    if (
      selectedCoord &&
      Array.isArray(selectedCoord) &&
      selectedCoord.length === 2 &&
      Number.isFinite(selectedCoord[0]) &&
      Number.isFinite(selectedCoord[1]) &&
      !Number.isNaN(selectedCoord[0]) &&
      !Number.isNaN(selectedCoord[1])
    ) {
      try {
        const safeZoom = Math.max(Number.isFinite(map.getZoom()) ? map.getZoom() : 13, 14);
        map.flyTo([selectedCoord[0], selectedCoord[1]], safeZoom, {
          duration: 1.2,
          easeLinearity: 0.25
        });
      } catch (err) {
        console.warn('Leaflet flyTo error:', err);
      }
    } else if (
      center &&
      Array.isArray(center) &&
      center.length === 2 &&
      Number.isFinite(center[0]) &&
      Number.isFinite(center[1]) &&
      !Number.isNaN(center[0]) &&
      !Number.isNaN(center[1])
    ) {
      try {
        const safeZoom = Number.isFinite(zoom) && !Number.isNaN(zoom) ? zoom : 12;
        map.flyTo([center[0], center[1]], safeZoom, {
          duration: 1.2,
          easeLinearity: 0.25
        });
      } catch (err) {
        console.warn('Leaflet flyTo error:', err);
      }
    }
  }, [center, zoom, selectedCoord, map]);

  return null;
};

export const LuxuryProjectsMap: React.FC<LuxuryProjectsMapProps> = ({
  properties,
  onOpenEnquire,
  className = '',
  initialCommunity
}) => {
  const { formatPrice } = useCurrency();
  const [selectedHotspot, setSelectedHotspot] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [mapTheme, setMapTheme] = useState<'voyager' | 'dark' | 'osm'>('voyager');
  const [showOnlyFeatured, setShowOnlyFeatured] = useState<boolean>(false);

  // Set initial community if provided
  useEffect(() => {
    if (initialCommunity) {
      const match = DUBAI_HOTSPOTS.find(
        (h) => h.id === initialCommunity || h.name.toLowerCase().includes(initialCommunity.toLowerCase())
      );
      if (match) {
        setSelectedHotspot(match.id);
      }
    }
  }, [initialCommunity]);

  // Filter properties with valid coordinates
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const [lat, lng] = getPropertyCoordinates(p);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || Number.isNaN(lat) || Number.isNaN(lng)) {
        return false;
      }
      if (selectedHotspot !== 'all') {
        const matchesCommunity =
          p.communitySlug === selectedHotspot ||
          p.community?.toLowerCase().includes(selectedHotspot.replace(/-/g, ' '));
        if (!matchesCommunity) return false;
      }
      if (selectedType !== 'All' && p.type?.toLowerCase() !== selectedType.toLowerCase()) {
        return false;
      }
      if (selectedStatus !== 'All' && p.status?.toLowerCase() !== selectedStatus.toLowerCase()) {
        return false;
      }
      if (showOnlyFeatured && !p.isFeatured) {
        return false;
      }
      return true;
    });
  }, [properties, selectedHotspot, selectedType, selectedStatus, showOnlyFeatured]);

  const activeHotspot = useMemo(() => {
    const found = DUBAI_HOTSPOTS.find((h) => h.id === selectedHotspot);
    if (found && Number.isFinite(found.lat) && Number.isFinite(found.lng)) {
      return found;
    }
    return DUBAI_HOTSPOTS[0];
  }, [selectedHotspot]);

  const selectedProperty = useMemo(() => {
    return properties.find((p) => p.id === selectedPropertyId) || null;
  }, [properties, selectedPropertyId]);

  const selectedCoord = useMemo<[number, number] | null>(() => {
    if (!selectedProperty) return null;
    return getPropertyCoordinates(selectedProperty);
  }, [selectedProperty]);

  // Generate luxury SVG/HTML Pin icon
  const createLuxuryMarkerIcon = (property: Property, isSelected: boolean) => {
    const isFeatured = property.isFeatured;
    const priceText = property.priceStartingFrom || (property.price ? `AED ${(property.price / 1000000).toFixed(1)}M` : 'Price on App');

    const pinHtml = `
      <div class="luxury-map-pin ${isSelected ? 'active' : ''} cursor-pointer group relative flex flex-col items-center">
        <!-- Floating Price Badge -->
        <div class="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-tight shadow-xl flex items-center gap-1.5 whitespace-nowrap transition-transform duration-300 ${
          isSelected
            ? 'bg-[#8C6D3F] text-white border-2 border-white scale-110'
            : isFeatured
            ? 'bg-[#18181B] text-[#E8DCC4] border border-[#C5A880]/60'
            : 'bg-white text-[#18181B] border border-[#E8E4DC]'
        }">
          ${
            isFeatured
              ? '<span class="w-1.5 h-1.5 rounded-full bg-[#C5A880] animate-ping inline-block"></span>'
              : ''
          }
          <span>${priceText}</span>
        </div>

        <!-- Pin Needle / Anchor -->
        <div class="w-2.5 h-2.5 rotate-45 -mt-1 shadow-md transition-colors ${
          isSelected
            ? 'bg-[#8C6D3F] border-r-2 border-b-2 border-white'
            : isFeatured
            ? 'bg-[#18181B] border-r border-b border-[#C5A880]'
            : 'bg-white border-r border-b border-[#E8E4DC]'
        }"></div>
      </div>
    `;

    return L.divIcon({
      html: pinHtml,
      className: 'custom-div-icon',
      iconSize: [110, 42],
      iconAnchor: [55, 38],
      popupAnchor: [0, -36]
    });
  };

  // Map Tile Providers
  const tileProviders = {
    voyager: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    osm: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
  };

  const initialCenter: [number, number] = [
    Number.isFinite(activeHotspot.lat) ? activeHotspot.lat : 25.145,
    Number.isFinite(activeHotspot.lng) ? activeHotspot.lng : 55.235
  ];

  return (
    <div
      id="luxury-projects-map"
      className={`bg-white border border-[#E8E4DC] rounded-3xl overflow-hidden shadow-xl ${className}`}
    >
      {/* Header & Filter Controls Bar */}
      <div className="p-6 sm:p-8 border-b border-[#E8E4DC] bg-[#FAF9F5]/80 backdrop-blur-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Section Title */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E4DC] text-[#8C6D3F] text-[11px] font-bold tracking-wider uppercase mb-2 shadow-xs">
              <Compass className="w-3.5 h-3.5" />
              <span>Interactive Dubai Prime Geography</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
              Dubai Luxury Projects Map
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] font-light mt-1">
              Explore exclusive off-plan launches, waterfront penthouses, and branded residences across Dubai’s most coveted districts.
            </p>
          </div>

          {/* Quick Stats & Map Theme Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-[#E8E4DC] text-xs font-semibold text-[#18181B] shadow-xs">
              <Building2 className="w-3.5 h-3.5 text-[#8C6D3F]" />
              <span>
                <strong className="text-[#8C6D3F]">{filteredProperties.length}</strong> Projects Displayed
              </span>
            </div>

            {/* Map Theme Toggle */}
            <div className="flex items-center rounded-xl bg-white border border-[#E8E4DC] p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setMapTheme('voyager')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                  mapTheme === 'voyager'
                    ? 'bg-[#8C6D3F] text-white'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
                title="Light Clean Map"
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => setMapTheme('dark')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                  mapTheme === 'dark'
                    ? 'bg-[#18181B] text-[#E8DCC4]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
                title="Dark Luxury Map"
              >
                Dark
              </button>
            </div>
          </div>
        </div>

        {/* Hotspots Location Scrollable Pills */}
        <div className="mt-6 pt-5 border-t border-[#E8E4DC]/80">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-[11px] font-bold text-[#71717A] uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#8C6D3F]" /> Area:
            </span>
            {DUBAI_HOTSPOTS.map((hotspot) => {
              const count = properties.filter((p) =>
                hotspot.id === 'all'
                  ? true
                  : p.communitySlug === hotspot.id ||
                    p.community?.toLowerCase().includes(hotspot.name.toLowerCase())
              ).length;

              const isSelected = selectedHotspot === hotspot.id;
              return (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={() => {
                    setSelectedHotspot(hotspot.id);
                    setSelectedPropertyId(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                    isSelected
                      ? 'bg-[#18181B] text-white shadow-md'
                      : 'bg-white text-[#52525B] border border-[#E8E4DC] hover:border-[#8C6D3F] hover:text-[#18181B]'
                  }`}
                >
                  <span>{hotspot.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isSelected
                        ? 'bg-[#8C6D3F] text-white'
                        : 'bg-[#FAF9F5] text-[#71717A]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Secondary Sub-filters (Type, Status, Featured) */}
          <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-[#E8E4DC]/40 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-[#71717A] font-medium">Type:</span>
              {['All', 'Apartment', 'Penthouse', 'Villa'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer font-medium ${
                    selectedType === type
                      ? 'bg-[#8C6D3F] text-white'
                      : 'bg-white border border-[#E8E4DC] text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <span className="text-[#E8E4DC] hidden sm:inline">|</span>

            <div className="flex items-center gap-1.5">
              <span className="text-[#71717A] font-medium">Status:</span>
              {['All', 'Off-Plan', 'Ready'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer font-medium ${
                    selectedStatus === status
                      ? 'bg-[#18181B] text-white'
                      : 'bg-white border border-[#E8E4DC] text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowOnlyFeatured(!showOnlyFeatured)}
              className={`ml-auto px-3 py-1 rounded-lg border transition flex items-center gap-1.5 cursor-pointer font-semibold ${
                showOnlyFeatured
                  ? 'bg-amber-50 border-[#C5A880] text-[#8C6D3F]'
                  : 'bg-white border-[#E8E4DC] text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8C6D3F]" />
              <span>Featured Only</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Map & Interactive Property Drawer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 relative min-h-[560px]">
        {/* Left Interactive Projects Sidebar on Desktop */}
        <div className="hidden lg:flex lg:col-span-4 flex-col border-r border-[#E8E4DC] bg-white h-[600px] overflow-y-auto divide-y divide-[#E8E4DC]/60">
          <div className="p-3.5 bg-[#FAF9F5] border-b border-[#E8E4DC] sticky top-0 z-10 flex items-center justify-between">
            <span className="text-xs font-bold text-[#18181B] uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#8C6D3F]" />
              <span>Projects in {activeHotspot.name}</span>
            </span>
            <span className="text-[11px] text-[#71717A]">
              Click card to locate on map
            </span>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="p-8 text-center text-[#71717A] space-y-2">
              <Building2 className="w-8 h-8 mx-auto text-[#D4C5B0]" />
              <p className="text-sm font-medium">No projects match current filters.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedHotspot('all');
                  setSelectedType('All');
                  setSelectedStatus('All');
                  setShowOnlyFeatured(false);
                }}
                className="text-xs text-[#8C6D3F] font-bold hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            filteredProperties.map((p) => {
              const isSelected = p.id === selectedPropertyId;
              return (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedPropertyId(p.id);
                  }}
                  className={`p-4 transition cursor-pointer flex gap-3.5 relative ${
                    isSelected
                      ? 'bg-[#FAF9F5] border-l-4 border-l-[#8C6D3F]'
                      : 'hover:bg-[#FAF9F5]/60'
                  }`}
                >
                  <img
                    src={p.heroImage}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#E8E4DC]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D3F] truncate">
                        {p.developer}
                      </span>
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                          p.status === 'Off-Plan'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-[#18181B] truncate group-hover:text-[#8C6D3F] transition">
                      {p.title}
                    </h4>

                    <div className="text-[11px] text-[#71717A] truncate flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#8C6D3F] shrink-0" />
                      <span>{p.location}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#E8E4DC]/60">
                      <span className="text-xs font-bold text-[#8C6D3F] font-['Italiana',serif]">
                        {p.priceStartingFrom || (p.price ? formatPrice(p.price) : 'Price on App')}
                      </span>
                      <span className="text-[10px] text-[#71717A] flex items-center gap-1 font-medium">
                        <Bed className="w-3 h-3 text-[#8C6D3F]" />
                        {p.bedrooms}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Map Container Viewport */}
        <div className="col-span-1 lg:col-span-8 relative h-[500px] lg:h-[600px]">
          <MapContainer
            center={initialCenter}
            zoom={Number.isFinite(activeHotspot.zoom) ? activeHotspot.zoom : 11}
            scrollWheelZoom={false}
            className="w-full h-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url={tileProviders[mapTheme]}
            />

            <MapViewportController
              center={initialCenter}
              zoom={Number.isFinite(activeHotspot.zoom) ? activeHotspot.zoom : 11}
              selectedCoord={selectedCoord}
            />

            {filteredProperties.map((p) => {
              const coords = getPropertyCoordinates(p);
              if (!coords || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) return null;
              const isSelected = p.id === selectedPropertyId;

              return (
                <Marker
                  key={p.id}
                  position={[coords[0], coords[1]]}
                  icon={createLuxuryMarkerIcon(p, isSelected)}
                  eventHandlers={{
                    click: () => {
                      setSelectedPropertyId(p.id);
                    }
                  }}
                >
                  <Popup className="luxury-custom-popup" closeButton={false}>
                    <div className="w-64 p-3 bg-white space-y-2">
                      <div className="relative h-28 rounded-xl overflow-hidden mb-2">
                        <img
                          src={p.heroImage}
                          alt={p.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#18181B]/80 text-[#E8DCC4] text-[9px] font-bold uppercase backdrop-blur-xs">
                          {p.developer}
                        </div>
                        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-[#8C6D3F] text-white text-[10px] font-bold">
                          {p.priceStartingFrom || (p.price ? formatPrice(p.price) : 'Price on App')}
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-[#18181B] leading-tight">
                        {p.title}
                      </h4>
                      <p className="text-[10px] text-[#71717A] truncate flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#8C6D3F]" />
                        {p.location}
                      </p>

                      <div className="flex items-center justify-between text-[10px] text-[#52525B] pt-1 border-t border-[#E8E4DC]">
                        <span>{p.bedrooms}</span>
                        <span className="font-semibold text-emerald-700">
                          {p.handoverDate}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        <Link
                          to={`/properties/${p.slug}`}
                          className="py-1.5 text-center rounded-lg bg-[#18181B] text-white text-[10px] font-bold hover:bg-[#27272A] transition"
                        >
                          View Details
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            if (onOpenEnquire) onOpenEnquire(p.title);
                          }}
                          className="py-1.5 text-center rounded-lg gold-gradient-btn text-white text-[10px] font-bold shadow-xs cursor-pointer"
                        >
                          Enquire VIP
                        </button>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>

          {/* Floating Selected Property Highlight Card on Mobile / Overlay */}
          {selectedProperty && (
            <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-[1000] bg-white/95 backdrop-blur-md border border-[#C5A880]/50 rounded-2xl p-4 shadow-2xl animate-float-subtle">
              <button
                type="button"
                onClick={() => setSelectedPropertyId(null)}
                className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-zinc-100 text-zinc-500 hover:text-black flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                ✕
              </button>

              <div className="flex gap-3">
                <img
                  src={selectedProperty.heroImage}
                  alt={selectedProperty.title}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-xl object-cover shrink-0 border border-[#E8E4DC]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D3F]">
                      {selectedProperty.developer}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                      {selectedProperty.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#18181B] truncate font-['Italiana',serif]">
                    {selectedProperty.title}
                  </h3>

                  <div className="text-[11px] text-[#71717A] truncate flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#8C6D3F]" />
                    <span>{selectedProperty.location}</span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="text-sm font-bold text-[#8C6D3F]">
                      {selectedProperty.priceStartingFrom || (selectedProperty.price ? formatPrice(selectedProperty.price) : 'Price on App')}
                    </span>
                    {selectedProperty.price >= 2000000 && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
                        10-Yr Visa
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-[#E8E4DC]">
                <Link
                  to={`/properties/${selectedProperty.slug}`}
                  className="py-2 text-center rounded-xl bg-[#18181B] text-white text-xs font-bold hover:bg-[#27272A] transition flex items-center justify-center gap-1"
                >
                  <span>Project Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    if (onOpenEnquire) onOpenEnquire(selectedProperty.title);
                  }}
                  className="py-2 text-center rounded-xl gold-gradient-btn text-white text-xs font-bold shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>VIP Brochure</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Map Footer District Highlights */}
      <div className="p-4 sm:p-6 bg-[#FAF9F5] border-t border-[#E8E4DC] grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div className="p-2">
          <span className="block text-xs font-bold text-[#8C6D3F] uppercase tracking-wider">
            Palm Jumeirah
          </span>
          <span className="text-[11px] text-[#52525B]">Beachfront Penthouses & Villas</span>
        </div>
        <div className="p-2">
          <span className="block text-xs font-bold text-[#8C6D3F] uppercase tracking-wider">
            Downtown Dubai
          </span>
          <span className="text-[11px] text-[#52525B]">Burj Khalifa & Opera District</span>
        </div>
        <div className="p-2">
          <span className="block text-xs font-bold text-[#8C6D3F] uppercase tracking-wider">
            Dubai Harbour
          </span>
          <span className="text-[11px] text-[#52525B]">Superyacht Marina Living</span>
        </div>
        <div className="p-2">
          <span className="block text-xs font-bold text-[#8C6D3F] uppercase tracking-wider">
            Dubai Hills Estate
          </span>
          <span className="text-[11px] text-[#52525B]">Championship Golf Mansions</span>
        </div>
      </div>
    </div>
  );
};
