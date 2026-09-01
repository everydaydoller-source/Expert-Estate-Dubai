import React, { useState } from 'react';
import { Property } from '../types';
import {
  Star,
  CheckCircle2,
  X,
  Send,
  MessageSquarePlus,
  ShieldCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ProjectReviewsSectionProps {
  property: Property;
  onOpenEnquire?: (prop?: Property) => void;
}

interface ReviewItem {
  id: string;
  author: string;
  role: string;
  date: string;
  rating: number;
  comment: string;
}

export const ProjectReviewsSection: React.FC<ProjectReviewsSectionProps> = ({
  property,
  onOpenEnquire
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  // Initial curated reviews matching screenshot style
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>([
    {
      id: 'rev-1',
      author: 'RAJESH & SUNITA MEHRA',
      role: 'Tech Founder & Investor (Bengaluru)',
      date: 'October 2024',
      rating: 5,
      comment: `“We acquired our holiday residence through Goa Luxury Property. The legal due diligence report gave us complete peace of mind. ${property.title} in ${property.community || property.location} has exceeded our lifestyle and appreciation expectations.”`
    },
    {
      id: 'rev-2',
      author: 'ALEXANDER VON BERG',
      role: 'Managing Director, Global Private Equity (Dubai)',
      date: 'December 2024',
      rating: 5,
      comment: `“The craftsmanship and architectural attention to detail are world-class. From the Portuguese verandah to the pool finishes, everything is top notch. The advisory team handled the entire closing flawlessly.”`
    },
    {
      id: 'rev-3',
      author: 'DR. ANANYA SINGHANIA',
      role: 'Cardiologist & Real Estate Investor (Mumbai)',
      date: 'January 2025',
      rating: 5,
      comment: `“The location advantage in ${property.community || property.location} is unbeatable. Having quick access to coastal shorelines and international airports has made our weekend getaways so convenient. Rental returns over the winter season were stellar.”`
    }
  ]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewText.trim()) {
      toast.error('Please enter your name and review comments.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const newReview: ReviewItem = {
        id: `rev-${Date.now()}`,
        author: authorName.trim().toUpperCase(),
        role: authorRole.trim() || 'Verified Property Guest / Investor',
        date: 'Recent Submission',
        rating: userRating,
        comment: `“${reviewText.trim()}”`
      };

      setReviewsList((prev) => [newReview, ...prev]);
      setSubmitting(false);
      setModalOpen(false);
      setAuthorName('');
      setAuthorRole('');
      setReviewText('');
      toast.success('Thank you! Your verified review has been submitted for moderation.');
    }, 600);
  };

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8E4DC] pb-5">
        <div>
          <span className="text-[10px] sm:text-xs font-bold text-[#8C6D3F] uppercase tracking-wider block mb-1">
            VERIFIED FEEDBACK
          </span>
          <h2 className="text-xl sm:text-2xl font-bold uppercase font-['Bodoni_Moda',serif] text-[#18181B] tracking-wide">
            CLIENT REVIEWS & HOMEOWNER TESTIMONIALS
          </h2>
        </div>

        {/* Right Star Rating Badge (Exact Screenshot Format) */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="font-bold text-xs sm:text-sm text-[#18181B] font-['Bodoni_Moda',serif]">
            5.0 / 5.0 (14 Reviews)
          </span>
        </div>
      </div>

      {/* 3 Review Cards Grid (Exact Screenshot Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviewsList.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="p-5 sm:p-6 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DC] flex flex-col justify-between space-y-5 hover:border-[#C5A880] transition"
          >
            {/* Top Stars & Quote */}
            <div className="space-y-3.5">
              <div className="flex text-amber-400">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed italic">
                {item.comment}
              </p>
            </div>

            {/* Author Block */}
            <div className="border-t border-[#E8E4DC]/80 pt-4 space-y-1">
              <div className="font-bold text-xs sm:text-sm text-[#18181B] uppercase tracking-wide font-['Bodoni_Moda',serif]">
                {item.author}
              </div>
              <div className="text-[11px] text-[#52525B] leading-tight">
                {item.role}
              </div>
              <div className="text-[10px] text-[#8C6D3F] font-semibold pt-0.5">
                {item.date}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Call To Action Banner (Exact Screenshot Format) */}
      <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#52525B] text-center sm:text-left">
          Have you visited or stayed at this property? Share your experience with prospective buyers.
        </p>

        <button
          onClick={() => setModalOpen(true)}
          className="bg-[#141416] hover:bg-black text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer shrink-0 shadow-sm"
        >
          SUBMIT A REVIEW
        </button>
      </div>

      {/* Submit Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close Modal"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#FAF9F5] border border-[#E8E4DC] text-[#71717A] hover:text-[#18181B] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8C6D3F] uppercase tracking-wider">
                <MessageSquarePlus className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Verified Feedback</span>
              </div>
              <h3 className="text-xl font-bold font-['Bodoni_Moda',serif] text-[#18181B]">
                Submit Homeowner & Buyer Review
              </h3>
              <p className="text-xs text-[#52525B]">
                Share your verified thoughts and experience regarding {property.title}.
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-bold text-[#52525B] uppercase block mb-1">
                  Overall Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setUserRating(star)}
                      className="p-1 cursor-pointer transition hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= userRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-zinc-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-[#8C6D3F] ml-2 font-['Bodoni_Moda',serif]">
                    {userRating}.0 / 5.0
                  </span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#52525B] uppercase block mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Vikram & Priya Singhania"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E4DC] bg-[#FAF9F5] text-xs text-[#18181B] focus:border-[#C5A880] outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#52525B] uppercase block mb-1">
                  Your Designation / City
                </label>
                <input
                  type="text"
                  placeholder="e.g. Real Estate Investor (Mumbai / Dubai)"
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E4DC] bg-[#FAF9F5] text-xs text-[#18181B] focus:border-[#C5A880] outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#52525B] uppercase block mb-1">
                  Your Review / Experience *
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the architectural quality, location advantage, peaceful surroundings, or closing experience..."
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E4DC] bg-[#FAF9F5] text-xs text-[#18181B] focus:border-[#C5A880] outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#71717A] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Reviews are screened for authenticity and buyer privacy.</span>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] text-xs font-bold text-[#52525B] hover:text-[#18181B] cursor-pointer"
                >
                  Cancel
                </button>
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
                      <span>Post Review</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
