import React, { useState, useEffect } from 'react';
import { LeadForm } from './LeadForm';
import { X, Gift } from 'lucide-react';

export const PopupLeadModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if dismissed in this session
    const hasSeen = sessionStorage.getItem('propzilla_popup_dismissed');
    if (hasSeen) return;

    // Timer trigger (20s)
    const timer = setTimeout(() => {
      const alreadyClosed = sessionStorage.getItem('propzilla_popup_dismissed');
      if (!alreadyClosed) {
        setIsOpen(true);
      }
    }, 20000);

    // Exit intent trigger (Desktop mouse leaves top boundary)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        const alreadyClosed = sessionStorage.getItem('propzilla_popup_dismissed');
        if (!alreadyClosed) {
          setIsOpen(true);
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('propzilla_popup_dismissed', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-white border border-[#E8E4DC] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Top Highlight Banner */}
        <div className="bg-[#18181B] p-3 text-[#FAF9F5] flex items-center justify-between border-b border-[#C5A880]/30">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5A880]">
            <Gift className="w-4 h-4 text-[#C5A880]" />
            <span>Exclusive Dubai Investor Welcome Catalog</span>
          </div>
          <button
            onClick={handleClose}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <LeadForm
            source="Exit Intent / Timed Popup"
            title="Download Dubai Off-Plan Investor Catalog 2025"
            subtitle="Get instant access to unpublished launch prices, 80/20 payment plans, and 10-Year Golden Visa units."
            buttonText="Unlock Exclusive Investor List"
            onSuccess={() => {
              sessionStorage.setItem('propzilla_popup_dismissed', 'true');
              setTimeout(() => {
                setIsOpen(false);
              }, 3000);
            }}
          />
        </div>
      </div>
    </div>
  );
};

