import React from 'react';
import { Link } from 'react-router-dom';
import { PropzillaLogo } from './PropzillaLogo';
import { FooterProjectsAccordion } from './FooterProjectsAccordion';
import { Phone, Mail, MapPin, ShieldCheck, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F4F1EA] border-t border-[#E8E4DC] text-[#52525B] text-sm">
      {/* Developer Badges Ticker */}
      <div className="border-b border-[#E8E4DC] bg-[#FAF9F5] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold tracking-[0.25em] text-center uppercase text-[#8C6D3F] mb-4">
            Official Authorized Channel Partner With Dubai's Premier Master Developers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 opacity-80 transition-all duration-500">
            {['EMAAR', 'SOBHA REALTY', 'DAMAC', 'BINGHATTI', 'NAKHEEL', 'ELLINGTON', 'OMNIYAT', 'AZIZI'].map((dev) => (
              <span
                key={dev}
                className="font-['Cinzel',serif] text-xs sm:text-sm tracking-widest text-[#27272A] font-bold hover:text-[#8C6D3F] transition cursor-default"
              >
                {dev}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SEO Projects Index & Master Developments Accordion */}
      <FooterProjectsAccordion />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brokerage Brand & Credibility */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <PropzillaLogo size="md" variant="light" />
            </Link>

            <p className="text-xs text-[#52525B] leading-relaxed max-w-sm">
              Luxury Dubai Estate is Dubai’s premier luxury real estate advisory and official channel partner, specializing in off-plan developments, high-yield investment portfolios, and 10-Year Golden Visa property acquisition.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E8E4DC] text-[11px] font-semibold text-[#8C6D3F] shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D3F]" />
                <span>RERA ORN: 24890</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E8E4DC] text-[11px] font-semibold text-[#18181B] shadow-2xs">
                <Award className="w-3.5 h-3.5 text-[#8C6D3F]" />
                <span>DED License: #982341</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-[#52525B] space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>Suite 1804, The Binary Tower, Marasi Drive, Business Bay, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>+971 4 582 9900 / +971 50 892 7722</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8C6D3F] shrink-0" />
                <span>contact@luxurydubaiestate.com</span>
              </div>
            </div>
          </div>

          {/* Col 2: Top Communities */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#18181B] font-['Cinzel',serif]">
              Top Communities
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/communities/palm-jumeirah" className="hover:text-[#8C6D3F] transition">
                  Palm Jumeirah
                </Link>
              </li>
              <li>
                <Link to="/communities/downtown-dubai" className="hover:text-[#8C6D3F] transition">
                  Downtown Dubai
                </Link>
              </li>
              <li>
                <Link to="/communities/dubai-marina" className="hover:text-[#8C6D3F] transition">
                  Dubai Marina & Harbour
                </Link>
              </li>
              <li>
                <Link to="/communities/business-bay" className="hover:text-[#8C6D3F] transition">
                  Business Bay
                </Link>
              </li>
              <li>
                <Link to="/communities/dubai-hills-estate" className="hover:text-[#8C6D3F] transition">
                  Dubai Hills Estate
                </Link>
              </li>
              <li>
                <Link to="/communities/mbr-city" className="hover:text-[#8C6D3F] transition">
                  MBR City & Hartland
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Property Types */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#18181B] font-['Cinzel',serif]">
              Property Categories
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/properties?type=Penthouse" className="hover:text-[#8C6D3F] transition">
                  Sky Penthouses
                </Link>
              </li>
              <li>
                <Link to="/properties?type=Villa" className="hover:text-[#8C6D3F] transition">
                  Luxury Mansions & Villas
                </Link>
              </li>
              <li>
                <Link to="/properties?type=Apartment" className="hover:text-[#8C6D3F] transition">
                  Waterfront Apartments
                </Link>
              </li>
              <li>
                <Link to="/properties?type=Townhouse" className="hover:text-[#8C6D3F] transition">
                  Golf & Lagoon Townhouses
                </Link>
              </li>
              <li>
                <Link to="/properties?type=Duplex" className="hover:text-[#8C6D3F] transition">
                  Duplex Residences
                </Link>
              </li>
              <li>
                <Link to="/properties?status=Off-Plan" className="hover:text-[#8C6D3F] transition">
                  Off-Plan Payment Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Navigation & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#18181B] font-['Cinzel',serif]">
              Company & Guides
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/about" className="hover:text-[#8C6D3F] transition">
                  About Our Brokerage
                </Link>
              </li>
              <li>
                <Link to="/developers" className="hover:text-[#8C6D3F] transition">
                  Dubai Master Developers
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#8C6D3F] transition">
                  Market Forecast & News
                </Link>
              </li>
              <li>
                <Link to="/blog/dubai-golden-visa-real-estate-guide" className="hover:text-[#8C6D3F] transition">
                  Golden Visa Guide
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#8C6D3F] transition">
                  Contact Advisors
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-[#8C6D3F] hover:text-[#B89047] font-bold transition">
                  Admin CMS Login →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & disclaimers */}
        <div className="mt-12 pt-8 border-t border-[#E8E4DC] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© {new Date().getFullYear()} Luxury Dubai Estate Real Estate LLC. All rights reserved. Registered with Dubai Land Department.</p>
          <div className="flex items-center gap-6">
            <span>0% Property Tax</span>
            <span>Escrow Protected</span>
            <Link to="/admin/login" className="hover:text-[#18181B]">
              CMS Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

