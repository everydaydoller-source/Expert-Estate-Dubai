import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { Community, Property } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { LeadForm } from '../components/LeadForm';
import { MapPin, TrendingUp, Sparkles, CheckCircle2, ChevronRight, Building } from 'lucide-react';

interface CommunityDetailProps {
  onOpenEnquire: (prop?: Property) => void;
}

export const CommunityDetail: React.FC<CommunityDetailProps> = ({ onOpenEnquire }) => {
  const { slug } = useParams<{ slug: string }>();
  const [community, setCommunity] = useState<Community | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const commRes = await api.get(`/communities/${slug}`);
        setCommunity(commRes.data);

        // Fetch properties in this community
        const propsRes = await api.get('/properties');
        const commProps = (propsRes.data || []).filter(
          (p: Property) => p.community?.toLowerCase() === commRes.data?.name?.toLowerCase()
        );
        setProperties(commProps);
      } catch (err) {
        console.error('Error fetching community details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchData();
      window.scrollTo(0, 0);
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#C5A880] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!community) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] flex items-center justify-center p-4">
        <div className="text-center space-y-4 bg-white border border-[#E8E4DC] p-8 rounded-3xl shadow-sm">
          <h2 className="text-2xl font-bold font-['Bodoni_Moda',serif]">Community Not Found</h2>
          <Link to="/communities" className="text-[#8C6D3F] font-bold underline">
            Back to Communities
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-24 pb-20">
      {/* Community Hero */}
      <div className="relative aspect-[21/9] min-h-[380px] overflow-hidden bg-[#18181B]">
        <img
          src={community.coverImage}
          alt={community.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover filter brightness-[0.45]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/90 via-[#18181B]/40 to-transparent" />
        <div className="absolute bottom-10 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center gap-2 text-xs text-[#C5A880]">
            <Link to="/communities" className="hover:underline text-[#F7F3EB]">Communities</Link>
            <ChevronRight className="w-3 h-3 text-[#A1A1AA]" />
            <span className="text-[#C5A880] font-semibold">{community.name}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-['Bodoni_Moda',serif]">
            {community.name}
          </h1>
          <p className="text-sm sm:text-base text-[#F4F1EA] max-w-2xl">
            {community.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-md text-xs font-bold gold-gradient-btn text-white">
              Avg ROI: {community.avgROI}
            </span>
            <span className="px-3 py-1 rounded-md text-xs font-semibold bg-white/10 backdrop-blur-md text-white border border-white/20">
              From {community.startingPrice}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 bg-white border border-[#E8E4DC] rounded-2xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif] border-b border-[#E8E4DC] pb-3">
                About {community.name}
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed whitespace-pre-line">
                {community.description}
              </p>
            </div>

            {/* Nearby Highlights */}
            {community.nearbyLandmarks && community.nearbyLandmarks.length > 0 && (
              <div className="space-y-4 bg-white border border-[#E8E4DC] rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif] border-b border-[#E8E4DC] pb-3">
                  Key Location Landmarks & Distances
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {community.nearbyLandmarks.map((mark, i) => (
                    <div
                      key={i}
                      className="p-3 bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl flex items-center gap-2.5 text-xs text-[#18181B]"
                    >
                      <MapPin className="w-4 h-4 text-[#C5A880] shrink-0" />
                      <span className="font-medium">{mark}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Properties in this Community */}
            <div className="space-y-6 pt-6 border-t border-[#E8E4DC]">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  Properties in {community.name} ({properties.length})
                </h2>
              </div>

              {properties.length === 0 ? (
                <div className="bg-white border border-[#E8E4DC] rounded-2xl p-8 text-center text-[#52525B] text-xs shadow-sm">
                  New project launches in this area are coming soon. Register interest to get first allocation.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {properties.map((p) => (
                    <PropertyCard
                      key={p.id}
                      property={p}
                      onEnquire={(item) => onOpenEnquire(item)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Sidebar Form */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <LeadForm
                source={`Community Page: ${community.name}`}
                title={`Invest in ${community.name}`}
                subtitle="Get direct access to upcoming off-plan project launches and resale listings."
                buttonText="Get Community Investment Deck"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
