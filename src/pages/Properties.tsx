import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api';
import { Property, Community, Developer } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { LuxuryProjectsMap } from '../components/LuxuryProjectsMap';
import { useCurrency } from '../context/CurrencyContext';
import {
  Search,
  SlidersHorizontal,
  X,
  Building,
  Bed,
  Layers,
  Sparkles,
  ChevronDown,
  LayoutGrid,
  Map as MapIcon
} from 'lucide-react';

interface PropertiesProps {
  onOpenEnquire: (prop?: Property) => void;
}

export const Properties: React.FC<PropertiesProps> = ({ onOpenEnquire }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState<Property[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  // Filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCommunity, setSelectedCommunity] = useState(searchParams.get('community') || '');
  const [selectedDeveloper, setSelectedDeveloper] = useState(searchParams.get('developer') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || '');
  const [selectedBedrooms, setSelectedBedrooms] = useState(searchParams.get('bedrooms') || '');
  const [maxPrice, setMaxPrice] = useState<number>(35000000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { formatPrice } = useCurrency();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propsRes, commsRes, devsRes] = await Promise.all([
          api.get('/properties'),
          api.get('/communities'),
          api.get('/developers')
        ]);
        setProperties(propsRes.data || []);
        setCommunities(commsRes.data || []);
        setDevelopers(devsRes.data || []);
      } catch (err) {
        console.error('Error fetching property directory:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Update state when URL params change
  useEffect(() => {
    if (searchParams.get('type')) setSelectedType(searchParams.get('type') || '');
    if (searchParams.get('community')) setSelectedCommunity(searchParams.get('community') || '');
    if (searchParams.get('developer')) setSelectedDeveloper(searchParams.get('developer') || '');
    if (searchParams.get('status')) setSelectedStatus(searchParams.get('status') || '');
  }, [searchParams]);

  // Filter logic
  const filtered = properties
    .filter((p) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesCommunity = p.community.toLowerCase().includes(q);
        const matchesDeveloper = p.developer.toLowerCase().includes(q);
        const matchesLocation = p.location.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCommunity && !matchesDeveloper && !matchesLocation) return false;
      }
      // Community
      if (selectedCommunity && p.community !== selectedCommunity) return false;
      // Developer
      if (selectedDeveloper && p.developer !== selectedDeveloper) return false;
      // Type
      if (selectedType && p.type !== selectedType) return false;
      // Status
      if (selectedStatus && p.status !== selectedStatus) return false;
      // Bedrooms
      if (selectedBedrooms) {
        if (!p.bedrooms.toLowerCase().includes(selectedBedrooms.toLowerCase())) return false;
      }
      // Max Price
      if (p.price > maxPrice) return false;

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCommunity('');
    setSelectedDeveloper('');
    setSelectedType('');
    setSelectedStatus('');
    setSelectedBedrooms('');
    setMaxPrice(35000000);
    setSearchParams({});
  };

  const hasActiveFilters =
    searchQuery ||
    selectedCommunity ||
    selectedDeveloper ||
    selectedType ||
    selectedStatus ||
    selectedBedrooms ||
    maxPrice < 35000000;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F3EB] border border-[#E8E4DC] text-[#8C6D3F] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Dubai Property Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Luxury Properties & Off-Plan Launches
          </h1>
          <p className="text-xs sm:text-sm text-[#52525B]">
            Showing <strong className="text-[#8C6D3F] font-bold">{filtered.length}</strong> exclusive verified developments across Dubai.
          </p>
        </div>

        {/* Top Search & Controls Bar */}
        <div className="bg-white border border-[#E8E4DC] rounded-2xl p-4 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project, developer, or community..."
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none focus:border-[#C5A880] focus:bg-white transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#18181B]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* View Mode Toggle, Sort & Mobile Filter Toggle */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* View Mode Switcher */}
            <div className="flex items-center rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#18181B] text-white shadow-xs'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-[#8C6D3F] text-white shadow-xs'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Map View</span>
              </button>
            </div>

            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 py-2.5 px-4 rounded-xl bg-[#FAF9F5] text-xs font-semibold text-[#18181B] border border-[#E8E4DC] hover:border-[#C5A880]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Filters</span>
              {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-[#C5A880]" />}
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#52525B] whitespace-nowrap">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3 py-2 text-xs text-[#18181B] font-semibold outline-none cursor-pointer focus:border-[#C5A880]"
              >
                <option value="featured">Featured / VIP</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Launches</option>
              </select>
            </div>
          </div>
        </div>

        {/* Conditional View: Map View vs Grid Layout */}
        {viewMode === 'map' ? (
          <div className="space-y-6">
            <LuxuryProjectsMap
              properties={filtered}
              onOpenEnquire={(title) => {
                const matched = properties.find((p) => p.title === title);
                onOpenEnquire(matched || undefined);
              }}
            />
          </div>
        ) : (
          /* Layout Grid: Sidebar Filters + Property Cards */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <div
            className={`lg:col-span-3 bg-white border border-[#E8E4DC] rounded-2xl p-6 space-y-6 lg:block shadow-sm ${
              mobileFiltersOpen ? 'block' : 'hidden'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E4DC]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#18181B]">
                <SlidersHorizontal className="w-4 h-4 text-[#C5A880]" />
                <span>Refine Search</span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-[11px] text-[#8C6D3F] hover:text-[#C5A880] font-semibold underline underline-offset-2 cursor-pointer"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Status (Off-Plan vs Ready) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#52525B]">Project Status</label>
              <div className="grid grid-cols-3 gap-1.5">
                {['', 'Off-Plan', 'Ready'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedStatus(st)}
                    className={`py-2 px-2 text-xs rounded-xl font-medium transition cursor-pointer ${
                      selectedStatus === st
                        ? 'gold-gradient-btn font-bold text-white shadow-sm'
                        : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC] hover:border-[#C5A880]'
                    }`}
                  >
                    {st === '' ? 'All' : st}
                  </button>
                ))}
              </div>
            </div>

            {/* Property Type */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#52525B]">Property Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-xs text-[#18181B] outline-none focus:border-[#C5A880] focus:bg-white"
              >
                <option value="">All Types</option>
                <option value="Apartment">Apartments</option>
                <option value="Penthouse">Penthouses</option>
                <option value="Villa">Villas</option>
                <option value="Townhouse">Townhouses</option>
                <option value="Duplex">Duplexes</option>
                <option value="Studio">Studio Apartments</option>
              </select>
            </div>

            {/* Community Select */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#52525B]">Community / Location</label>
              <select
                value={selectedCommunity}
                onChange={(e) => setSelectedCommunity(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-xs text-[#18181B] outline-none focus:border-[#C5A880] focus:bg-white"
              >
                <option value="">All Communities</option>
                {communities.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Developer Select */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#52525B]">Master Developer</label>
              <select
                value={selectedDeveloper}
                onChange={(e) => setSelectedDeveloper(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-xs text-[#18181B] outline-none focus:border-[#C5A880] focus:bg-white"
              >
                <option value="">All Developers</option>
                {developers.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Bedrooms Select */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#52525B]">Bedrooms</label>
              <div className="grid grid-cols-4 gap-1.5">
                {['', '1', '2', '3', '4', '5'].map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBedrooms(b)}
                    className={`py-1.5 text-xs rounded-lg font-medium transition cursor-pointer ${
                      selectedBedrooms === b
                        ? 'gold-gradient-btn font-bold text-white shadow-sm'
                        : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC] hover:border-[#C5A880]'
                    }`}
                  >
                    {b === '' ? 'All' : `${b} BR`}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price Slider */}
            <div className="space-y-2 pt-2 border-t border-[#E8E4DC]">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#52525B]">Max Budget</span>
                <span className="text-[#8C6D3F] font-bold">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min={1000000}
                max={35000000}
                step={500000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#C5A880] bg-[#E8E4DC] h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="bg-white border border-[#E8E4DC] rounded-3xl p-12 text-center space-y-4 shadow-sm">
                <Building className="w-12 h-12 text-[#C5A880]/60 mx-auto" />
                <h3 className="text-xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  No matching properties found
                </h3>
                <p className="text-xs text-[#52525B] max-w-sm mx-auto">
                  Try adjusting your filters or search keywords to view available luxury Dubai projects.
                </p>
                <button
                  onClick={resetFilters}
                  className="py-2.5 px-6 rounded-xl gold-gradient-btn font-bold text-xs uppercase cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    onEnquire={(p) => onOpenEnquire(p)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
};
