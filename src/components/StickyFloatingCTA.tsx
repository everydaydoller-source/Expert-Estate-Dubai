import React from 'react';
import { Phone, MessageSquare, Sparkles } from 'lucide-react';

interface StickyFloatingCTAProps {
  onOpenEnquire: () => void;
}

export const StickyFloatingCTA: React.FC<StickyFloatingCTAProps> = ({ onOpenEnquire }) => {
  const handleWhatsApp = () => {
    const cleanNumber = '971508927722';
    const msg = encodeURIComponent(
      'Hello Luxury Dubai Estate, I would like to enquire about luxury off-plan investment properties in Dubai.'
    );
    window.open(`https://wa.me/${cleanNumber}?text=${msg}`, '_blank');
  };

  return (
    <>
      {/* Desktop Floating Right Action Pills */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsApp}
          className="group flex items-center gap-2 py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300">
            WhatsApp Direct
          </span>
        </button>

        {/* Call Button */}
        <a
          href="tel:+97145829900"
          className="group flex items-center gap-2 py-3 px-4 rounded-full bg-white hover:bg-[#FAF9F5] text-[#18181B] border border-[#E8E4DC] font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all duration-300"
        >
          <Phone className="w-4 h-4 text-[#8C6D3F]" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300">
            Call Advisor
          </span>
        </a>

        {/* Enquire Now Floating Button */}
        <button
          onClick={onOpenEnquire}
          className="flex items-center gap-2 py-3.5 px-5 rounded-full gold-gradient-btn text-xs font-bold uppercase tracking-wider shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer shine-effect"
        >
          <Sparkles className="w-4 h-4" />
          <span>Enquire VIP</span>
        </button>
      </div>

      {/* Mobile Bottom Fixed Bar (Call / WhatsApp / Enquire) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-[#E8E4DC] px-3 py-2.5 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href="tel:+97145829900"
          className="flex-1 py-2.5 px-2 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] text-[#18181B] flex items-center justify-center gap-1 text-xs font-semibold"
        >
          <Phone className="w-3.5 h-3.5 text-[#8C6D3F]" />
          <span>Call</span>
        </a>

        <button
          onClick={handleWhatsApp}
          className="flex-1 py-2.5 px-2 rounded-xl bg-emerald-600 text-white flex items-center justify-center gap-1 text-xs font-semibold"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </button>

        <button
          onClick={onOpenEnquire}
          className="flex-[1.4] py-2.5 px-3 rounded-xl gold-gradient-btn text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 shadow-md shine-effect"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Enquire</span>
        </button>
      </div>
    </>
  );
};

