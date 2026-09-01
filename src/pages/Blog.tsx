import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { BlogPost } from '../types';
import { Search, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/blog');
        setPosts(res.data || []);
      } catch (err) {
        console.error('Error fetching blog posts:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const categories = ['All', 'Market Trends', 'Investment Guide', 'Golden Visa', 'Off-Plan Advice'];

  const filtered = posts.filter((p) => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F3EB] border border-[#E8E4DC] text-[#8C6D3F] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Dubai Real Estate Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Market Insights & Investment Guides
          </h1>
          <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
            Authoritative analysis on Dubai property laws, Golden Visa regulations, price forecasts, and off-plan milestone strategies written by licensed RERA brokers.
          </p>
        </div>

        {/* Search & Categories Bar */}
        <div className="bg-white border border-[#E8E4DC] rounded-2xl p-4 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'gold-gradient-btn font-bold text-white shadow-sm'
                    : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl pl-9 pr-3 py-2 text-xs text-[#18181B] outline-none focus:border-[#C5A880]"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-[#C5A880] border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-[#52525B] text-xs">
            No articles found matching your query.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white border border-[#E8E4DC] hover:border-[#C5A880] rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#C5A880]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#FAF9F5] relative">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-white/90 text-[#8C6D3F] border border-[#E8E4DC] backdrop-blur-md shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-[#52525B]">
                      <span>{post.publishedAt}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold text-[#18181B] group-hover:text-[#8C6D3F] transition font-['Bodoni_Moda',serif] line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-xs text-[#52525B] line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-[#E8E4DC] mt-4 pt-4 text-xs font-semibold text-[#8C6D3F]">
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#C5A880]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
