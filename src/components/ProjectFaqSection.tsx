import React, { useState } from 'react';
import { Property } from '../types';
import { HelpCircle, ChevronDown, Sparkles, MessageSquare, Phone } from 'lucide-react';

interface ProjectFaqSectionProps {
  property: Property;
  onOpenEnquire: (prop?: Property) => void;
}

export const ProjectFaqSection: React.FC<ProjectFaqSectionProps> = ({
  property,
  onOpenEnquire
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: `What is the legal status and RERA title registration for ${property.title}?`,
      answer: `${property.title} holds a clear, verified title with official RERA Registration Number ${
        property.reraRegistrationNo || property.reraNumber || 'PRGO03221588'
      }. The project is fully compliant with state real estate regulatory norms, ensuring 100% buyer protection, verified title deeds, and construction escrow standards.`
    },
    {
      question: `What is the expected possession and handover schedule?`,
      answer: `The estate possession status is categorized as "${
        property.possessionTimeline || property.handoverDate || 'Ready to Move'
      }". Buyers can complete key registry formalities for immediate private occupancy or scheduled handover tranches.`
    },
    {
      question: `What are the payment plan options and initial booking token?`,
      answer: `Flexible milestone-linked and escrow-governed payment schedules are available. Typical arrangements include an initial reservation token of 10%, followed by construction or agreement-linked milestones, with the remainder due upon physical key handover and registration.`
    },
    {
      question: `Is this property suitable for high-yield luxury holiday rentals and Airbnb management?`,
      answer: `Yes. Located in ${property.location}, luxury villas and designer residences in this enclave command premium short-term holiday rental tariffs with estimated net rental yields between 8.5% and 12.4% annually. Dedicated professional hospitality and concierge operators can manage end-to-end guest check-ins, housekeeping, and maintenance.`
    },
    {
      question: `What are the power, water, and sustainable infrastructure provisions?`,
      answer: `The property features 100% uninterrupted power backup with synchronized diesel generator and solar hybrid systems, 24/7 pressurized municipal and borehole water filtration, rainwater harvesting, solar water heaters, and subterranean concealed electrical conduits.`
    },
    {
      question: `Are international / NRI investors eligible to purchase this property?`,
      answer: `Yes. Both domestic Indian buyers, Non-Resident Indians (NRIs), and eligible foreign passport holders under FEMA and RBI guidelines can acquire residential freehold titles through standard banking and remittance channels.`
    },
    {
      question: `How can I arrange a private physical viewing or live video walkthrough?`,
      answer: `You can schedule an exclusive confidential walkthrough by clicking "Book Private Viewing" or chatting directly with our senior estate advisor via WhatsApp. Same-day physical site inspections and high-definition video walkthroughs are available upon appointment.`
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8E4DC] pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#8C6D3F]/10 text-[#8C6D3F] border border-[#8C6D3F]/20 flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-[#C5A880]" />
              Buyer FAQ Guide
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Frequently Asked Questions
          </h2>
        </div>
        <p className="text-xs text-[#52525B] max-w-xs sm:text-right">
          Key insights regarding legal ownership, payment terms, and possession.
        </p>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition overflow-hidden ${
                isOpen
                  ? 'border-[#C5A880] bg-[#FAF9F5]'
                  : 'border-[#E8E4DC] bg-white hover:border-[#C5A880]/50'
              }`}
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-sm sm:text-base font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  {faq.question}
                </span>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition ${
                    isOpen
                      ? 'bg-[#C5A880] text-white border-[#C5A880] rotate-180'
                      : 'bg-white text-[#52525B] border-[#E8E4DC]'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-[#52525B] leading-relaxed border-t border-[#E8E4DC]/60 pt-3 font-normal">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions CTA card */}
      <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="text-sm font-bold text-[#18181B]">Have a specific or legal query?</h4>
          <p className="text-xs text-[#52525B]">Our senior real estate legal consultants are on standby to answer your questions.</p>
        </div>
        <button
          onClick={() => onOpenEnquire(property)}
          className="py-2.5 px-5 rounded-xl gold-gradient-btn text-white text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm hover:shadow-md shrink-0"
        >
          Ask an Expert
        </button>
      </div>
    </div>
  );
};
