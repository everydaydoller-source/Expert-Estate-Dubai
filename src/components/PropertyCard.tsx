import React from 'react';
import { Link } from 'react-router-dom';
import { Property } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { Bed, Maximize2, MapPin, Calendar, ArrowRight, MessageSquare, Sparkles } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onEnquire?: (prop: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onEnquire }) => {
  const { formatPrice } = useCurrency();

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cleanNumber = '971508927722';
    const msg = encodeURIComponent(
      `Hello Luxury Dubai Estate, I am interested in ${property.title} in ${property.community} (${property.priceStartingFrom}). Please share brochure and payment plan.`
    );
    window.open(`https://wa.me/${cleanNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="group bg-white border border-[#E8E4DC] hover:border-[#C5A880] rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-[#C5A880]/15 flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F1EA]">
        <img
          src={property.heroImage || property.images[0]}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        {/* Status Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase backdrop-blur-md ${
              property.status === 'Ready'
                ? 'bg-emerald-600 text-white'
                : 'bg-[#18181B] text-[#FAF9F5] border border-[#C5A880]/50'
            }`}
          >
            {property.status}
          </span>
          {property.isFeatured && (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-[#C5A880] text-[#18181B] backdrop-blur-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> VIP
            </span>
          )}
        </div>

        {/* Developer Tag */}
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide uppercase bg-white/90 text-[#18181B] border border-[#E8E4DC] backdrop-blur-md shadow-xs">
            {property.developer}
          </span>
        </div>

        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <span className="text-[9px] uppercase font-bold text-[#F4F1EA] tracking-widest block drop-shadow-sm">
              Starting From
            </span>
            <span className="text-lg sm:text-xl font-bold text-white font-['Italiana',serif] drop-shadow-md tracking-wide">
              {formatPrice(property.price)}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-[#FAF9F5] bg-black/50 px-2 py-0.5 rounded-md backdrop-blur-md border border-white/20">
            {property.type}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#8C6D3F] font-semibold mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>

          <Link to={`/property/${property.slug}`}>
            <h3 className="text-base font-bold text-[#18181B] group-hover:text-[#8C6D3F] transition-colors line-clamp-1 font-['Italiana',serif] tracking-tight">
              {property.title}
            </h3>
          </Link>

          <p className="text-xs text-[#52525B] line-clamp-2 mt-1.5 leading-relaxed font-light">
            {property.description}
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-[#E8E4DC] text-xs text-[#52525B] bg-[#FAF9F5] px-2 rounded-xl">
          <div className="flex items-center gap-1.5">
            <Bed className="w-3.5 h-3.5 text-[#8C6D3F] shrink-0" />
            <span className="truncate font-medium">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-[#8C6D3F] shrink-0" />
            <span className="truncate font-medium">{property.area.split(' ')[0]} sq.ft</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#8C6D3F] shrink-0" />
            <span className="truncate font-medium">{property.handoverDate.slice(0, 10)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <Link
            to={`/property/${property.slug}`}
            className="flex-1 py-2.5 px-3 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold text-center transition flex items-center justify-center gap-1.5"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => onEnquire && onEnquire(property)}
            className="py-2.5 px-3.5 rounded-xl bg-[#FAF9F5] hover:bg-[#C5A880] text-[#8C6D3F] hover:text-white border border-[#E8E4DC] hover:border-[#C5A880] text-xs font-bold transition flex items-center gap-1 cursor-pointer"
            title="Register VIP Interest"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>VIP</span>
          </button>

          <button
            onClick={handleWhatsApp}
            className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white border border-emerald-200 hover:border-emerald-600 transition cursor-pointer"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

