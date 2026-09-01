import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCurrency, Currency } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import { PropzillaLogo } from './PropzillaLogo';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Globe,
  LayoutDashboard
} from 'lucide-react';

interface NavbarProps {
  onOpenEnquireModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquireModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [buyDropdownOpen, setBuyDropdownOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const { currency, setCurrency } = useCurrency();
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setBuyDropdownOpen(false);
  }, [location.pathname]);

  const propertyTypes = [
    { label: 'Penthouses', type: 'Penthouse' },
    { label: 'Duplexes', type: 'Duplex' },
    { label: 'Studio Apartments', type: 'Studio' },
    { label: 'Apartments', type: 'Apartment' },
    { label: 'Townhouses', type: 'Townhouse' },
    { label: 'Luxury Villas', type: 'Villa' }
  ];

  const currencies: Currency[] = ['AED', 'USD', 'EUR', 'GBP', 'INR', 'SAR'];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-b border-[#E8E4DC]'
          : 'bg-white/90 backdrop-blur-sm py-4 border-b border-[#E8E4DC]/70 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Animated Luxury Brand Logo */}
          <Link to="/" className="inline-flex">
            <PropzillaLogo size="md" variant="light" />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13px] font-medium text-[#27272A]">
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-lg transition-all duration-200 hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 ${
                location.pathname === '/' ? 'text-[#8C6D3F] font-semibold bg-[#F4F1EA]' : ''
              }`}
            >
              Home
            </Link>

            {/* Buy Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setBuyDropdownOpen(!buyDropdownOpen)}
                onMouseEnter={() => setBuyDropdownOpen(true)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all duration-200 hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 ${
                  location.pathname === '/properties' ? 'text-[#8C6D3F] font-semibold bg-[#F4F1EA]' : ''
                }`}
              >
                <span>Properties</span>
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {buyDropdownOpen && (
                <div
                  onMouseLeave={() => setBuyDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-60 bg-white/98 backdrop-blur-xl border border-[#E8E4DC] rounded-2xl p-2 shadow-xl space-y-1 animate-in fade-in slide-in-from-top-2"
                >
                  <Link
                    to="/properties"
                    className="block px-3 py-2 text-xs font-bold text-[#8C6D3F] hover:bg-[#F4F1EA] rounded-xl transition"
                  >
                    All Luxury Properties & Off-Plan
                  </Link>
                  <div className="h-px bg-[#E8E4DC] my-1" />
                  {propertyTypes.map((pt) => (
                    <Link
                      key={pt.type}
                      to={`/properties?type=${pt.type}`}
                      className="block px-3 py-2 text-xs text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F1EA] rounded-xl transition font-medium"
                    >
                      {pt.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/properties?status=Off-Plan"
              className="px-3 py-1.5 rounded-lg hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 transition-all duration-200"
            >
              Off-Plan
            </Link>

            <Link
              to="/developers"
              className={`px-3 py-1.5 rounded-lg hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 transition-all duration-200 ${
                location.pathname.startsWith('/developers') ? 'text-[#8C6D3F] font-semibold bg-[#F4F1EA]' : ''
              }`}
            >
              Developers
            </Link>

            <Link
              to="/communities"
              className={`px-3 py-1.5 rounded-lg hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 transition-all duration-200 ${
                location.pathname.startsWith('/communities') ? 'text-[#8C6D3F] font-semibold bg-[#F4F1EA]' : ''
              }`}
            >
              Communities
            </Link>

            <Link
              to="/blog"
              className={`px-3 py-1.5 rounded-lg hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 transition-all duration-200 ${
                location.pathname.startsWith('/blog') ? 'text-[#8C6D3F] font-semibold bg-[#F4F1EA]' : ''
              }`}
            >
              Insights
            </Link>

            <Link
              to="/about"
              className={`px-3 py-1.5 rounded-lg hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 transition-all duration-200 ${
                location.pathname === '/about' ? 'text-[#8C6D3F] font-semibold bg-[#F4F1EA]' : ''
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`px-3 py-1.5 rounded-lg hover:text-[#8C6D3F] hover:bg-[#F4F1EA]/60 transition-all duration-200 ${
                location.pathname === '/contact' ? 'text-[#8C6D3F] font-semibold bg-[#F4F1EA]' : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Header Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4F1EA] border border-[#E8E4DC] text-xs font-semibold text-[#18181B] hover:border-[#C5A880] transition"
              >
                <Globe className="w-3.5 h-3.5 text-[#8C6D3F]" />
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3 text-[#71717A]" />
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-32 bg-white border border-[#E8E4DC] rounded-2xl p-1.5 shadow-xl z-50">
                  {currencies.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs rounded-xl font-medium transition ${
                        currency === c
                          ? 'bg-[#18181B] text-[#FAF9F5] font-bold'
                          : 'text-[#52525B] hover:bg-[#F4F1EA] hover:text-[#18181B]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Phone Call */}
            <a
              href="tel:+97145829900"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#18181B] hover:text-[#8C6D3F] hover:bg-[#F4F1EA] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#8C6D3F]" />
              <span>+971 4 582 9900</span>
            </a>

            {/* Enquire Now Modal Trigger */}
            <button
              onClick={onOpenEnquireModal}
              className="py-2.5 px-4 rounded-xl gold-gradient-btn text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 cursor-pointer shine-effect"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Enquire VIP</span>
            </button>

            {/* Admin Quick Portal Link */}
            <Link
              to={user ? '/admin' : '/admin/login'}
              title="Admin CMS"
              className="p-2 rounded-xl bg-[#F4F1EA] border border-[#E8E4DC] hover:border-[#C5A880] text-[#71717A] hover:text-[#8C6D3F] transition"
            >
              <LayoutDashboard className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu & Currency Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
              className="px-2.5 py-1 bg-[#F4F1EA] border border-[#E8E4DC] rounded-lg text-xs font-bold text-[#8C6D3F]"
            >
              {currency}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#F4F1EA] border border-[#E8E4DC] text-[#18181B] hover:text-[#8C6D3F] transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 border-b border-[#E8E4DC] px-4 pt-4 pb-6 space-y-4 backdrop-blur-2xl shadow-xl">
          <div className="grid grid-cols-3 gap-2 pb-2">
            {currencies.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCurrency(c);
                  setCurrencyDropdownOpen(false);
                }}
                className={`py-1.5 text-xs rounded-xl text-center font-semibold transition ${
                  currency === c ? 'bg-[#18181B] text-[#FAF9F5]' : 'bg-[#F4F1EA] text-[#52525B]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <Link
              to="/"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              Home
            </Link>
            <Link
              to="/properties"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              All Properties
            </Link>
            <div className="pl-4 space-y-1 border-l-2 border-[#E8E4DC] ml-2">
              {propertyTypes.slice(0, 4).map((pt) => (
                <Link
                  key={pt.type}
                  to={`/properties?type=${pt.type}`}
                  className="block py-1 text-xs text-[#71717A] hover:text-[#8C6D3F]"
                >
                  {pt.label}
                </Link>
              ))}
            </div>
            <Link
              to="/properties?status=Off-Plan"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              Off-Plan Projects
            </Link>
            <Link
              to="/developers"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              Partner Developers
            </Link>
            <Link
              to="/communities"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              Popular Communities
            </Link>
            <Link
              to="/blog"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              Blog & Investment Guides
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              About Brokerage
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#18181B] hover:bg-[#F4F1EA] hover:text-[#8C6D3F]"
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-2 border-t border-[#E8E4DC] space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenEnquireModal) onOpenEnquireModal();
              }}
              className="w-full py-3 rounded-xl gold-gradient-btn text-xs font-bold uppercase tracking-wider text-center"
            >
              Enquire VIP Now
            </button>

            <Link
              to={user ? '/admin' : '/admin/login'}
              className="block w-full py-2.5 text-center text-xs rounded-xl bg-[#F4F1EA] text-[#18181B] border border-[#E8E4DC] font-semibold"
            >
              Admin CMS Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

