import React, { useState } from 'react';
import api from '../api';
import toast from 'react-hot-toast';
import { countryCodes } from '../data/countries';
import { Send, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';

interface LeadFormProps {
  source?: string;
  propertySlug?: string;
  propertyTitle?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({
  source = 'Website Lead Form',
  propertySlug,
  propertyTitle,
  title = 'Register Your VIP Interest',
  subtitle = 'Get instant brochures, available floor plans, and VIP launch pricing.',
  buttonText = 'Get Best Offer & Brochure',
  compact = false,
  onSuccess
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+971');
  const [phone, setPhone] = useState('');
  const [interestedIn, setInterestedIn] = useState<'Off-Plan' | 'Ready Property' | 'Investment' | 'Rental' | 'Golden Visa'>('Off-Plan');
  const [budget, setBudget] = useState('AED 2M - 5M');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!phone.trim()) {
      toast.error('Please enter your phone number');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        countryCode,
        phone: phone.trim(),
        interestedIn,
        budget,
        message: message.trim(),
        source,
        propertySlug,
        propertyTitle
      };

      const res = await api.post('/leads', payload);
      setSubmitted(true);
      setWhatsappUrl(res.data.whatsappUrl || '');
      toast.success('Enquiry received! Our Dubai property advisor will contact you shortly.');

      if (onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to submit enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#C5A880]/50 rounded-2xl p-6 text-center space-y-4 shadow-xl">
        <div className="w-16 h-16 bg-[#FAF9F5] text-[#8C6D3F] rounded-full flex items-center justify-center mx-auto border border-[#E8E4DC]">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-[#18181B] font-['Italiana',serif] tracking-wide">
          VIP Inquiry Received
        </h3>
        <p className="text-xs text-[#52525B] leading-relaxed">
          Thank you <strong className="text-[#18181B] font-bold">{name}</strong>. A dedicated RERA-certified property advisor has been assigned to your request and will contact you via WhatsApp and phone shortly.
        </p>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-md"
          >
            <MessageSquare className="w-4 h-4" />
            Chat on WhatsApp Now
          </a>
        )}

        <button
          onClick={() => {
            setSubmitted(false);
            setName('');
            setEmail('');
            setPhone('');
            setMessage('');
          }}
          className="text-xs text-[#8C6D3F] hover:text-[#B89047] underline underline-offset-4 cursor-pointer font-medium"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-[#E8E4DC] rounded-2xl ${
        compact ? 'p-4' : 'p-6'
      } text-[#18181B] shadow-xl transition-all space-y-4`}
    >
      {title && (
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#8C6D3F]" />
            <h3 className="text-lg font-bold text-[#18181B] font-['Italiana',serif] tracking-wide">
              {title}
            </h3>
          </div>
          {subtitle && <p className="text-xs text-[#52525B] font-light">{subtitle}</p>}
        </div>
      )}

      <div className="space-y-3">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-[#27272A] mb-1">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sheikh Mohammed or Alexander Vance"
            className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none transition"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-semibold text-[#27272A] mb-1">Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none transition"
          />
        </div>

        {/* Phone with Country Code */}
        <div>
          <label className="block text-xs font-semibold text-[#27272A] mb-1">Phone Number (WhatsApp) *</label>
          <div className="flex gap-2">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-2/5 bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl px-2 py-2.5 text-xs text-[#18181B] font-medium outline-none transition cursor-pointer"
            >
              {countryCodes.map((c) => (
                <option key={c.code} value={c.dialCode} className="bg-white text-[#18181B]">
                  {c.flag} {c.dialCode} ({c.name.slice(0, 10)})
                </option>
              ))}
            </select>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="50 123 4567"
              className="w-3/5 bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none transition"
            />
          </div>
        </div>

        {/* Interest & Budget Grid */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] font-semibold text-[#27272A] mb-1">Interested In</label>
            <select
              value={interestedIn}
              onChange={(e) => setInterestedIn(e.target.value as any)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] rounded-xl px-2.5 py-2 text-xs text-[#18181B] font-medium outline-none cursor-pointer"
            >
              <option value="Off-Plan">Off-Plan Project</option>
              <option value="Ready Property">Ready / Handover</option>
              <option value="Investment">High ROI Investment</option>
              <option value="Golden Visa">10-Yr Golden Visa</option>
              <option value="Rental">Luxury Rental</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#27272A] mb-1">Budget Range</label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] rounded-xl px-2.5 py-2 text-xs text-[#18181B] font-medium outline-none cursor-pointer"
            >
              <option value="Under AED 1.5M">Under AED 1.5M</option>
              <option value="AED 1.5M - 3M">AED 1.5M - 3M</option>
              <option value="AED 3M - 6M">AED 3M - 6M</option>
              <option value="AED 6M - 15M">AED 6M - 15M</option>
              <option value="AED 15M+ (Ultra-Luxury)">AED 15M+ (Ultra-Luxury)</option>
            </select>
          </div>
        </div>

        {/* Message (Optional) */}
        {!compact && (
          <div>
            <label className="block text-xs font-semibold text-[#27272A] mb-1">Specific Requirements (Optional)</label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Sea view, 2 BR, Q4 2026 handover preferred..."
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl px-3 py-2 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none transition"
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 px-4 rounded-xl gold-gradient-btn text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shine-effect"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-[#18181B] border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{buttonText}</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-between text-[10px] text-[#71717A] pt-1 font-medium">
        <span>🔒 100% Privacy Protected</span>
        <span>⚡ 15-Min VIP Response</span>
      </div>
    </form>
  );
};

