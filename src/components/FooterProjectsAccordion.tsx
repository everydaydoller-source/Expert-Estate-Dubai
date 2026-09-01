import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Property, Developer, Community } from '../types';
import api from '../api';
import { useCurrency } from '../context/CurrencyContext';
import {
  Building2,
  MapPin,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ExternalLink,
  Search,
  Bed,
  Calendar,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  FolderTree
} from 'lucide-react';

// Fallback initial properties for zero-delay instant SEO crawlability and offline rendering
const fallbackProperties: Partial<Property>[] = [
  {
    id: 'prop-1',
    title: 'Sobha SeaHaven Tower B',
    slug: 'sobha-seahaven-tower-b',
    developer: 'Sobha Realty',
    developerSlug: 'sobha-realty',
    community: 'Dubai Marina & Harbour',
    communitySlug: 'dubai-marina',
    type: 'Apartment',
    status: 'Off-Plan',
    price: 3450000,
    priceStartingFrom: 'AED 3.45M',
    bedrooms: '1, 2 & 3 BR',
    location: 'Dubai Harbour, Dubai Marina',
    handoverDate: 'Q4 2026',
    reraNumber: 'RERA Project #2681',
    isFeatured: true
  },
  {
    id: 'prop-2',
    title: 'Bugatti Residences by Binghatti',
    slug: 'bugatti-residences-by-binghatti',
    developer: 'Binghatti Developers',
    developerSlug: 'binghatti-developers',
    community: 'Business Bay',
    communitySlug: 'business-bay',
    type: 'Penthouse',
    status: 'Off-Plan',
    price: 19800000,
    priceStartingFrom: 'AED 19.8M',
    bedrooms: '2, 3 & 4 BR + Sky Mansions',
    location: 'Dubai Water Canal, Business Bay',
    handoverDate: 'Q4 2026',
    reraNumber: 'RERA Project #2904',
    isFeatured: true
  },
  {
    id: 'prop-3',
    title: 'Burj Crown by Emaar',
    slug: 'burj-crown-by-emaar',
    developer: 'Emaar Properties',
    developerSlug: 'emaar-properties',
    community: 'Downtown Dubai',
    communitySlug: 'downtown-dubai',
    type: 'Apartment',
    status: 'Ready',
    price: 2450000,
    priceStartingFrom: 'AED 2.45M',
    bedrooms: '1, 2 & 3 BR',
    location: 'Downtown Dubai, Boulevard Walk',
    handoverDate: 'Ready for Occupancy',
    reraNumber: 'RERA Project #2345',
    isFeatured: true
  },
  {
    id: 'prop-4',
    title: 'Palm Beach Towers 3 by Nakheel',
    slug: 'palm-beach-towers-3-by-nakheel',
    developer: 'Nakheel',
    developerSlug: 'nakheel',
    community: 'Palm Jumeirah',
    communitySlug: 'palm-jumeirah',
    type: 'Penthouse',
    status: 'Off-Plan',
    price: 4950000,
    priceStartingFrom: 'AED 4.95M',
    bedrooms: '1, 2, 3 & 4 BR Penthouses',
    location: 'Palm Jumeirah Gateway, Dubai',
    handoverDate: 'Q1 2027',
    reraNumber: 'RERA Project #2719',
    isFeatured: true
  },
  {
    id: 'prop-5',
    title: 'DAMAC Bay 2 by Cavalli',
    slug: 'damac-bay-2-by-cavalli',
    developer: 'DAMAC Properties',
    developerSlug: 'damac-properties',
    community: 'Dubai Marina & Harbour',
    communitySlug: 'dubai-marina',
    type: 'Apartment',
    status: 'Off-Plan',
    price: 3200000,
    priceStartingFrom: 'AED 3.2M',
    bedrooms: '1, 2, 3 BR & Duplexes',
    location: 'Dubai Harbour Waterfront',
    handoverDate: 'Q1 2028',
    reraNumber: 'RERA Project #3011',
    isFeatured: true
  },
  {
    id: 'prop-6',
    title: 'Dubai Hills Vista by Emaar',
    slug: 'dubai-hills-vista-by-emaar',
    developer: 'Emaar Properties',
    developerSlug: 'emaar-properties',
    community: 'Dubai Hills Estate',
    communitySlug: 'dubai-hills-estate',
    type: 'Villa',
    status: 'Ready',
    price: 28500000,
    priceStartingFrom: 'AED 28.5M',
    bedrooms: '6 BR Standalone Mansions',
    location: 'Dubai Hills Estate Fairway',
    handoverDate: 'Ready to Move In',
    reraNumber: 'RERA Project #2190',
    isFeatured: true
  },
  {
    id: 'prop-7',
    title: 'Ellington Beach House',
    slug: 'ellington-beach-house',
    developer: 'Ellington Properties',
    developerSlug: 'ellington-properties',
    community: 'Palm Jumeirah',
    communitySlug: 'palm-jumeirah',
    type: 'Apartment',
    status: 'Off-Plan',
    price: 6800000,
    priceStartingFrom: 'AED 6.8M',
    bedrooms: '1, 2, 3 BR & Penthouses',
    location: 'East Crescent, Palm Jumeirah',
    handoverDate: 'Q3 2026',
    reraNumber: 'RERA Project #2844',
    isFeatured: false
  },
  {
    id: 'prop-8',
    title: 'Azizi Riviera Crystal Lagoons',
    slug: 'azizi-riviera-crystal-lagoons',
    developer: 'Azizi Developments',
    developerSlug: 'azizi-developments',
    community: 'MBR City & Sobha Hartland',
    communitySlug: 'mbr-city',
    type: 'Studio',
    status: 'Off-Plan',
    price: 890000,
    priceStartingFrom: 'AED 890K',
    bedrooms: 'Studio, 1 & 2 BR',
    location: 'Meydan One, MBR City',
    handoverDate: 'Q2 2026',
    reraNumber: 'RERA Project #2512',
    isFeatured: false
  }
];

type GroupingView = 'developer' | 'community' | 'type' | 'status';

export const FooterProjectsAccordion: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(fallbackProperties as Property[]);
  const [activeView, setActiveView] = useState<GroupingView>('developer');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const { formatPrice } = useCurrency();

  useEffect(() => {
    let isMounted = true;
    api
      .get('/properties')
      .then((res) => {
        if (isMounted && Array.isArray(res.data) && res.data.length > 0) {
          setProperties(res.data);
        }
      })
      .catch(() => {
        // use fallback gracefully
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter properties based on search query
  const filteredProperties = useMemo(() => {
    if (!searchQuery.trim()) return properties;
    const query = searchQuery.toLowerCase().trim();
    return properties.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.developer.toLowerCase().includes(query) ||
        p.community.toLowerCase().includes(query) ||
        p.type.toLowerCase().includes(query) ||
        p.status.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query)
    );
  }, [properties, searchQuery]);

  // Group properties according to current view
  const groupedData = useMemo(() => {
    const groups: {
      id: string;
      title: string;
      subtitle: string;
      badge: string;
      items: Property[];
      categoryLink?: string;
    }[] = [];

    if (activeView === 'developer') {
      const devMap = new Map<string, Property[]>();
      filteredProperties.forEach((prop) => {
        const key = prop.developer || 'Master Developers';
        if (!devMap.has(key)) devMap.set(key, []);
        devMap.get(key)!.push(prop);
      });

      devMap.forEach((items, devName) => {
        const devSlug = items[0]?.developerSlug || devName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        groups.push({
          id: `dev-${devSlug}`,
          title: devName,
          subtitle: `Authorized Channel Partner • Luxury Portfolios`,
          badge: `${items.length} ${items.length === 1 ? 'Project' : 'Projects'}`,
          items,
          categoryLink: `/developer/${devSlug}`
        });
      });
    } else if (activeView === 'community') {
      const commMap = new Map<string, Property[]>();
      filteredProperties.forEach((prop) => {
        const key = prop.community || 'Prime Dubai Locations';
        if (!commMap.has(key)) commMap.set(key, []);
        commMap.get(key)!.push(prop);
      });

      commMap.forEach((items, commName) => {
        const commSlug = items[0]?.communitySlug || commName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        groups.push({
          id: `comm-${commSlug}`,
          title: commName,
          subtitle: `Prime Freehold Investment District`,
          badge: `${items.length} ${items.length === 1 ? 'Development' : 'Developments'}`,
          items,
          categoryLink: `/community/${commSlug}`
        });
      });
    } else if (activeView === 'type') {
      const typeMap = new Map<string, Property[]>();
      filteredProperties.forEach((prop) => {
        const key = prop.type || 'Residences';
        if (!typeMap.has(key)) typeMap.set(key, []);
        typeMap.get(key)!.push(prop);
      });

      typeMap.forEach((items, typeName) => {
        let label = `${typeName} Residences`;
        if (typeName === 'Penthouse') label = 'Sky Penthouses & Mansions';
        if (typeName === 'Villa') label = 'Private Golf & Waterfront Villas';
        if (typeName === 'Apartment') label = 'Luxury Waterfront & Urban Apartments';
        if (typeName === 'Studio') label = 'High-Yield Investment Studios';

        groups.push({
          id: `type-${typeName.toLowerCase()}`,
          title: label,
          subtitle: `Curated High-Appreciation Real Estate`,
          badge: `${items.length} Listed`,
          items,
          categoryLink: `/properties?type=${encodeURIComponent(typeName)}`
        });
      });
    } else if (activeView === 'status') {
      const statusMap = new Map<string, Property[]>();
      filteredProperties.forEach((prop) => {
        const key = prop.status || 'Off-Plan';
        if (!statusMap.has(key)) statusMap.set(key, []);
        statusMap.get(key)!.push(prop);
      });

      statusMap.forEach((items, statusName) => {
        const isReady = statusName === 'Ready';
        groups.push({
          id: `status-${statusName.toLowerCase()}`,
          title: isReady ? 'Ready To Move In & Handover Complete' : 'Off-Plan Launches & Payment Plans',
          subtitle: isReady ? 'Immediate Rental Yield & Title Deed Ready' : 'Flexible Construction-Linked Milestones',
          badge: `${items.length} ${items.length === 1 ? 'Project' : 'Projects'}`,
          items,
          categoryLink: `/properties?status=${encodeURIComponent(statusName)}`
        });
      });
    }

    // Sort alphabetically by group title
    return groups.sort((a, b) => a.title.localeCompare(b.title));
  }, [filteredProperties, activeView]);

  // Expand all by default on first load if not set, or initialize with first item open
  useEffect(() => {
    if (groupedData.length > 0) {
      const initialOpenState: Record<string, boolean> = {};
      groupedData.forEach((group, index) => {
        // Open the first 2 groups by default, others collapsible
        initialOpenState[group.id] = index < 2;
      });
      setOpenItems(initialOpenState);
    }
  }, [activeView]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleExpandAll = () => {
    const allOpen: Record<string, boolean> = {};
    groupedData.forEach((group) => {
      allOpen[group.id] = true;
    });
    setOpenItems(allOpen);
  };

  const handleCollapseAll = () => {
    setOpenItems({});
  };

  return (
    <section
      id="seo-dubai-projects-directory"
      aria-label="Dubai Luxury Off-Plan & Ready Real Estate Projects Directory"
      className="border-t border-[#E8E4DC] bg-[#FAF9F5] py-14"
      itemScope
      itemType="https://schema.org/SiteNavigationElement"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#8C6D3F]/10 text-[#8C6D3F] text-[11px] font-bold tracking-wider uppercase">
                <FolderTree className="w-3 h-3" /> SEO Project Directory
              </span>
              <span className="text-[11px] text-[#71717A] font-medium">
                {properties.length} Verified Dubai Developments
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
              Dubai Real Estate & Luxury Off-Plan Project Index
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] mt-1 max-w-2xl font-light">
              Explore complete master project portfolios, brochure specifications, payment plans, and handover schedules indexed across top developers and prime freehold communities.
            </p>
          </div>

          {/* Quick Actions: Expand/Collapse All */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExpandAll}
              className="text-xs font-semibold text-[#8C6D3F] hover:text-[#B89047] transition underline underline-offset-4 cursor-pointer"
            >
              Expand All
            </button>
            <span className="text-[#D4D0C8]">•</span>
            <button
              type="button"
              onClick={handleCollapseAll}
              className="text-xs font-semibold text-[#71717A] hover:text-[#18181B] transition underline underline-offset-4 cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Directory Controls: Categorization Tabs & Quick Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 bg-white p-2.5 sm:p-3 rounded-2xl border border-[#E8E4DC] shadow-xs">
          {/* View Toggles */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveView('developer')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'developer'
                  ? 'bg-[#18181B] text-[#FAF9F5] shadow-xs'
                  : 'bg-[#FAF9F5] text-[#52525B] hover:text-[#18181B] border border-[#E8E4DC]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>By Master Developer</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('community')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'community'
                  ? 'bg-[#18181B] text-[#FAF9F5] shadow-xs'
                  : 'bg-[#FAF9F5] text-[#52525B] hover:text-[#18181B] border border-[#E8E4DC]'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>By Prime Community</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('type')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'type'
                  ? 'bg-[#18181B] text-[#FAF9F5] shadow-xs'
                  : 'bg-[#FAF9F5] text-[#52525B] hover:text-[#18181B] border border-[#E8E4DC]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>By Property Type</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('status')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'status'
                  ? 'bg-[#18181B] text-[#FAF9F5] shadow-xs'
                  : 'bg-[#FAF9F5] text-[#52525B] hover:text-[#18181B] border border-[#E8E4DC]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>By Handover Status</span>
            </button>
          </div>

          {/* Quick Filter Search */}
          <div className="relative min-w-[240px] sm:min-w-[280px]">
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C6D3F]" />
            <input
              type="text"
              placeholder="Search projects, developers, areas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] text-xs text-[#18181B] placeholder-[#A1A1AA] focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#71717A] hover:text-[#18181B] px-1"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Accordion List Container */}
        {groupedData.length === 0 ? (
          <div className="bg-white border border-[#E8E4DC] rounded-2xl p-8 text-center text-xs text-[#71717A]">
            No luxury developments matching "{searchQuery}". Try searching for Emaar, Sobha, Binghatti, Palm Jumeirah, or Downtown.
          </div>
        ) : (
          <div className="space-y-4">
            {groupedData.map((group) => {
              const isOpen = Boolean(openItems[group.id]);

              return (
                <div
                  key={group.id}
                  className="bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden transition-all duration-300 shadow-2xs hover:border-[#C5A880]/60"
                >
                  {/* Accordion Trigger Header */}
                  <button
                    type="button"
                    onClick={() => toggleItem(group.id)}
                    aria-expanded={isOpen}
                    aria-controls={`accordion-content-${group.id}`}
                    id={`accordion-heading-${group.id}`}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F5] transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-center text-[#8C6D3F] shrink-0 font-bold text-xs">
                        {activeView === 'developer' && <Building2 className="w-4 h-4" />}
                        {activeView === 'community' && <MapPin className="w-4 h-4" />}
                        {activeView === 'type' && <Layers className="w-4 h-4" />}
                        {activeView === 'status' && <Calendar className="w-4 h-4" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
                            {group.title}
                          </h3>
                          <span className="px-2 py-0.5 rounded-md bg-[#FAF9F5] border border-[#E8E4DC] text-[10px] font-bold text-[#8C6D3F]">
                            {group.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#71717A] mt-0.5 font-light">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {group.categoryLink && (
                        <Link
                          to={group.categoryLink}
                          onClick={(e) => e.stopPropagation()}
                          className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#8C6D3F] hover:text-[#B89047] transition hover:underline"
                        >
                          <span>Explore Overview</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      )}
                      <div className="w-7 h-7 rounded-full bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-center text-[#18181B]">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#8C6D3F]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#71717A]" />
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Accordion Expandable Content (Rendered in DOM for SEO Indexing) */}
                  <div
                    id={`accordion-content-${group.id}`}
                    role="region"
                    aria-labelledby={`accordion-heading-${group.id}`}
                    className={`border-t border-[#E8E4DC] px-5 py-4 transition-all duration-300 ${
                      isOpen ? 'block bg-[#FAF9F5]/40' : 'hidden'
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                      {group.items.map((prop) => {
                        const priceDisplay = prop.price
                          ? formatPrice(prop.price)
                          : prop.priceStartingFrom || 'Price on Application';

                        return (
                          <div
                            key={prop.id}
                            className="group p-3.5 rounded-xl bg-white border border-[#E8E4DC] hover:border-[#C5A880] transition-all duration-200 hover:shadow-sm flex flex-col justify-between"
                            itemScope
                            itemType="https://schema.org/RealEstateListing"
                          >
                            <div>
                              {/* Top Meta Tags */}
                              <div className="flex items-center justify-between gap-2 mb-2 text-[10px]">
                                <span className="font-semibold text-[#8C6D3F] uppercase tracking-wide truncate">
                                  {prop.developer}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                                    prop.status === 'Ready'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                      : 'bg-[#FAF9F5] text-[#18181B] border border-[#E8E4DC]'
                                  }`}
                                >
                                  {prop.status}
                                </span>
                              </div>

                              {/* Project Title with SEO Crawlable Link */}
                              <Link
                                to={`/property/${prop.slug}`}
                                title={`${prop.title} - ${prop.community} by ${prop.developer}`}
                                itemProp="url"
                                className="block"
                              >
                                <h4
                                  itemProp="name"
                                  className="text-xs font-bold text-[#18181B] group-hover:text-[#8C6D3F] transition font-['Italiana',serif] line-clamp-1"
                                >
                                  {prop.title}
                                </h4>
                              </Link>

                              {/* Location */}
                              <div className="flex items-center gap-1 text-[11px] text-[#71717A] mt-1 mb-2.5 truncate">
                                <MapPin className="w-3 h-3 text-[#8C6D3F] shrink-0" />
                                <span className="truncate">{prop.community || prop.location}</span>
                              </div>

                              {/* Specs Bar */}
                              <div className="flex items-center gap-2 text-[10px] text-[#52525B] bg-[#FAF9F5] p-1.5 rounded-lg border border-[#E8E4DC]/60 mb-3">
                                <div className="flex items-center gap-1 truncate">
                                  <Bed className="w-3 h-3 text-[#8C6D3F] shrink-0" />
                                  <span className="truncate">{prop.bedrooms}</span>
                                </div>
                                <span className="text-[#D4D0C8]">•</span>
                                <div className="flex items-center gap-1 truncate">
                                  <Calendar className="w-3 h-3 text-[#8C6D3F] shrink-0" />
                                  <span className="truncate">{prop.handoverDate?.slice(0, 10)}</span>
                                </div>
                              </div>
                            </div>

                            {/* Price and CTA */}
                            <div className="flex items-center justify-between pt-2 border-t border-[#E8E4DC] text-xs">
                              <div>
                                <span className="text-[9px] uppercase tracking-wider text-[#71717A] block font-medium">
                                  Starting From
                                </span>
                                <span
                                  itemProp="price"
                                  className="text-xs font-bold text-[#18181B] font-['Italiana',serif]"
                                >
                                  {priceDisplay}
                                </span>
                              </div>

                              <Link
                                to={`/property/${prop.slug}`}
                                className="inline-flex items-center gap-1 py-1 px-2.5 rounded-lg bg-[#18181B] text-white hover:bg-[#8C6D3F] text-[10px] font-bold transition shadow-2xs"
                              >
                                <span>Details</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Developer/Community Direct Link footer row */}
                    {group.categoryLink && (
                      <div className="mt-4 pt-3 border-t border-[#E8E4DC] flex flex-wrap items-center justify-between text-xs text-[#71717A]">
                        <span className="text-[11px]">
                          Official RERA Registered Projects with Escrow Account Protections
                        </span>
                        <Link
                          to={group.categoryLink}
                          className="font-bold text-[#8C6D3F] hover:text-[#B89047] inline-flex items-center gap-1"
                        >
                          <span>View All {group.title} Portfolios & Master Plans</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Global SEO Indexing Footer Bar */}
        <div className="mt-10 pt-6 border-t border-[#E8E4DC] flex flex-wrap items-center justify-between gap-4 text-xs text-[#71717A]">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <span className="font-semibold text-[#18181B]">Quick Search Tags:</span>
            <Link to="/properties?status=Off-Plan" className="hover:text-[#8C6D3F] transition underline">
              Dubai Off-Plan 2026-2028
            </Link>
            <span>•</span>
            <Link to="/properties?type=Penthouse" className="hover:text-[#8C6D3F] transition underline">
              Waterfront Penthouses
            </Link>
            <span>•</span>
            <Link to="/properties?type=Villa" className="hover:text-[#8C6D3F] transition underline">
              Golf Mansions
            </Link>
            <span>•</span>
            <Link to="/blog/dubai-golden-visa-real-estate-guide" className="hover:text-[#8C6D3F] transition underline">
              10-Year Golden Visa Projects (AED 2M+)
            </Link>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8C6D3F]">
            <ShieldCheck className="w-4 h-4 text-[#8C6D3F]" />
            <span>Dubai Land Department (DLD) & RERA Compliant</span>
          </div>
        </div>
      </div>
    </section>
  );
};
