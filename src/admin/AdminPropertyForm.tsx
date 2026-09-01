import React, { useState, useEffect, useRef } from 'react';
import api from '../api';
import { Property, Community, Developer } from '../types';
import {
  X,
  Upload,
  Image as ImageIcon,
  FileText,
  Sparkles,
  Check,
  Plus,
  Trash2,
  MapPin,
  ChevronDown,
  Info,
  Layers,
  ShieldCheck,
  Eye,
  Globe
} from 'lucide-react';
import toast from 'react-hot-toast';

interface AdminPropertyFormProps {
  property?: Property | null;
  onClose: () => void;
  onSaved: () => void;
  communities: Community[];
  developers: Developer[];
}

const PRESET_AMENITIES = [
  'Private Infinity Pool',
  'Private Landscaped Garden',
  'Portuguese Heritage Courtyard',
  'Sea / Ocean View',
  '24/7 Gated Concierge & Security',
  'Smart Home Automation',
  'Private Passenger Elevator',
  '100% Power Backup (Solar + DG)',
  'Private Rooftop Sunset Deck',
  'Covered Parking & EV Charging',
  'RERA Approved & Clear Title',
  'Designer Furnished Interiors',
  'Private Beach Access',
  'State-of-the-Art Wellness Gym & Spa',
  'Yacht Marina Berthing',
  'Championship Golf Access'
];

const DUBAI_COMMUNITY_COORDS: Record<string, { lat: number; lng: number }> = {
  'palm-jumeirah': { lat: 25.118, lng: 55.138 },
  'downtown-dubai': { lat: 25.195, lng: 55.275 },
  'dubai-marina': { lat: 25.088, lng: 55.144 },
  'business-bay': { lat: 25.184, lng: 55.265 },
  'dubai-hills-estate': { lat: 25.115, lng: 55.253 },
  'mbr-city': { lat: 25.170, lng: 55.308 },
  'dubai-creek-harbour': { lat: 25.204, lng: 55.348 }
};

export const AdminPropertyForm: React.FC<AdminPropertyFormProps> = ({
  property,
  onClose,
  onSaved,
  communities,
  developers
}) => {
  // 1. BASIC LISTING INFORMATION
  const [title, setTitle] = useState(property?.title || '');
  const [slug, setSlug] = useState(property?.slug || '');
  const [type, setType] = useState(property?.type || 'Villa');
  const [community, setCommunity] = useState(
    property?.community || communities[0]?.name || 'Palm Jumeirah'
  );
  const [developer, setDeveloper] = useState(
    property?.developer || developers[0]?.name || 'Direct / Bespoke Estate'
  );
  const [price, setPrice] = useState<number | string>(property?.price || 8500000);
  const [customPriceDisplayLabel, setCustomPriceDisplayLabel] = useState(
    property?.customPriceDisplayLabel || property?.priceStartingFrom || 'e.g. ₹8.50 Cr or AED 8.5M'
  );

  // 2. KEY SPECIFICATIONS & RERA
  const [bedrooms, setBedrooms] = useState(property?.bedrooms || '4');
  const [bathrooms, setBathrooms] = useState(property?.bathrooms ? String(property.bathrooms) : '4');
  const [builtUpArea, setBuiltUpArea] = useState(property?.builtUpArea || property?.area || '4,200 sq.ft.');
  const [plotSize, setPlotSize] = useState(property?.plotSize || '550 sq.mtrs');
  const [possessionTimeline, setPossessionTimeline] = useState(
    property?.possessionTimeline || property?.handoverDate || 'Ready to Move'
  );
  const [reraRegistrationNo, setReraRegistrationNo] = useState(
    property?.reraRegistrationNo || property?.reraNumber || property?.reraPermitNumber || 'PRGO03221588'
  );
  const [inventoryStatus, setInventoryStatus] = useState(
    property?.inventoryStatus || property?.status || 'Ready to Move'
  );
  const [publishVisibility, setPublishVisibility] = useState<'Published (Live)' | 'Draft (Private)'>(
    (property?.publishVisibility as any) || 'Published (Live)'
  );
  const [isFeatured, setIsFeatured] = useState(property?.isFeatured ?? true);
  const [isNewLaunch, setIsNewLaunch] = useState(property?.isNewLaunch ?? false);

  // 3. IMAGERY & DESCRIPTIONS
  const [heroImage, setHeroImage] = useState(
    property?.heroImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80'
  );
  const [brochureUrl, setBrochureUrl] = useState(property?.brochureUrl || '');
  const [galleryImages, setGalleryImages] = useState<string[]>(
    property?.images && property.images.length > 0
      ? property.images
      : [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80'
        ]
  );
  const [galleryUrlsInput, setGalleryUrlsInput] = useState('');
  const [showGalleryUrls, setShowGalleryUrls] = useState(false);
  const [shortDescription, setShortDescription] = useState(
    property?.shortDescription || 'Exclusive ultra-luxury private estate featuring Portuguese architectural nuances, private infinity pool, and bespoke landscaped gardens.'
  );
  const [description, setDescription] = useState(
    property?.description ||
      'Nestled within an elite secluded enclave, this mastercrafted bespoke residence exemplifies timeless luxury living. Boasting dramatic double-height ceilings, bespoke Italian marble flooring, and floor-to-ceiling glass apertures that open seamlessly to a private infinity pool terrace. Designed for connoisseurs seeking supreme privacy, architectural prestige, and refined sanctuary.'
  );
  const [location, setLocation] = useState(
    property?.location || 'Badem Road, Assagao, North Goa'
  );
  const [lat, setLat] = useState<number | string>(property?.coordinates?.lat || 25.118);
  const [lng, setLng] = useState<number | string>(property?.coordinates?.lng || 55.138);

  // 4. LUXURY AMENITIES
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(
    property?.amenities && property.amenities.length > 0
      ? property.amenities
      : [
          'Private Infinity Pool',
          'Private Landscaped Garden',
          'Portuguese Heritage Courtyard',
          'Sea / Ocean View',
          '24/7 Gated Concierge & Security',
          'Smart Home Automation',
          'Private Passenger Elevator',
          '100% Power Backup (Solar + DG)',
          'Private Rooftop Sunset Deck',
          'Covered Parking & EV Charging',
          'RERA Approved & Clear Title',
          'Designer Furnished Interiors'
        ]
  );
  const [customAmenityInput, setCustomAmenityInput] = useState('');

  // 5. SEO & META TAGS
  const [seoTitle, setSeoTitle] = useState(
    property?.seoTitle || property?.title ? `${property?.title || ''} | Luxury Estate` : '4 BHK Luxury Villa for Sale in Assagao Goa'
  );
  const [seoDescription, setSeoDescription] = useState(
    property?.seoDescription || 'Discover this magnificent luxury villa featuring private infinity pool, Portuguese heritage architecture, and 100% power backup.'
  );

  const [loading, setLoading] = useState(false);
  const coverFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  // Auto-generate slug from title
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!property) {
      const generated = val
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
      setSlug(generated);
      setSeoTitle(`${val} | Luxury Real Estate`);
    }
  };

  // Toggle amenities
  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const handleAddCustomAmenity = () => {
    if (!customAmenityInput.trim()) return;
    const trimmed = customAmenityInput.trim();
    if (!selectedAmenities.includes(trimmed)) {
      setSelectedAmenities([...selectedAmenities, trimmed]);
    }
    setCustomAmenityInput('');
  };

  // File upload simulation (read base64 / mock direct URL for instant preview)
  const handleCoverFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setHeroImage(reader.result);
          toast.success(`Cover image loaded: ${file.name}`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGalleryFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setGalleryImages((prev) => [...prev, reader.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
      toast.success(`${files.length} photo(s) added to gallery`);
    }
  };

  const handleAddGalleryUrlsFromText = () => {
    if (!galleryUrlsInput.trim()) return;
    const urls = galleryUrlsInput
      .split('\n')
      .map((u) => u.trim())
      .filter((u) => u.startsWith('http'));
    if (urls.length > 0) {
      setGalleryImages((prev) => [...prev, ...urls]);
      setGalleryUrlsInput('');
      toast.success(`${urls.length} image URL(s) appended`);
    }
  };

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryImages(galleryImages.filter((_, i) => i !== index));
  };

  // Auto-locate coordinates if community changes
  const handleCommunityChange = (commName: string) => {
    setCommunity(commName);
    const slugKey = commName.toLowerCase().replace(/\s+/g, '-');
    if (DUBAI_COMMUNITY_COORDS[slugKey]) {
      setLat(DUBAI_COMMUNITY_COORDS[slugKey].lat);
      setLng(DUBAI_COMMUNITY_COORDS[slugKey].lng);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Property Name is required');
      return;
    }

    const finalSlug =
      slug.trim() ||
      title
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');

    const numPrice = typeof price === 'string' ? parseFloat(price) || 0 : price;

    setLoading(true);
    try {
      const allImages = galleryImages.length > 0 ? galleryImages : [heroImage];
      const payload: Partial<Property> = {
        title: title.trim(),
        slug: finalSlug,
        tagline: shortDescription.slice(0, 80),
        developer,
        developerSlug: developer.toLowerCase().replace(/\s+/g, '-'),
        community,
        communitySlug: community.toLowerCase().replace(/\s+/g, '-'),
        type,
        status: inventoryStatus,
        inventoryStatus,
        publishVisibility,
        price: numPrice,
        priceStartingFrom: customPriceDisplayLabel || (numPrice ? `AED ${(numPrice / 1000000).toFixed(2)}M` : 'Price on Request'),
        customPriceDisplayLabel,
        bedrooms,
        bathrooms: Number(bathrooms) || bathrooms,
        area: builtUpArea,
        builtUpArea,
        plotSize,
        location,
        coordinates: {
          lat: Number(lat) || 25.118,
          lng: Number(lng) || 55.138
        },
        handoverDate: possessionTimeline,
        possessionTimeline,
        reraNumber: reraRegistrationNo,
        reraRegistrationNo,
        reraPermitNumber: reraRegistrationNo,
        isFeatured,
        isNewLaunch,
        heroImage: heroImage.trim() || allImages[0],
        images: allImages,
        shortDescription,
        description,
        amenities: selectedAmenities,
        brochureUrl: brochureUrl.trim(),
        seoTitle: seoTitle.trim() || title,
        seoDescription: seoDescription.trim() || shortDescription,
        paymentPlan: property?.paymentPlan || [
          { milestone: 'Down Payment', percentage: 20, period: 'On Booking Date' },
          { milestone: 'During Construction', percentage: 60, period: 'Linked to Milestones' },
          { milestone: 'On Handover', percentage: 20, period: '100% Completion' }
        ]
      };

      if (property?.id) {
        await api.put(`/properties/${property.id}`, payload);
        toast.success('Property listing updated successfully!');
      } else {
        await api.post('/properties', payload);
        toast.success('Property listing published successfully!');
      }

      onSaved();
      onClose();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to save property listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0B0C]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#121215] border border-[#27272A] rounded-3xl shadow-2xl space-y-6 my-6 max-h-[92vh] overflow-y-auto text-[#E4E4E7] scrollbar-thin scrollbar-thumb-zinc-700">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#27272A] bg-[#18181C]/90 sticky top-0 z-20 backdrop-blur-md rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#27272A] border border-[#3F3F46] flex items-center justify-center text-[#C5A880]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#C5A880] uppercase tracking-widest block">
                {property ? 'Edit Luxury Listing' : 'New Listing Portal'}
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white font-['Italiana',serif]">
                {property ? `Editing: ${property.title}` : 'Add New Luxury Property Listing'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-[#1F1F23] hover:bg-[#27272A] text-[#A1A1AA] hover:text-white border border-[#2E2E33] flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Form Content */}
        <form onSubmit={handleSubmit} className="px-6 sm:px-8 pb-8 space-y-6">
          {/* SECTION 1: BASIC LISTING INFORMATION */}
          <div className="bg-[#18181C] border border-[#27272A] rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg">
            <div className="border-b border-[#27272A] pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A880] font-mono flex items-center gap-2">
                <span>1. BASIC LISTING INFORMATION</span>
              </h3>
            </div>

            {/* Row 1: Property Name & Slug */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Property Name <span className="text-[#C5A880]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Villa Quinta Do Mar"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Slug (URL identifier)
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="leave blank to auto-generate"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition font-mono"
                />
              </div>
            </div>

            {/* Row 2: Property Type, Location, Developer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Property Type <span className="text-[#C5A880]">*</span>
                </label>
                <div className="relative">
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none appearance-none cursor-pointer pr-9"
                  >
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Duplex">Duplex</option>
                    <option value="Mansion">Mansion</option>
                    <option value="Studio">Studio</option>
                    <option value="Plot">Plot / Land</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#71717A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Location / Enclave
                </label>
                <div className="relative">
                  <select
                    value={community}
                    onChange={(e) => handleCommunityChange(e.target.value)}
                    className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none appearance-none cursor-pointer pr-9"
                  >
                    <option value="">Select Location</option>
                    <option value="Palm Jumeirah">Palm Jumeirah</option>
                    <option value="Downtown Dubai">Downtown Dubai</option>
                    <option value="Dubai Marina">Dubai Marina & Harbour</option>
                    <option value="Business Bay">Business Bay</option>
                    <option value="Dubai Hills Estate">Dubai Hills Estate</option>
                    <option value="MBR City">MBR City & Hartland</option>
                    <option value="Dubai Creek Harbour">Dubai Creek Harbour</option>
                    <option value="Assagao North Goa">Assagao, North Goa</option>
                    {communities.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#71717A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Developer / Builder
                </label>
                <div className="relative">
                  <select
                    value={developer}
                    onChange={(e) => setDeveloper(e.target.value)}
                    className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none appearance-none cursor-pointer pr-9"
                  >
                    <option value="Direct / Bespoke Estate">Direct / Bespoke Estate</option>
                    <option value="Emaar Properties">Emaar Properties</option>
                    <option value="Sobha Realty">Sobha Realty</option>
                    <option value="DAMAC Properties">DAMAC Properties</option>
                    <option value="Binghatti Developers">Binghatti Developers</option>
                    <option value="Nakheel">Nakheel</option>
                    <option value="Ellington Properties">Ellington Properties</option>
                    <option value="Omniyat">Omniyat</option>
                    <option value="Meraas">Meraas</option>
                    {developers.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#71717A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Row 3: Starting Price & Custom Price Label */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Starting Price (in Number) <span className="text-[#C5A880]">*</span>
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="8500000"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-[#E8DCC4] font-bold font-mono outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Custom Price Display Label
                </label>
                <input
                  type="text"
                  value={customPriceDisplayLabel}
                  onChange={(e) => setCustomPriceDisplayLabel(e.target.value)}
                  placeholder="e.g. ₹8.50 Cr or Price on Request"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: KEY SPECIFICATIONS & RERA */}
          <div className="bg-[#18181C] border border-[#27272A] rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg">
            <div className="border-b border-[#27272A] pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A880] font-mono">
                2. KEY SPECIFICATIONS & RERA
              </h3>
            </div>

            {/* 4 Columns: Bedrooms, Bathrooms, Built-Up Area, Plot Size */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Bedrooms
                </label>
                <input
                  type="text"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  placeholder="4"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Bathrooms
                </label>
                <input
                  type="text"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  placeholder="4"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Built-Up Area
                </label>
                <input
                  type="text"
                  value={builtUpArea}
                  onChange={(e) => setBuiltUpArea(e.target.value)}
                  placeholder="4,200 sq.ft."
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Plot Size
                </label>
                <input
                  type="text"
                  value={plotSize}
                  onChange={(e) => setPlotSize(e.target.value)}
                  placeholder="550 sq.mtrs"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>
            </div>

            {/* Row 2: Possession Timeline, RERA No., Inventory Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Possession Timeline
                </label>
                <input
                  type="text"
                  value={possessionTimeline}
                  onChange={(e) => setPossessionTimeline(e.target.value)}
                  placeholder="Ready to Move"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  RERA Registration No.
                </label>
                <input
                  type="text"
                  value={reraRegistrationNo}
                  onChange={(e) => setReraRegistrationNo(e.target.value)}
                  placeholder="e.g. PRGO03221588"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Inventory Status
                </label>
                <div className="relative">
                  <select
                    value={inventoryStatus}
                    onChange={(e) => setInventoryStatus(e.target.value)}
                    className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none appearance-none cursor-pointer pr-9"
                  >
                    <option value="Ready to Move">Ready to Move</option>
                    <option value="Off-Plan">Off-Plan</option>
                    <option value="Under Construction">Under Construction</option>
                    <option value="Pre-Launch">Pre-Launch</option>
                    <option value="Sold Out">Sold Out</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#71717A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Row 3: Publish Visibility & Toggles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-2 border-t border-[#27272A]/80">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Publish Visibility
                </label>
                <div className="relative">
                  <select
                    value={publishVisibility}
                    onChange={(e) => setPublishVisibility(e.target.value as any)}
                    className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none appearance-none cursor-pointer pr-9"
                  >
                    <option value="Published (Live)">Published (Live)</option>
                    <option value="Draft (Private)">Draft (Private)</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#71717A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-5">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="hidden"
                  />
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                      isFeatured
                        ? 'bg-[#C5A880] border-[#C5A880] text-black'
                        : 'border-[#3F3F46] bg-[#111114]'
                    }`}
                  >
                    {isFeatured && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-xs text-[#D4D4D8] group-hover:text-white transition">
                    Show on Homepage Featured Collection
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={isNewLaunch}
                    onChange={(e) => setIsNewLaunch(e.target.checked)}
                    className="hidden"
                  />
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                      isNewLaunch
                        ? 'bg-[#C5A880] border-[#C5A880] text-black'
                        : 'border-[#3F3F46] bg-[#111114]'
                    }`}
                  >
                    {isNewLaunch && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-xs text-[#D4D4D8] group-hover:text-white transition">
                    Tag as New Launch
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* SECTION 3: IMAGERY & DESCRIPTIONS */}
          <div className="bg-[#18181C] border border-[#27272A] rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg">
            <div className="border-b border-[#27272A] pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A880] font-mono">
                3. IMAGERY & DESCRIPTIONS
              </h3>
            </div>

            {/* Row 1: Main Cover Image & Brochure PDF URL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Main Cover Image
                </label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => coverFileRef.current?.click()}
                      className="px-3.5 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-white text-xs font-medium border border-[#3F3F46] transition cursor-pointer shrink-0"
                    >
                      Choose File
                    </button>
                    <span className="text-xs text-[#71717A] truncate">
                      {coverFileRef.current?.files?.[0]?.name || 'No file chosen'}
                    </span>
                    <input
                      ref={coverFileRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleCoverFileUpload}
                      className="hidden"
                    />
                  </div>

                  <p className="text-[10px] text-[#71717A]">
                    JPG, PNG or WEBP, up to 10MB. Or paste a URL instead:
                  </p>

                  <input
                    type="url"
                    value={heroImage}
                    onChange={(e) => setHeroImage(e.target.value)}
                    placeholder="https://images.unsplash.com/... (optional, used only if no file is chosen)"
                    className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3 py-2 text-xs text-white placeholder-[#52525B] outline-none transition font-mono text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Brochure PDF URL / Download Link
                </label>
                <input
                  type="url"
                  value={brochureUrl}
                  onChange={(e) => setBrochureUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition font-mono"
                />

                {/* Main Cover Live Preview Thumbnail */}
                {heroImage && (
                  <div className="mt-3 flex items-center gap-3 p-2 bg-[#111114] border border-[#2E2E33] rounded-xl">
                    <img
                      src={heroImage}
                      alt="Cover Preview"
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded-lg object-cover border border-[#27272A]"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase text-[#C5A880] block">
                        Cover Preview Active
                      </span>
                      <p className="text-[10px] text-[#71717A] truncate font-mono">
                        {heroImage}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Gallery Photos */}
            <div className="space-y-2 pt-2 border-t border-[#27272A]/80">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                Gallery Photos
              </label>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => galleryFileRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-white text-xs font-medium border border-[#3F3F46] transition cursor-pointer shrink-0"
                >
                  Choose Files
                </button>
                <span className="text-xs text-[#71717A]">
                  {galleryFileRef.current?.files?.length
                    ? `${galleryFileRef.current.files.length} file(s) chosen`
                    : 'No file chosen'}
                </span>
                <input
                  ref={galleryFileRef}
                  type="file"
                  multiple
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleGalleryFilesUpload}
                  className="hidden"
                />
              </div>

              <p className="text-[10px] text-[#71717A]">
                Select multiple photos at once. JPG, PNG or WEBP, up to 10MB each. Uploaded photos are added to the existing gallery below.
              </p>

              {/* Paste Image URLs Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowGalleryUrls(!showGalleryUrls)}
                  className="text-[11px] text-[#C5A880] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                >
                  <span>{showGalleryUrls ? '▼' : '►'} Or paste image URLs instead (advanced)</span>
                </button>

                {showGalleryUrls && (
                  <div className="mt-2 space-y-2">
                    <textarea
                      rows={3}
                      value={galleryUrlsInput}
                      onChange={(e) => setGalleryUrlsInput(e.target.value)}
                      placeholder="Paste one image URL per line (https://...)"
                      className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl p-3 text-xs text-white font-mono placeholder-[#52525B] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddGalleryUrlsFromText}
                      className="px-3 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-white text-xs font-medium transition cursor-pointer"
                    >
                      Append URLs to Gallery
                    </button>
                  </div>
                )}
              </div>

              {/* Gallery Thumbnails List */}
              {galleryImages.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-2">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="group relative rounded-xl overflow-hidden aspect-4/3 border border-[#2E2E33] bg-black"
                    >
                      <img
                        src={img}
                        alt={`Gallery ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(idx)}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600/90 text-white flex items-center justify-center text-[10px] font-bold opacity-0 group-hover:opacity-100 transition cursor-pointer"
                        title="Remove photo"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Short Teaser Description */}
            <div className="pt-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                Short Teaser Description
              </label>
              <textarea
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Brief 1 - 2 sentence overview for cards..."
                className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl p-3 text-xs text-white placeholder-[#52525B] outline-none transition"
              />
            </div>

            {/* Full Architectural & Property Narrative */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                Full Architectural & Property Narrative
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Full descriptive text, paragraphs, architectural nuances..."
                className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl p-3 text-xs text-white placeholder-[#52525B] outline-none transition"
              />
            </div>

            {/* Address / Specific Enclave & Map Coordinates */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Address / Specific Enclave
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Badem Road, Assagao, North Goa"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Map Coordinates (Lat, Lng)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="any"
                    value={lat}
                    onChange={(e) => setLat(e.target.value)}
                    placeholder="Lat"
                    className="w-1/2 bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-2.5 py-2.5 text-xs text-white font-mono"
                  />
                  <input
                    type="number"
                    step="any"
                    value={lng}
                    onChange={(e) => setLng(e.target.value)}
                    placeholder="Lng"
                    className="w-1/2 bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-2.5 py-2.5 text-xs text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: LUXURY AMENITIES */}
          <div className="bg-[#18181C] border border-[#27272A] rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg">
            <div className="border-b border-[#27272A] pb-3 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A880] font-mono">
                4. LUXURY AMENITIES
              </h3>
              <span className="text-[11px] text-[#A1A1AA]">
                <strong className="text-[#C5A880]">{selectedAmenities.length}</strong> selected
              </span>
            </div>

            {/* 4-Column Luxury Amenities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {PRESET_AMENITIES.map((amenity) => {
                const isSelected = selectedAmenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition cursor-pointer text-xs ${
                      isSelected
                        ? 'bg-[#111114] border-[#C5A880] text-white shadow-xs'
                        : 'bg-[#111114] border-[#2E2E33] text-[#71717A] hover:border-[#3F3F46] hover:text-[#A1A1AA]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition ${
                        isSelected
                          ? 'bg-[#C5A880] border-[#C5A880] text-black'
                          : 'border-[#3F3F46] bg-[#18181C]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="truncate">{amenity}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Amenity Adder */}
            <div className="flex gap-2 pt-2 border-t border-[#27272A]/80">
              <input
                type="text"
                value={customAmenityInput}
                onChange={(e) => setCustomAmenityInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomAmenity();
                  }
                }}
                placeholder="Add custom amenity (e.g. Helipad Access, Wine Cellar...)"
                className="flex-1 bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#52525B] outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomAmenity}
                className="px-4 py-2 rounded-xl bg-[#27272A] hover:bg-[#3F3F46] text-white text-xs font-semibold border border-[#3F3F46] transition cursor-pointer shrink-0"
              >
                + Add Amenity
              </button>
            </div>
          </div>

          {/* SECTION 5: SEO & META TAGS */}
          <div className="bg-[#18181C] border border-[#27272A] rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg">
            <div className="border-b border-[#27272A] pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C5A880] font-mono">
                5. SEO & META TAGS
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Custom SEO Title
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="e.g. 4 BHK Luxury Villa for Sale in Assagao Goa"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Meta Description
                </label>
                <input
                  type="text"
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  placeholder="150 - 160 characters search preview snippet"
                  className="w-full bg-[#111114] border border-[#2E2E33] focus:border-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#52525B] outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* FORM ACTIONS FOOTER BAR */}
          <div className="flex items-center justify-between pt-4 border-t border-[#27272A]">
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-7 rounded-xl bg-[#1F1F23] hover:bg-[#27272A] text-[#A1A1AA] hover:text-white font-bold text-xs uppercase tracking-wider border border-[#2E2E33] transition cursor-pointer"
            >
              CANCEL
            </button>

            <button
              type="submit"
              disabled={loading}
              className="py-3 px-8 rounded-xl bg-gradient-to-r from-[#C5A880] to-[#8C6D3F] hover:from-[#D4B991] hover:to-[#9E7D4E] text-[#121214] font-black text-xs uppercase tracking-widest transition cursor-pointer shadow-lg shadow-[#C5A880]/20 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <span>SAVING...</span>
              ) : (
                <span>{property ? 'UPDATE PROPERTY' : 'PUBLISH PROPERTY'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
