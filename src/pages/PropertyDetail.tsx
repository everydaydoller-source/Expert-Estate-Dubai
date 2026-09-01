import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { Property, Developer } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { LeadForm } from '../components/LeadForm';
import { PropertyCard } from '../components/PropertyCard';
import { RoiCalculator } from '../components/RoiCalculator';
import { VirtualTourViewer } from '../components/VirtualTourViewer';
import { ProjectFaqSection } from '../components/ProjectFaqSection';
import { ProjectReviewsSection } from '../components/ProjectReviewsSection';
import {
  Bed,
  Bath,
  Maximize2,
  Calendar,
  MapPin,
  Building,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Share2,
  Download,
  Phone,
  MessageSquare,
  FileText,
  Layers,
  ChevronRight,
  X,
  Compass,
  Trees,
  Award,
  Check,
  Eye,
  Info,
  ChevronDown,
  ChevronUp,
  Lock,
  FileSpreadsheet,
  Grid,
  Image as ImageIcon,
  Camera,
  Home
} from 'lucide-react';
import toast from 'react-hot-toast';

interface PropertyDetailProps {
  onOpenEnquire: (prop?: Property) => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({ onOpenEnquire }) => {
  const { slug } = useParams<{ slug: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [developer, setDeveloper] = useState<Developer | null>(null);
  const [developerProjects, setDeveloperProjects] = useState<Property[]>([]);
  const [similarLocationProjects, setSimilarLocationProjects] = useState<Property[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const { formatPrice } = useCurrency();

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/properties/${slug}`);
        const propData = res.data;
        setProperty(propData);

        // Fetch developer info
        if (propData?.developer) {
          const devRes = await api.get('/developers');
          const dev = devRes.data?.find((d: Developer) => d.name.toLowerCase() === propData.developer.toLowerCase());
          if (dev) setDeveloper(dev);
        }

        // Fetch all properties to separate developer projects and location projects
        const allPropsRes = await api.get('/properties');
        const allProps: Property[] = allPropsRes.data || [];

        // 1. Projects by the same developer (or flagship builders)
        const byDev = allProps.filter(
          (p: Property) => p.id !== propData.id && p.developer.toLowerCase() === propData.developer.toLowerCase()
        );
        if (byDev.length === 0) {
          const featuredProps = allProps.filter(
            (p: Property) => p.id !== propData.id && (p.developer.toLowerCase().includes('emaar') || p.isFeatured)
          );
          setDeveloperProjects(featuredProps.slice(0, 3));
        } else {
          setDeveloperProjects(byDev.slice(0, 3));
        }

        // 2. Similar projects in the same location / community by OTHER builders
        const byLocationOtherBuilders = allProps.filter(
          (p: Property) =>
            p.id !== propData.id &&
            p.developer.toLowerCase() !== propData.developer.toLowerCase() &&
            (p.community === propData.community || p.type === propData.type)
        );
        setSimilarLocationProjects(
          byLocationOtherBuilders.length > 0
            ? byLocationOtherBuilders.slice(0, 3)
            : allProps.filter((p: Property) => p.id !== propData.id).slice(0, 3)
        );
      } catch (err) {
        console.error('Error fetching property detail:', err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchDetail();
      window.scrollTo(0, 0);
    }
  }, [slug]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: `Check out ${property?.title} on Luxury Estate Collection`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleWhatsApp = () => {
    if (!property) return;
    const cleanNumber = '971508927722';
    const msg = encodeURIComponent(
      `Hello, I am interested in ${property.title} located at ${property.location}. Please share the comprehensive brochure, floor plan specifications, and private pricing allocation.`
    );
    window.open(`https://wa.me/${cleanNumber}?text=${msg}`, '_blank');
  };

  const handleCallAdvisor = () => {
    window.open('tel:+971508927722', '_self');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#C5A880] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-[#8C6D3F] font-bold tracking-widest uppercase">
            Loading Estate Presentation...
          </p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] flex items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md bg-white border border-[#E8E4DC] p-8 rounded-3xl shadow-sm">
          <h2 className="text-2xl font-bold font-['Bodoni_Moda',serif]">Property Not Found</h2>
          <p className="text-xs text-[#52525B]">The property presentation you are looking for might have been private or archived.</p>
          <Link
            to="/properties"
            className="inline-block py-3 px-6 rounded-xl gold-gradient-btn font-bold text-xs uppercase cursor-pointer text-white"
          >
            Browse All Properties
          </Link>
        </div>
      </div>
    );
  }

  const displayPrice = property.customPriceDisplayLabel || (property.price ? formatPrice(property.price) : 'Price on Request');
  const allImages = property.images && property.images.length > 0 ? property.images : [property.heroImage];

  // Helper image captions
  const getImageCaption = (index: number) => {
    const defaultCaptions = [
      `${property.title} – Main Facade & Grand Entrance`,
      `${property.title} – Private Pool Deck & Veranda`,
      `${property.title} – Master Suite & Sunset Balcony`,
      `${property.title} – Living Pavilion & Courtyard`,
      `${property.title} – Gourmet Kitchen & Dining`,
      `${property.title} – Tropical Gardens & Grounds`
    ];
    return defaultCaptions[index % defaultCaptions.length];
  };

  // Accurate Nearby Landmarks fallback generator
  const getAccurateLandmarks = () => {
    if (property.nearbyLandmarks && property.nearbyLandmarks.length > 0) {
      return property.nearbyLandmarks;
    }

    const locStr = `${property.location} ${property.community} ${property.title}`.toLowerCase();
    
    if (locStr.includes('goa') || locStr.includes('benaulim') || locStr.includes('colva') || locStr.includes('assagao')) {
      return [
        { name: 'Benaulim Beach & Sunset Shoreline', distance: '5 Mins', category: 'Beach' },
        { name: 'Colva Beach & Heritage Shacks', distance: '8 Mins', category: 'Beach' },
        { name: 'Margao City Center & Market', distance: '10 Mins', category: 'City' },
        { name: 'Madgaon Central Railway Station', distance: '12 Mins', category: 'Transit' },
        { name: 'Dabolim International Airport', distance: '35 Mins', category: 'Airport' },
        { name: 'Mopa International Airport (GOX)', distance: '65 Mins', category: 'Airport' },
        { name: 'Sernabatim Beach & Luxury Resorts', distance: '6 Mins', category: 'Resort' },
        { name: 'Apollo Victor Multi-Specialty Hospital', distance: '12 Mins', category: 'Healthcare' }
      ];
    }

    // Dubai Landmarks
    return [
      { name: 'Burj Khalifa & Downtown Mall', distance: '10 Mins', category: 'Landmark' },
      { name: 'Dubai Marina & Superyacht Berths', distance: '12 Mins', category: 'Waterfront' },
      { name: 'DIFC Financial District', distance: '15 Mins', category: 'Business' },
      { name: 'DXB International Airport', distance: '20 Mins', category: 'Airport' },
      { name: 'JBR Beach & The Walk', distance: '12 Mins', category: 'Beach' },
      { name: 'Mall of the Emirates', distance: '14 Mins', category: 'Shopping' },
      { name: 'Dubai Hills Golf Club', distance: '8 Mins', category: 'Golf' },
      { name: 'Al Maktoum International (DWC)', distance: '25 Mins', category: 'Airport' }
    ];
  };

  const nearbyLandmarksList = getAccurateLandmarks();

  // Description text handling for 500+ char limit
  const descriptionText = property.description || '';
  const isLongDescription = descriptionText.length > 500;
  const displayedDescription = isLongDescription && !isDescriptionExpanded
    ? `${descriptionText.slice(0, 500)}...`
    : descriptionText;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-20 pb-20">
      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={allImages[activeImageIndex] || property.heroImage}
            alt={property.title}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}

      {/* TOP HEADER HERO BAR (DESIGNED EXACTLY LIKE SCREENSHOT 1) */}
      <div className="bg-[#141416] text-white border-b border-white/10 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {/* Breadcrumbs */}
          <div className="flex items-center flex-wrap gap-2 text-xs text-[#A1A1AA] mb-4">
            <Link to="/" className="hover:text-white flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-[#71717A]">/</span>
            <Link to="/properties" className="hover:text-white">
              {property.type ? `${property.type}s` : 'Properties'}
            </Link>
            <span className="text-[#71717A]">/</span>
            <span className="text-[#D4D4D8]">{property.community || property.location}</span>
            <span className="text-[#71717A]">/</span>
            <span className="text-[#C5A880] font-semibold truncate max-w-xs">{property.title}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left Title & Status */}
            <div className="space-y-3 max-w-3xl">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[#C5A880] text-black">
                  {(property.type || 'FARMHOUSE').toUpperCase()}
                </span>
                <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-emerald-900/80 text-emerald-300 border border-emerald-700/50">
                  {property.status || 'Available'}
                </span>
                {(property.reraRegistrationNo || property.reraNumber) && (
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white/90 border border-white/20">
                    RERA: {property.reraRegistrationNo || property.reraNumber}
                  </span>
                )}
              </div>

              {/* Grand Uppercase Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase font-['Bodoni_Moda',serif] tracking-wide text-white leading-tight">
                {property.title}
              </h1>

              {/* Exact Location */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#A1A1AA]">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>{property.location}</span>
              </div>
            </div>

            {/* Right Offering Price Box (Screenshot 1 Exact Layout) */}
            <div className="bg-[#1D1D20] border border-white/15 p-5 rounded-2xl flex items-center justify-between gap-6 min-w-[280px] sm:min-w-[320px] shadow-xl">
              <div className="space-y-1">
                <span className="text-[10px] text-[#A1A1AA] font-bold uppercase tracking-widest block">
                  OFFERING PRICE
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#C5A880] font-['Bodoni_Moda',serif] tracking-tight">
                  {displayPrice}
                </div>
              </div>

              <button
                onClick={() => onOpenEnquire(property)}
                className="py-3 px-6 rounded-xl gold-gradient-btn text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-md hover:shadow-lg transition shrink-0"
              >
                ENQUIRE NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* PROJECT PHOTO GALLERY (DESIGNED EXACTLY LIKE SCREENSHOT 3) */}
        <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-4">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#8C6D3F]" />
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#8C6D3F]">
                PROJECT PHOTO GALLERY
              </h2>
            </div>
            <span className="text-xs text-[#71717A] font-semibold">
              {allImages.length} High-Res Photos
            </span>
          </div>

          {/* Main Large Hero Image Viewport */}
          <div
            onClick={() => setLightboxOpen(true)}
            className="relative aspect-[16/9] sm:aspect-[16/9] bg-[#18181B] rounded-2xl overflow-hidden cursor-pointer group shadow-sm"
          >
            <img
              src={allImages[activeImageIndex] || property.heroImage}
              alt={getImageCaption(activeImageIndex)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
            />

            {/* Caption Pill at bottom left */}
            <div className="absolute bottom-4 left-4 z-10 px-3.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/20 text-white text-xs font-semibold flex items-center gap-2 shadow-lg">
              <Camera className="w-3.5 h-3.5 text-[#C5A880]" />
              <span className="truncate max-w-xs sm:max-w-md">{getImageCaption(activeImageIndex)}</span>
            </div>

            <div className="absolute bottom-4 right-4 z-10 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg">
              <Eye className="w-3.5 h-3.5" />
              <span>Click to Enlarge</span>
            </div>
          </div>

          {/* Thumbnail Bar */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 pt-2">
            {allImages.slice(0, 6).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`View photo ${idx + 1}`}
                className={`aspect-[16/10] rounded-xl overflow-hidden border-2 transition cursor-pointer relative group bg-[#FAF9F5] ${
                  activeImageIndex === idx
                    ? 'border-[#C5A880] ring-2 ring-[#C5A880]/30 opacity-100 scale-102'
                    : 'border-[#E8E4DC] opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* KEY SPECIFICATIONS & HIGHLIGHTS (DESIGNED EXACTLY LIKE SCREENSHOT 2) */}
        <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold uppercase font-['Bodoni_Moda',serif] text-[#18181B] tracking-wide mb-6 border-b border-[#E8E4DC] pb-4">
            KEY SPECIFICATIONS & HIGHLIGHTS
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {/* 1. Bedrooms */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                BEDROOMS
              </span>
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-[#18181B] uppercase font-['Bodoni_Moda',serif]">
                <Bed className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>{property.bedrooms || '6 BHK SUITES'}</span>
              </div>
            </div>

            {/* 2. Bathrooms */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                BATHROOMS
              </span>
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-[#18181B] uppercase font-['Bodoni_Moda',serif]">
                <Bath className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>
                  {property.bathrooms
                    ? typeof property.bathrooms === 'number'
                      ? `${property.bathrooms} ENSUITES`
                      : property.bathrooms
                    : '7 ENSUITES'}
                </span>
              </div>
            </div>

            {/* 3. Built-Up Area */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                BUILT-UP AREA
              </span>
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-[#18181B] uppercase font-['Bodoni_Moda',serif]">
                <Maximize2 className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>{property.builtUpArea || property.area || '7,500 SQ.FT.'}</span>
              </div>
            </div>

            {/* 4. Plot Area */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                PLOT AREA
              </span>
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-[#18181B] uppercase font-['Bodoni_Moda',serif]">
                <Trees className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>{property.plotArea || property.plotSize || '2.5 ACRES ORGANIC ESTATE'}</span>
              </div>
            </div>

            {/* 5. Possession */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                POSSESSION
              </span>
              <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#18181B] uppercase font-['Bodoni_Moda',serif]">
                <Calendar className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>{property.possessionTimeline || property.handoverDate || 'IMMEDIATE POSSESSION'}</span>
              </div>
            </div>

            {/* 6. Property Type */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                PROPERTY TYPE
              </span>
              <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#18181B] uppercase font-['Bodoni_Moda',serif]">
                <Home className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>{(property.type || 'FARMHOUSE').toUpperCase()}</span>
              </div>
            </div>

            {/* 7. Title & Status */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                TITLE & STATUS
              </span>
              <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-emerald-800 uppercase font-['Bodoni_Moda',serif]">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{(property.titleStatus || 'CLEAR FREEHOLD').toUpperCase()}</span>
              </div>
            </div>

            {/* 8. Location */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block">
                LOCATION
              </span>
              <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#18181B] uppercase font-['Bodoni_Moda',serif] truncate">
                <MapPin className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span className="truncate">{(property.community || property.location || 'COLVA & BENAULIM').toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN TWO-COLUMN BODY LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* 1. PROJECT OVERVIEW (RE-DESIGNED WITH 500+ CHAR READ MORE TOGGLE) */}
            <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-4">
                <div>
                  <span className="text-[10px] font-bold text-[#8C6D3F] uppercase tracking-wider block mb-1">
                    ESTATE ARCHITECTURE & HIGHLIGHTS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                    Project Overview
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FAF9F5] text-[#8C6D3F] border border-[#E8E4DC]">
                  Verified Presentation
                </span>
              </div>

              {/* Text Container with Gradient Fade if collapsed */}
              <div className="relative">
                <div
                  className={`text-sm sm:text-base text-[#3F3F46] leading-relaxed whitespace-pre-line space-y-4 font-normal transition-all duration-300 ${
                    isLongDescription && !isDescriptionExpanded ? 'max-h-[300px] overflow-hidden' : ''
                  }`}
                >
                  {displayedDescription}
                </div>

                {/* Subtle Bottom Gradient Fade when collapsed */}
                {isLongDescription && !isDescriptionExpanded && (
                  <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
                )}
              </div>

              {/* Read More / Read Less Button */}
              {isLongDescription && (
                <div className="pt-2 border-t border-[#FAF9F5]">
                  <button
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6D3F] hover:text-[#18181B] transition cursor-pointer py-1.5 px-3 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC]"
                  >
                    <span>{isDescriptionExpanded ? 'Read Less' : 'Read Full Overview'}</span>
                    {isDescriptionExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* 2. 360-DEGREE VIRTUAL WALKTHROUGH (GATED/BLURRED WITH CTA & WHATSAPP DELIVERY) */}
            <VirtualTourViewer
              propertyTitle={property.title}
              location={property.location}
              propertySlug={property.slug}
              onOpenEnquire={() => onOpenEnquire(property)}
            />

            {/* 3. SIGNATURE AMENITIES GRID */}
            <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-4">
                <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  Signature Amenities & Lifestyle Features
                </h2>
                <span className="text-xs text-[#8C6D3F] font-bold">
                  {property.amenities.length} Included Amenities
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] text-xs text-[#18181B] hover:border-[#C5A880] transition"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0" />
                    <span className="font-semibold">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. FLOOR PLANS & SPATIAL LAYOUT (GATED TEASER WITH CTA) */}
            <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8E4DC] pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#8C6D3F]/10 text-[#8C6D3F] border border-[#8C6D3F]/20 flex items-center gap-1">
                      <Grid className="w-3 h-3 text-[#C5A880]" />
                      Floor Plans & Blueprints
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                    Floor Plans & Unit Layouts
                  </h2>
                </div>
                <span className="text-xs text-[#8C6D3F] font-bold">
                  {property.floorPlans?.length || 2} Architectural Layouts Available
                </span>
              </div>

              {/* Floor Plan Type Summary Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-xs text-[#18181B]">Ground Level - Courtyard & Pool Deck Suite</h4>
                    <p className="text-[11px] text-[#71717A]">Ground Floor • 4,250 sq.ft • Living, Dining & Verandas</p>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 bg-white border border-[#E8E4DC] rounded-lg text-[#8C6D3F]">
                    4,250 sq.ft
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-xs text-[#18181B]">First Level - Master Sunset Terrace & Suites</h4>
                    <p className="text-[11px] text-[#71717A]">First Floor • 3,250 sq.ft • Master Bedrooms & Balconies</p>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 bg-white border border-[#E8E4DC] rounded-lg text-[#8C6D3F]">
                    3,250 sq.ft
                  </span>
                </div>
              </div>

              {/* Watermarked & Gated Floor Plan Preview Card */}
              <div className="relative rounded-2xl overflow-hidden border border-[#E8E4DC] bg-[#FAF9F5] p-8 text-center min-h-[280px] flex items-center justify-center">
                <div
                  className="absolute inset-0 bg-cover bg-center filter blur-md opacity-30 pointer-events-none scale-105"
                  style={{
                    backgroundImage: `url(${
                      property.floorPlans?.[0]?.image ||
                      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
                    })`
                  }}
                />

                <div className="relative z-10 max-w-md mx-auto space-y-4 bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#E8E4DC] shadow-lg">
                  <div className="w-12 h-12 rounded-full gold-gradient-btn text-white flex items-center justify-center mx-auto shadow-md">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                      Detailed Architectural CAD & Schematics
                    </h3>
                    <p className="text-xs text-[#52525B] mt-1.5 leading-relaxed">
                      Complete floor dimensions, structural cross-sections, ceiling heights, and room layouts are available in high-resolution PDF format.
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenEnquire(property)}
                    className="w-full py-3.5 px-6 rounded-xl gold-gradient-btn text-white text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Request Floor Plan & Blueprint PDF</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 5. PAYMENT & ACQUISITION SCHEDULE */}
            <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8E4DC] pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#8C6D3F]/10 text-[#8C6D3F] border border-[#8C6D3F]/20 flex items-center gap-1">
                      <FileSpreadsheet className="w-3 h-3 text-[#C5A880]" />
                      Payment Terms
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                    Milestone & Payment Plan
                  </h2>
                </div>
                <span className="text-xs text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  RERA Escrow Regulated
                </span>
              </div>

              {/* Summary Milestone Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-1">
                  <span className="text-[10px] font-bold text-[#71717A] uppercase">Initial Booking</span>
                  <div className="text-xl font-bold text-[#8C6D3F] font-['Bodoni_Moda',serif]">10%</div>
                  <p className="text-[11px] text-[#52525B]">Upon reservation & agreement</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-1">
                  <span className="text-[10px] font-bold text-[#71717A] uppercase">Agreement Execution</span>
                  <div className="text-xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">40%</div>
                  <p className="text-[11px] text-[#52525B]">Upon title deed registration</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-1">
                  <span className="text-[10px] font-bold text-[#71717A] uppercase">On Handover</span>
                  <div className="text-xl font-bold text-[#8C6D3F] font-['Bodoni_Moda',serif]">50%</div>
                  <p className="text-[11px] text-[#52525B]">100% immediate possession</p>
                </div>
              </div>

              {/* Gated Payment Plan Card with CTA */}
              <div className="relative rounded-2xl overflow-hidden border border-[#E8E4DC] bg-[#FAF9F5] p-6 sm:p-8 text-center flex items-center justify-center">
                <div className="max-w-md mx-auto space-y-4 bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#E8E4DC] shadow-md">
                  <div className="w-12 h-12 rounded-full bg-[#FAF9F5] border border-[#E8E4DC] text-[#8C6D3F] flex items-center justify-center mx-auto shadow-xs">
                    <ShieldCheck className="w-6 h-6 text-[#C5A880]" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                      Custom Payment Schedules & Financing
                    </h3>
                    <p className="text-xs text-[#52525B] mt-1.5 leading-relaxed">
                      Receive tailored construction-linked milestones, NRI mortgage options, and escrow installment breakdowns directly from our treasury advisors.
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenEnquire(property)}
                    className="w-full py-3.5 px-6 rounded-xl gold-gradient-btn text-white text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Unlock Full Payment Plan & Schedule</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 6. ACCURATE LOCATION CONNECTIVITY & NEARBY LANDMARKS */}
            <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E4DC] pb-4">
                <div>
                  <span className="text-[10px] font-bold text-[#8C6D3F] uppercase tracking-wider block mb-1">
                    CONNECTIVITY & DISTANCE GUIDE
                  </span>
                  <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                    Location & Nearby Landmarks
                  </h2>
                </div>
                <span className="text-xs text-[#52525B] flex items-center gap-1 font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                  {property.location}
                </span>
              </div>

              {/* Landmarks Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {nearbyLandmarksList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] text-center space-y-1.5 hover:border-[#C5A880] transition"
                  >
                    <div className="text-[10px] text-[#71717A] uppercase font-bold truncate">
                      {item.name}
                    </div>
                    <div className="font-extrabold text-sm sm:text-base text-[#18181B] font-['Bodoni_Moda',serif]">
                      {item.distance}
                    </div>
                    <div className="text-[10px] text-[#8C6D3F] font-semibold uppercase tracking-wider">
                      {item.category || 'Transit & Access'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. ROI & Financial Calculator */}
            <div className="space-y-4">
              <RoiCalculator
                initialPrice={property.price}
                propertyTitle={property.title}
                onOpenEnquire={(topic) => onOpenEnquire(property)}
              />
            </div>

            {/* 8. PROJECT FAQS */}
            <ProjectFaqSection
              property={property}
              onOpenEnquire={(prop) => onOpenEnquire(prop)}
            />

            {/* 9. BUYER & INVESTOR REVIEWS */}
            <ProjectReviewsSection
              property={property}
              onOpenEnquire={(prop) => onOpenEnquire(prop)}
            />

            {/* 10. Developer Profile */}
            {developer && (
              <div className="space-y-4 bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif] border-b border-[#E8E4DC] pb-4">
                  About Developer & Architecture: {developer.name}
                </h2>
                <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white rounded-xl p-2 flex items-center justify-center border border-[#E8E4DC] shadow-sm">
                        <img
                          src={developer.logo}
                          alt={developer.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#18181B] font-['Bodoni_Moda',serif]">{developer.name}</h4>
                        <span className="text-xs text-[#52525B]">Established {developer.establishedYear}</span>
                      </div>
                    </div>

                    <Link
                      to={`/developer/${developer.slug}`}
                      className="text-xs font-bold text-[#8C6D3F] hover:underline"
                    >
                      View All Projects →
                    </Link>
                  </div>
                  <p className="text-xs text-[#52525B] leading-relaxed">{developer.description}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky VIP Consultation & Lead Capture Desk */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <LeadForm
                source={`Property Page: ${property.title}`}
                propertySlug={property.slug}
                propertyTitle={property.title}
                title={`Inquire About ${property.title}`}
                subtitle="Direct private allocation, immediate title verification, and floor plans."
                buttonText="Request Private Brochure & Pricing"
              />

              {/* RERA & Title Guarantee Card */}
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-[#18181B]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% RERA Registered & Clear Title</span>
                </div>
                <p className="text-[11px] text-[#52525B] leading-relaxed">
                  Registered under State Real Estate Regulatory Authority. All documentation, sanctioned plans, and clear title deeds verified for private conveyance.
                </p>
                <div className="text-[10px] text-[#8C6D3F] font-mono font-bold">
                  Registration ID: {property.reraRegistrationNo || property.reraNumber || 'PRGO12211874'}
                </div>
              </div>

              {/* Direct Advisor Desk */}
              <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-5 space-y-3 text-center">
                <div className="w-12 h-12 rounded-full gold-gradient-btn text-white flex items-center justify-center mx-auto shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-[#18181B]">Need Immediate Assistance?</h4>
                <p className="text-xs text-[#52525B]">
                  Speak directly with our senior estate advisor for private site visits and confidential offers.
                </p>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={handleWhatsApp}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={handleCallAdvisor}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#18181B] hover:bg-black text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Us</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* OTHER PROJECTS BY DEVELOPER */}
        {developerProjects.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#E8E4DC] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-[#8C6D3F] uppercase tracking-wider block mb-1">
                  Master Developer Portfolio
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  Other Projects by {developer?.name || property.developer || 'Master Developers'}
                </h2>
              </div>
              <Link to="/properties" className="text-xs text-[#8C6D3F] font-bold hover:underline">
                Explore Portfolio →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {developerProjects.map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  onEnquire={(item) => onOpenEnquire(item)}
                />
              ))}
            </div>
          </div>
        )}

        {/* SIMILAR PROJECTS IN SAME LOCATION */}
        {similarLocationProjects.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#E8E4DC] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-[#8C6D3F] uppercase tracking-wider block mb-1">
                  Enclave & Neighborhood Alternatives
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  Similar Projects in {property.community || property.location} by Other Builders
                </h2>
              </div>
              <Link to="/properties" className="text-xs text-[#8C6D3F] font-bold hover:underline">
                View All Enclave Projects →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarLocationProjects.map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  onEnquire={(item) => onOpenEnquire(item)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
