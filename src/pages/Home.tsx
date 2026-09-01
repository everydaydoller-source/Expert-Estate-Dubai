import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { Property, Community, Developer, BlogPost } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { CommunityCard } from '../components/CommunityCard';
import { DeveloperCard } from '../components/DeveloperCard';
import { LeadForm } from '../components/LeadForm';
import { RoiCalculator } from '../components/RoiCalculator';
import { LuxuryProjectsMap } from '../components/LuxuryProjectsMap';
import { HeroVideoBackground } from '../components/HeroVideoBackground';
import {
  Sparkles,
  Award,
  Building,
  ChevronRight,
  ArrowRight,
  Search,
  Plus,
  Minus,
  Star,
  Flame,
  ShieldCheck,
  Percent,
  SlidersHorizontal,
  MapPin,
  Home as HomeIcon,
  Coins
} from 'lucide-react';

interface HomeProps {
  onOpenEnquire: (prop?: Property) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenEnquire }) => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [activeTab, setActiveTab] = useState<'All' | 'Off-Plan' | 'Ready' | 'Penthouse' | 'Villa'>('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Hero Quick Filter states
  const [heroCommunity, setHeroCommunity] = useState<string>('');
  const [heroType, setHeroType] = useState<string>('');
  const [heroBudget, setHeroBudget] = useState<string>('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroCommunity) params.set('community', heroCommunity);
    if (heroType) params.set('type', heroType);
    if (heroBudget) params.set('budget', heroBudget);
    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propsRes, commsRes, devsRes, blogRes] = await Promise.all([
          api.get('/properties'),
          api.get('/communities'),
          api.get('/developers'),
          api.get('/blog')
        ]);
        setProperties(propsRes.data || []);
        setCommunities(commsRes.data || []);
        setDevelopers(devsRes.data || []);
        setBlogPosts(blogRes.data || []);
      } catch (err) {
        console.error('Error fetching homepage data:', err);
      }
    };
    fetchData();
  }, []);

  const filteredProperties = properties.filter((p) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Off-Plan') return p.status === 'Off-Plan';
    if (activeTab === 'Ready') return p.status === 'Ready';
    if (activeTab === 'Penthouse') return p.type === 'Penthouse';
    if (activeTab === 'Villa') return p.type === 'Villa';
    return true;
  });

  const faqs = [
    {
      q: 'Can foreigners and non-residents buy freehold property in Dubai?',
      a: 'Yes, absolutely. Under Dubai Law No. 7 of 2006, foreign nationals of any nationality can purchase 100% freehold property in designated prime areas including Downtown Dubai, Palm Jumeirah, Dubai Marina, Business Bay, Dubai Hills, and MBR City without requiring a local sponsor or partner.'
    },
    {
      q: 'Is there any property tax, capital gains tax, or stamp duty in Dubai?',
      a: 'No. Dubai charges 0% personal income tax, 0% capital gains tax, and 0% annual property tax. The only one-time government transaction fee is the 4% Dubai Land Department (DLD) transfer fee at registration.'
    },
    {
      q: 'How does the 10-Year UAE Golden Visa through real estate work?',
      a: 'Investors purchasing property valued at AED 2,000,000 (approx. $545,000 USD) or above qualify for the renewable 10-Year UAE Golden Visa. This applies to both ready and off-plan properties (under construction) and enables 100% family sponsorship.'
    },
    {
      q: 'How are investor funds protected when buying off-plan properties?',
      a: 'Dubai Real Estate Regulatory Agency (RERA) mandates that 100% of buyer payments for off-plan projects must be deposited into a government-supervised project Escrow account. Developers can only withdraw funds upon verified construction milestones certified by independent engineering auditors.'
    },
    {
      q: 'What are typical payment plans for off-plan luxury projects?',
      a: 'Dubai master developers offer attractive payment structures such as 60/40 (60% during construction in quarterly installments, 40% on handover) or even 2-to-5 year post-handover payment plans where you can rent out the unit while paying off the balance.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B]">
      {/* 1. HERO SECTION - ULTRA LUXURY CINEMATIC & AESTHETIC */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between pt-32 pb-16 overflow-hidden">
        {/* Cinematic Web MP4 Video Background with Crystal-Clear 4K View */}
        <HeroVideoBackground
          videoSrc="/videos/dubai-skyline.mp4"
          posterUrl="/videos/dubai-poster.jpg"
          maxDurationSeconds={210}
        />

        {/* Center Aesthetic Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto text-center space-y-7">
          {/* Subtle Prestige Partner Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18181B]/60 border border-[#C5A880]/30 text-[#E8DCC4] text-[11px] font-medium tracking-[0.2em] uppercase backdrop-blur-md shadow-2xl">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] animate-ping" />
            <span>Dubai’s Premier Off-Plan & Luxury Portfolio</span>
            <span className="text-[#C5A880]/60 hidden sm:inline">•</span>
            <span className="text-[#C5A880] font-semibold hidden sm:inline">Emaar | Sobha | DAMAC | Omniyat</span>
          </div>

          {/* Majestic Hero Headline */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-[1.12] font-['Italiana',serif]">
              Curated Off-Plan Residences &{' '}
              <span className="text-[#E8DCC4] italic font-['Bodoni_Moda',serif]">
                Iconic Dubai Estates
              </span>
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
              Direct developer allocations, waterfront penthouses, and high-yield investment residences with 0% tax and guaranteed 10-Year UAE Golden Visa advisory.
            </p>
          </div>

          {/* Floating Glassmorphism Property Discovery Bar */}
          <div className="max-w-4xl mx-auto pt-2">
            <form
              onSubmit={handleHeroSearch}
              className="p-2 sm:p-2.5 rounded-2xl sm:rounded-full bg-[#18181B]/75 border border-[#C5A880]/30 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row items-center gap-2"
            >
              {/* Community / Location Select */}
              <div className="w-full sm:flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl sm:rounded-full bg-white/5 border border-white/10 text-left">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-[9px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Prime Location
                  </label>
                  <select
                    value={heroCommunity}
                    onChange={(e) => setHeroCommunity(e.target.value)}
                    className="w-full bg-transparent text-xs text-white outline-none cursor-pointer font-medium appearance-none"
                  >
                    <option value="" className="bg-[#18181B] text-white">All Communities</option>
                    {communities.map((c) => (
                      <option key={c.id} value={c.name} className="bg-[#18181B] text-white">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Property Type Select */}
              <div className="w-full sm:flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl sm:rounded-full bg-white/5 border border-white/10 text-left">
                <HomeIcon className="w-4 h-4 text-[#C5A880] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-[9px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Property Type
                  </label>
                  <select
                    value={heroType}
                    onChange={(e) => setHeroType(e.target.value)}
                    className="w-full bg-transparent text-xs text-white outline-none cursor-pointer font-medium appearance-none"
                  >
                    <option value="" className="bg-[#18181B] text-white">All Types</option>
                    <option value="Apartment" className="bg-[#18181B] text-white">Luxury Apartment</option>
                    <option value="Penthouse" className="bg-[#18181B] text-white">Sky Penthouse</option>
                    <option value="Villa" className="bg-[#18181B] text-white">Waterfront Villa</option>
                    <option value="Townhouse" className="bg-[#18181B] text-white">Prime Townhouse</option>
                  </select>
                </div>
              </div>

              {/* Budget Range */}
              <div className="w-full sm:flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl sm:rounded-full bg-white/5 border border-white/10 text-left">
                <Coins className="w-4 h-4 text-[#C5A880] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-[9px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Investment Budget
                  </label>
                  <select
                    value={heroBudget}
                    onChange={(e) => setHeroBudget(e.target.value)}
                    className="w-full bg-transparent text-xs text-white outline-none cursor-pointer font-medium appearance-none"
                  >
                    <option value="" className="bg-[#18181B] text-white">Any Price Range</option>
                    <option value="under-2m" className="bg-[#18181B] text-white">Under AED 2,000,000</option>
                    <option value="2m-5m" className="bg-[#18181B] text-white">AED 2M – 5M</option>
                    <option value="5m-15m" className="bg-[#18181B] text-white">AED 5M – 15M</option>
                    <option value="15m-plus" className="bg-[#18181B] text-white">AED 15M+ Ultra Luxury</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full sm:w-auto flex items-center gap-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto py-3 px-6 rounded-xl sm:rounded-full gold-gradient-btn text-[#18181B] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition hover:opacity-95 cursor-pointer shadow-lg shrink-0"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Search</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenEnquire()}
                  className="hidden md:flex py-3 px-5 rounded-xl sm:rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-[#C5A880] font-medium text-xs uppercase tracking-wider transition items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>VIP Access</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Horizontal Prestige Ribbon */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 w-full pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-3 px-6 rounded-2xl bg-[#18181B]/60 border border-white/10 backdrop-blur-md shadow-lg text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-2 px-3">
              <span className="block text-[#E8DCC4] font-bold text-base sm:text-lg font-['Italiana',serif]">
                0% Property Tax
              </span>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Income & Capital Gains</span>
            </div>
            <div className="py-2 px-3">
              <span className="block text-[#E8DCC4] font-bold text-base sm:text-lg font-['Italiana',serif]">
                8% – 12% Net
              </span>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Annual Rental Yields</span>
            </div>
            <div className="py-2 px-3">
              <span className="block text-[#E8DCC4] font-bold text-base sm:text-lg font-['Italiana',serif]">
                10-Year Golden Visa
              </span>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Direct UAE Residency</span>
            </div>
            <div className="py-2 px-3">
              <span className="block text-[#E8DCC4] font-bold text-base sm:text-lg font-['Italiana',serif]">
                100% Escrow
              </span>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider">RERA Government Backed</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR COMMUNITIES SECTION */}
      <section className="py-20 bg-[#FAF9F5] border-t border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] uppercase tracking-widest mb-1">
                <Building className="w-4 h-4" />
                <span>Prime Investment Locations</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
                Popular Dubai Communities
              </h2>
              <p className="text-xs sm:text-sm text-[#52525B] mt-1 max-w-xl font-light">
                Explore Dubai’s premier waterfront, golf, and downtown master developments with proven historical capital appreciation.
              </p>
            </div>

            <Link
              to="/communities"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8C6D3F] hover:text-[#B89047] transition"
            >
              <span>View All 8 Communities</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {communities.slice(0, 8).map((community) => (
              <CommunityCard key={community.id} community={community} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED & LUXURY PROPERTIES SECTION */}
      <section className="py-20 bg-white border-t border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] uppercase tracking-widest mb-1">
                <Flame className="w-4 h-4 text-[#8C6D3F]" />
                <span>Handpicked Luxury Portfolio</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
                Featured & Off-Plan Developments
              </h2>
              <p className="text-xs sm:text-sm text-[#52525B] mt-1 font-light">
                Exclusive developer inventory with attractive milestone payment plans.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {(['All', 'Off-Plan', 'Ready', 'Penthouse', 'Villa'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'gold-gradient-btn text-[#18181B] shadow-xs'
                      : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC] hover:border-[#C5A880]'
                  }`}
                >
                  {tab === 'All' ? 'All Projects' : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onEnquire={(p) => onOpenEnquire(p)}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 py-3.5 px-8 rounded-xl bg-white hover:bg-[#FAF9F5] text-[#8C6D3F] border border-[#C5A880] hover:border-[#8C6D3F] font-bold text-xs uppercase tracking-wider transition shadow-sm"
            >
              <span>Explore All {properties.length} Properties with Filters</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LUXURY PROJECTS INTERACTIVE MAP SECTION */}
      <section className="py-20 bg-[#FAF9F5] border-t border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LuxuryProjectsMap
            properties={properties}
            onOpenEnquire={(title) => {
              const matched = properties.find((p) => p.title === title);
              onOpenEnquire(matched || undefined);
            }}
          />
        </div>
      </section>

      {/* 5. WHY INVEST IN DUBAI & ROI CALCULATOR */}
      <section className="py-20 bg-white border-t border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest block mb-2">
              The Global Capital of Real Estate Growth
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
              Why Smart Investors Choose Dubai
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] mt-2 font-light">
              Combining world-class safety, zero personal taxes, robust legal protections, and superior yields.
            </p>
          </div>

          {/* 4 Feature Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#C5A880] transition space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-white text-[#8C6D3F] flex items-center justify-center font-bold border border-[#E8E4DC]">
                0%
              </div>
              <h3 className="text-base font-bold text-[#18181B] font-['Italiana',serif]">
                Zero Property Taxes
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-light">
                Keep 100% of your rental returns and capital profits. Zero income tax, capital gains tax, or wealth tax.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#C5A880] transition space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-white text-[#8C6D3F] flex items-center justify-center font-bold border border-[#E8E4DC]">
                10Y
              </div>
              <h3 className="text-base font-bold text-[#18181B] font-['Italiana',serif]">
                UAE Golden Visa
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-light">
                Invest AED 2M+ to secure 10-year residency for yourself, spouse, children, and parents with 100% business ownership.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#C5A880] transition space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-white text-[#8C6D3F] flex items-center justify-center font-bold border border-[#E8E4DC]">
                10%
              </div>
              <h3 className="text-base font-bold text-[#18181B] font-['Italiana',serif]">
                High Rental Yields
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-light">
                Average rental yields of 7.5% to 10.2% net, far exceeding London (3.2%), New York (3.8%), or Singapore (2.9%).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#C5A880] transition space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-white text-[#8C6D3F] flex items-center justify-center font-bold border border-[#E8E4DC]">
                🔒
              </div>
              <h3 className="text-base font-bold text-[#18181B] font-['Italiana',serif]">
                RERA Escrow Security
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed font-light">
                Government-mandated escrow bank accounts ensure your investment is released only as construction milestones are completed.
              </p>
            </div>
          </div>

          {/* Interactive Calculator Embed */}
          <RoiCalculator
            onOpenEnquire={(topic) => {
              onOpenEnquire({
                id: 'custom-roi',
                title: topic || 'ROI & Financial Advisory Inquiry',
                slug: 'roi-calculator-inquiry',
                tagline: 'Custom Investment Model Request',
                developer: 'PropZilla Advisory',
                developerSlug: 'propzilla',
                community: 'Dubai Master Developments',
                communitySlug: 'dubai-all',
                type: 'Apartment',
                status: 'Off-Plan',
                price: 2500000,
                priceStartingFrom: 'AED 2.5M',
                bedrooms: 'Custom Portfolio',
                area: 'N/A',
                location: 'Dubai, UAE',
                handoverDate: 'Flexible',
                reraNumber: 'RERA Advisory',
                isFeatured: true,
                heroImage: '',
                images: [],
                description: 'Client requested comprehensive financial model and yield analysis.',
                amenities: [],
                paymentPlan: [],
                createdAt: new Date().toISOString()
              });
            }}
          />
        </div>
      </section>

      {/* 6. PARTNER MASTER DEVELOPERS SECTION */}
      <section className="py-20 bg-[#FAF9F5] border-t border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#8C6D3F] uppercase tracking-widest mb-1">
                <Award className="w-4 h-4" />
                <span>Authorized Agency</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
                Partner Master Developers
              </h2>
              <p className="text-xs sm:text-sm text-[#52525B] mt-1 font-light">
                Direct access to off-market inventory and pre-launch allocations from Dubai's top builders.
              </p>
            </div>

            <Link
              to="/developers"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8C6D3F] hover:text-[#B89047] transition"
            >
              <span>View All Developers</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {developers.map((dev) => (
              <DeveloperCard key={dev.id} developer={dev} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRUST & CREDIBILITY SECTION */}
      <section className="py-16 bg-[#FAF9F5] border-t border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E8E4DC] rounded-3xl p-8 sm:p-12 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
                  Why Choose Luxury Dubai Estate
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
                  Official RERA Certified Brokerage with Institutional Advisory Standards
                </h3>
                <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed font-light">
                  We act as direct fiduciary advisors to international buyers and institutions. Our multilingual team handles everything from developer unit selection, legal Oqood registration, Golden Visa paperwork, to property handover and tenant management.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  <div className="space-y-1">
                    <span className="text-xl font-bold text-[#8C6D3F] font-['Italiana',serif]">
                      $2.4 Billion+
                    </span>
                    <p className="text-[11px] text-[#71717A]">Total Transacted Volume</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xl font-bold text-[#8C6D3F] font-['Italiana',serif]">
                      3,800+
                    </span>
                    <p className="text-[11px] text-[#71717A]">Units Handed Over</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xl font-bold text-[#8C6D3F] font-['Italiana',serif]">
                      65+ Nations
                    </span>
                    <p className="text-[11px] text-[#71717A]">Global Investor Network</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-6 space-y-4">
                <h4 className="text-sm font-bold text-[#18181B] uppercase tracking-wider">
                  Verified Government Credentials
                </h4>
                <div className="space-y-2.5 text-xs text-[#27272A]">
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#E8E4DC]">
                    <span className="text-[#52525B]">RERA Brokerage Registration:</span>
                    <strong className="text-[#8C6D3F] font-semibold">ORN #24890</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#E8E4DC]">
                    <span className="text-[#52525B]">DED Trade License:</span>
                    <strong className="text-[#8C6D3F] font-semibold">#982341 (Dubai Economy)</strong>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#E8E4DC]">
                    <span className="text-[#52525B]">Dubai Land Department:</span>
                    <strong className="text-emerald-700 font-semibold">Certified Partner</strong>
                  </div>
                </div>

                <button
                  onClick={() => onOpenEnquire()}
                  className="w-full py-3.5 rounded-xl gold-gradient-btn text-xs font-bold uppercase tracking-wider cursor-pointer shine-effect"
                >
                  Speak with a RERA Advisor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-20 bg-white border-t border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest block mb-2">
              Client Testimonials
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
              Trusted by High-Net-Worth Investors Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-3">
                <div className="flex text-[#C5A880] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A880]" />
                  ))}
                </div>
                <p className="text-xs text-[#52525B] leading-relaxed italic font-light">
                  "Luxury Dubai Estate secured our family an off-market 3BR waterfront penthouse at Sobha SeaHaven with a 60/40 plan. Their legal team expedited our UAE Golden Visa in just 10 days. Outstanding professionalism."
                </p>
              </div>
              <div className="pt-4 border-t border-[#E8E4DC] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white text-[#8C6D3F] border border-[#E8E4DC] flex items-center justify-center font-bold text-xs">
                  AW
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#18181B]">Alexander Wright</h4>
                  <span className="text-[10px] text-[#71717A]">London, United Kingdom</span>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-3">
                <div className="flex text-[#C5A880] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A880]" />
                  ))}
                </div>
                <p className="text-xs text-[#52525B] leading-relaxed italic font-light">
                  "As a Singapore-based portfolio manager, I look purely at net yield and liquidity. Luxury Dubai Estate helped me acquire multiple units in Business Bay yielding 9.4% net. Their handover and rental team is world class."
                </p>
              </div>
              <div className="pt-4 border-t border-[#E8E4DC] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white text-[#8C6D3F] border border-[#E8E4DC] flex items-center justify-center font-bold text-xs">
                  CL
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#18181B]">Chen Wei-Lin</h4>
                  <span className="text-[10px] text-[#71717A]">Singapore</span>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-3">
                <div className="flex text-[#C5A880] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A880]" />
                  ))}
                </div>
                <p className="text-xs text-[#52525B] leading-relaxed italic font-light">
                  "The transparency around developer escrow accounts and payment milestones gave us total peace of mind. Truly the most reliable brokerage in Dubai."
                </p>
              </div>
              <div className="pt-4 border-t border-[#E8E4DC] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white text-[#8C6D3F] border border-[#E8E4DC] flex items-center justify-center font-bold text-xs">
                  FA
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#18181B]">Dr. Fatima Al-Sabah</h4>
                  <span className="text-[10px] text-[#71717A]">Kuwait City</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION SECTION */}
      <section className="py-20 bg-[#FAF9F5] border-t border-[#E8E4DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest block mb-2">
              Buyer Questions & Guidance
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E8E4DC] hover:border-[#C5A880] rounded-2xl overflow-hidden transition shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#18181B] font-['Italiana',serif]">
                    {faq.q}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-center text-[#8C6D3F] shrink-0">
                    {openFaq === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#52525B] leading-relaxed border-t border-[#E8E4DC] pt-4 font-light">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. MARKET INSIGHTS BLOG PREVIEW */}
      {blogPosts.length > 0 && (
        <section className="py-20 bg-white border-t border-[#E8E4DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest block mb-1">
                  Dubai Market Intelligence
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
                  Latest News & Advisory Reports
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#8C6D3F] hover:text-[#B89047] transition"
              >
                <span>View All Articles</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#C5A880] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#FAF9F5] relative">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-[#18181B]/80 text-[#C5A880] border border-[#C5A880]/30 backdrop-blur-md">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] text-[#71717A]">{post.readTime} • {post.publishedAt}</span>
                      <h3 className="text-sm sm:text-base font-bold text-[#18181B] group-hover:text-[#8C6D3F] transition font-['Italiana',serif] mt-1 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#52525B] line-clamp-2 mt-2 leading-relaxed font-light">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center gap-1 text-xs font-semibold text-[#8C6D3F]">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. FINAL URGENT CTA BANNER */}
      <section className="py-20 bg-[#18181B] text-[#FAF9F5] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,168,128,0.15)_0,transparent_60%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="px-3.5 py-1.5 rounded-full bg-[#FAF9F5]/10 text-[#C5A880] border border-[#C5A880]/30 font-bold text-xs tracking-widest uppercase inline-block">
            VIP Priority Launch Access
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-['Italiana',serif] tracking-tight text-white">
            Secure Prime Units Before Public Sell-Out
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-light">
            Over 85% of prime off-plan inventory in Downtown and Palm Jumeirah sells out within 48 hours of launch. Register today for direct developer allocations.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenEnquire()}
              className="py-4 px-8 rounded-xl gold-gradient-btn text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center gap-2 shine-effect"
            >
              <Sparkles className="w-4 h-4" />
              <span>Register for VIP Allocation</span>
            </button>

            <a
              href="https://wa.me/971508927722?text=Hello%20Luxury%20Dubai%20Estate%2C%20I%20would%20like%20to%20register%20for%20VIP%20Dubai%20off-plan%20allocations."
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 px-8 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 shadow-xl"
            >
              <span>Instant WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

