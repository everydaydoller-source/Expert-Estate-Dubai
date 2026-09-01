import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { BlogPost } from '../types';
import { LeadForm } from '../components/LeadForm';
import { Calendar, User, Clock, ChevronRight, Share2, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/blog/${slug}`);
        setPost(res.data);
      } catch (err) {
        console.error('Error fetching blog post:', err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPost();
      window.scrollTo(0, 0);
    }
  }, [slug]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post?.title,
        text: post?.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Article link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#C5A880] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] flex items-center justify-center p-4">
        <div className="text-center space-y-4 bg-white border border-[#E8E4DC] p-8 rounded-3xl shadow-sm">
          <h2 className="text-2xl font-bold font-['Bodoni_Moda',serif]">Article Not Found</h2>
          <Link to="/blog" className="text-[#8C6D3F] font-bold underline">
            Return to Insights
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#52525B] mb-6 font-medium">
          <Link to="/" className="hover:text-[#8C6D3F]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
          <Link to="/blog" className="hover:text-[#8C6D3F]">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
          <span className="text-[#8C6D3F] font-semibold truncate">{post.title}</span>
        </div>

        {/* Header */}
        <div className="space-y-4 mb-8">
          <span className="px-3 py-1 rounded-md text-xs font-bold gold-gradient-btn text-white uppercase tracking-wider inline-block">
            {post.category}
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] font-['Bodoni_Moda',serif] leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-[#E8E4DC] text-xs text-[#52525B]">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-[#18181B] font-medium">
                {typeof post.author === 'object' && post.author?.avatar ? (
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 rounded-full object-cover border border-[#C5A880]/50"
                  />
                ) : (
                  <User className="w-4 h-4 text-[#C5A880]" />
                )}
                <span>
                  {typeof post.author === 'object' ? post.author?.name || 'Research Team' : post.author}
                </span>
                {typeof post.author === 'object' && post.author?.role && (
                  <span className="text-[#71717A] text-[11px] hidden sm:inline">
                    • {post.author.role}
                  </span>
                )}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#C5A880]" />
                {post.publishedAt}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#C5A880]" />
                {post.readTime}
              </span>
            </div>

            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-xs font-bold text-[#8C6D3F] hover:text-[#18181B] transition cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Article</span>
            </button>
          </div>
        </div>

        {/* Featured Image */}
        <div className="aspect-[16/9] rounded-3xl overflow-hidden mb-10 bg-white border border-[#E8E4DC] shadow-sm">
          <img
            src={post.coverImage}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="bg-white border border-[#E8E4DC] rounded-3xl p-8 sm:p-10 shadow-sm space-y-6 text-sm sm:text-base text-[#52525B] leading-relaxed">
          {post.content.split('\n\n').map((para, i) => (
            <p key={i} className="whitespace-pre-line">
              {para}
            </p>
          ))}
        </div>

        {/* Inline Lead Capture Box */}
        <div className="mt-14 pt-8 border-t border-[#E8E4DC]">
          <LeadForm
            source={`Blog Lead: ${post.title}`}
            title="Speak with a Dubai Real Estate Consultant"
            subtitle="Get tailored advice on 0% tax structures, off-plan payment plans, and Golden Visa properties."
            buttonText="Request Private Consultation"
          />
        </div>
      </div>
    </div>
  );
};
