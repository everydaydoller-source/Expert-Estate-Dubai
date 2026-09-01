import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ShieldCheck, Award, Users, Target, CheckCircle2, Phone, Mail, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F3EB] border border-[#E8E4DC] text-[#8C6D3F] text-xs font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Licensed Dubai Brokerage</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            About Luxury Dubai Estate
          </h1>
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            Founded with a vision to bring institutional-grade transparency, fiduciary responsibility, and VIP service to Dubai’s dynamic luxury property market.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              Empowering Global Investors to Build Lasting Wealth in the UAE
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
              Luxury Dubai Estate is a premier authorized channel partner for Dubai's top master developers including Emaar, Sobha, DAMAC, Binghatti, and Nakheel. We specialize in off-plan launches, secondary luxury acquisitions, and comprehensive 10-Year Golden Visa advisory.
            </p>
            <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
              Our team of RERA-certified advisors brings decades of combined real estate, private banking, and tax optimization experience. We manage every step of the acquisition process—from developer pre-allocation and escrow verification to handover inspections and tenant leasing.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-[#E8E4DC] rounded-2xl shadow-sm space-y-1">
                <span className="text-xl font-bold text-[#8C6D3F] font-['Bodoni_Moda',serif]">
                  $2.4 Billion+
                </span>
                <p className="text-xs text-[#52525B] font-medium">Total Transacted Volume</p>
              </div>
              <div className="p-4 bg-white border border-[#E8E4DC] rounded-2xl shadow-sm space-y-1">
                <span className="text-xl font-bold text-[#8C6D3F] font-['Bodoni_Moda',serif]">
                  3,800+
                </span>
                <p className="text-xs text-[#52525B] font-medium">Successful Handovers</p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-[#E8E4DC] shadow-md">
            <img
              src="https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=1200&q=80"
              alt="PropZilla Dubai Headquarters"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white border border-[#E8E4DC] rounded-2xl space-y-3 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#F7F3EB] text-[#8C6D3F] flex items-center justify-center border border-[#E8E4DC]">
              <ShieldCheck className="w-6 h-6 text-[#C5A880]" />
            </div>
            <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              RERA Compliant & Escrow Secured
            </h3>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Registered under ORN #24890 with Dubai Land Department. Every transaction adheres strictly to UAE escrow banking laws.
            </p>
          </div>

          <div className="p-8 bg-white border border-[#E8E4DC] rounded-2xl space-y-3 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#F7F3EB] text-[#8C6D3F] flex items-center justify-center border border-[#E8E4DC]">
              <Award className="w-6 h-6 text-[#C5A880]" />
            </div>
            <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              VIP Tier-1 Developer Allocation
            </h3>
            <p className="text-xs text-[#52525B] leading-relaxed">
              Direct access to top floor penthouses, corner units, and pre-launch prices before public opening.
            </p>
          </div>

          <div className="p-8 bg-white border border-[#E8E4DC] rounded-2xl space-y-3 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#F7F3EB] text-[#8C6D3F] flex items-center justify-center border border-[#E8E4DC]">
              <Users className="w-6 h-6 text-[#C5A880]" />
            </div>
            <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              End-to-End Asset Management
            </h3>
            <p className="text-xs text-[#52525B] leading-relaxed">
              From contract signing and Golden Visa processing to interior fit-out, tenant placement, and resale.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
