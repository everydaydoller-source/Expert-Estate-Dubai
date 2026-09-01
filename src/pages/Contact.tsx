import React from 'react';
import { LeadForm } from '../components/LeadForm';
import { MapPin, Phone, Mail, MessageSquare, Clock, ShieldCheck } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F3EB] border border-[#E8E4DC] text-[#8C6D3F] text-xs font-bold tracking-widest uppercase">
            <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Connect with Advisors</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Visit Our Dubai Headquarters
          </h1>
          <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
            Our private wealth advisors are available for in-person meetings at our Business Bay offices or virtual consultations via Zoom/Google Meet.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E8E4DC] rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                Direct Contacts & Location
              </h3>

              <div className="space-y-4 text-xs text-[#52525B]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#18181B]">Office Address</strong>
                    <span>Suite 1804, The Binary Tower, Marasi Drive, Business Bay, Dubai, UAE</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#18181B]">Direct Phone Lines</strong>
                    <span>+971 4 582 9900 / +971 50 892 7722</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#18181B]">Official Inquiries</strong>
                    <span>contact@luxurydubaiestate.com / vip@luxurydubaiestate.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#18181B]">Working Hours</strong>
                    <span>Monday – Saturday: 9:00 AM – 7:00 PM (GST)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Mock/Embed */}
            <div className="bg-white border border-[#E8E4DC] rounded-2xl p-4 overflow-hidden space-y-2 shadow-sm">
              <span className="text-xs font-bold text-[#18181B] block font-['Bodoni_Moda',serif]">Business Bay, Dubai Map</span>
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#FAF9F5] border border-[#E8E4DC]">
                <iframe
                  title="Dubai Business Bay Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1785501869814!2d55.27078287538287!3d25.197197077712396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f682def29b49b%3A0x6d8591ef5220c822!2sBusiness%20Bay%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-6">
            <LeadForm
              source="Contact Page Enquiry"
              title="Schedule a Private Consultation"
              subtitle="Connect directly with our senior investment desk."
              buttonText="Send Direct Message"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
