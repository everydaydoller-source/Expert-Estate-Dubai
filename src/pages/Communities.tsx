import React, { useState, useEffect } from 'react';
import api from '../api';
import { Community } from '../types';
import { CommunityCard } from '../components/CommunityCard';
import { Building, Sparkles } from 'lucide-react';

export const Communities: React.FC = () => {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommunities = async () => {
      try {
        const res = await api.get('/communities');
        setCommunities(res.data || []);
      } catch (err) {
        console.error('Error fetching communities:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCommunities();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F3EB] border border-[#E8E4DC] text-[#8C6D3F] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Investment Hotspots</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Prime Dubai Communities
          </h1>
          <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
            From iconic beachfront master-developments to thriving downtown commercial epicenters, discover the unique lifestyle and investment metrics of Dubai’s most desirable locations.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-[#C5A880] border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {communities.map((comm) => (
              <CommunityCard key={comm.id} community={comm} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
