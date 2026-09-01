import React from 'react';
import { LeadForm } from './LeadForm';
import { Property } from '../types';
import { X } from 'lucide-react';

interface EnquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  property?: Property | null;
  source?: string;
}

export const EnquireModal: React.FC<EnquireModalProps> = ({
  isOpen,
  onClose,
  property,
  source = 'Global Header Modal'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-[#E8E4DC] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FAF9F5] hover:bg-[#E8E4DC] text-[#18181B] border border-[#E8E4DC] flex items-center justify-center transition cursor-pointer shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        {property && (
          <div className="bg-[#FAF9F5] border-b border-[#E8E4DC] p-4 flex items-center gap-3">
            <img
              src={property.heroImage || property.images[0]}
              alt={property.title}
              referrerPolicy="no-referrer"
              className="w-16 h-12 object-cover rounded-xl border border-[#E8E4DC]"
            />
            <div>
              <span className="text-[10px] uppercase font-bold text-[#8C6D3F] tracking-wider">
                Inquiring For
              </span>
              <h4 className="text-sm font-bold text-[#18181B] line-clamp-1 font-['Italiana',serif]">
                {property.title}
              </h4>
              <span className="text-xs text-[#52525B]">
                {property.developer} • {property.community}
              </span>
            </div>
          </div>
        )}

        <div className="p-4 sm:p-6">
          <LeadForm
            source={property ? `Property Modal: ${property.title}` : source}
            propertySlug={property?.slug}
            propertyTitle={property?.title}
            title={property ? `VIP Inquiry: ${property.title}` : 'Direct Dubai Property Enquiry'}
            subtitle="Fill out the form below to receive exclusive floor plans, brochures, and payment schedules."
            onSuccess={() => {
              setTimeout(() => {
                onClose();
              }, 4000);
            }}
          />
        </div>
      </div>
    </div>
  );
};

