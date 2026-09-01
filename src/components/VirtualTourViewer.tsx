import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  Lock,
  MessageSquare,
  Phone,
  CheckCircle2,
  Eye,
  Send,
  ShieldCheck,
  Maximize2
} from 'lucide-react';
import api from '../api';
import toast from 'react-hot-toast';

interface VirtualTourViewerProps {
  propertyTitle: string;
  location: string;
  propertySlug?: string;
  onOpenEnquire?: () => void;
}

export const VirtualTourViewer: React.FC<VirtualTourViewerProps> = ({
  propertyTitle,
  location,
  propertySlug,
  onOpenEnquire
}) => {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const cleanNumber = '971508927722';

  const handleDirectWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hello, I would like to request the private 360° Virtual Interior Walkthrough and 4K VR Tour link for ${propertyTitle} (${location}). Please share it with me on WhatsApp.`
    );
    window.open(`https://wa.me/${cleanNumber}?text=${msg}`, '_blank');
  };

  const handleSubmitDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error('Please enter your Name and WhatsApp phone number');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/leads', {
        name: name.trim(),
        countryCode,
        phone: phone.trim(),
        email: email.trim() || `${phone.trim()}@lead.estate`,
        interestedIn: '360° Virtual Walkthrough',
        budget: 'High Net Worth',
        message: `User requested 360° Virtual Walkthrough and VR Tour link for ${propertyTitle} on WhatsApp.`,
        source: `360 Tour Gate: ${propertyTitle}`,
        propertySlug: propertySlug || '',
        propertyTitle: propertyTitle || ''
      });

      setUnlocked(true);
      toast.success('360° VR Tour request registered! Opening WhatsApp...');

      // Also trigger WhatsApp automatically for the smoothest user experience
      const userMsg = encodeURIComponent(
        `Hello, I just registered on the portal for the private 360° Virtual Interior Walkthrough for ${propertyTitle} (${location}). Please share the private VR link.`
      );
      setTimeout(() => {
        window.open(`https://wa.me/${cleanNumber}?text=${userMsg}`, '_blank');
      }, 700);
    } catch (err) {
      console.error('Error submitting 360 tour lead:', err);
      toast.error('Could not submit request. Please try direct WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="p-6 sm:p-7 border-b border-[#E8E4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#8C6D3F]/10 text-[#8C6D3F] border border-[#8C6D3F]/20 flex items-center gap-1">
              <Compass className="w-3 h-3 text-[#C5A880]" />
              360° Walkthrough
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              HD Panoramic Experience
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            360° Virtual Interior Walkthrough
          </h2>
        </div>

        <button
          onClick={handleDirectWhatsApp}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition cursor-pointer self-start sm:self-auto shadow-sm"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp Instant Tour</span>
        </button>
      </div>

      {/* Blurred 360 Canvas Container with Gated VIP Overlay */}
      <div className="relative min-h-[380px] sm:min-h-[440px] flex items-center justify-center p-4 sm:p-8 overflow-hidden bg-[#18181B]">
        {/* Blurred Background 360 Room Graphic */}
        <div
          className="absolute inset-0 bg-cover bg-center filter blur-md brightness-50 scale-110 pointer-events-none transition duration-700"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80)`
          }}
        />

        {/* Ambient Dark/Gold Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-black/60 to-black/70" />

        {/* Center Modal / Overlay Card */}
        <div className="relative z-10 w-full max-w-lg bg-white/95 backdrop-blur-xl border border-[#E8E4DC] rounded-2xl p-6 sm:p-8 shadow-2xl text-center space-y-5">
          {!unlocked ? (
            <>
              <div className="w-13 h-13 rounded-full gold-gradient-btn text-white flex items-center justify-center mx-auto shadow-md">
                <Lock className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  Request 360° VR Interactive Walkthrough
                </h3>
                <p className="text-xs text-[#52525B] leading-relaxed max-w-sm mx-auto">
                  Submit your details below to receive the private 360° spatial walkthrough, dollhouse floor plan, and 4K architectural video tour directly on WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmitDetails} className="space-y-3 pt-1 text-left">
                <div>
                  <input
                    type="text"
                    placeholder="Your Full Name *"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E4DC] bg-[#FAF9F5] text-xs text-[#18181B] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] outline-none"
                  />
                </div>

                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country Code"
                    className="w-24 px-2 py-2.5 rounded-xl border border-[#E8E4DC] bg-[#FAF9F5] text-xs text-[#18181B] focus:border-[#C5A880] outline-none cursor-pointer"
                  >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+65">🇸🇬 +65</option>
                    <option value="+966">🇸🇦 +966</option>
                  </select>

                  <input
                    type="tel"
                    placeholder="WhatsApp Phone Number *"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E8E4DC] bg-[#FAF9F5] text-xs text-[#18181B] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] outline-none"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E4DC] bg-[#FAF9F5] text-xs text-[#18181B] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-3 px-4 rounded-xl gold-gradient-btn text-white text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Me 360° VR Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </form>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#71717A] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Confidential & Direct Private Dispatch</span>
              </div>
            </>
          ) : (
            <div className="space-y-4 py-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  Request Dispatched Successfully
                </h3>
                <p className="text-xs text-[#52525B] leading-relaxed">
                  Our senior advisor has sent the private 360° interactive tour and 4K architectural video presentation directly to your WhatsApp at <span className="font-bold text-[#18181B]">{countryCode} {phone}</span>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  onClick={handleDirectWhatsApp}
                  className="py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Open WhatsApp Conversation</span>
                </button>

                <button
                  onClick={() => setUnlocked(false)}
                  className="py-3 px-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] text-xs font-bold text-[#52525B] hover:text-[#18181B] cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
