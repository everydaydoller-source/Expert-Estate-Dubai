import React from 'react';
import { Link } from 'react-router-dom';
import { Community } from '../types';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

interface CommunityCardProps {
  community: Community;
}

export const CommunityCard: React.FC<CommunityCardProps> = ({ community }) => {
  return (
    <Link
      to={`/communities/${community.slug}`}
      className="group relative rounded-2xl overflow-hidden bg-white border border-[#E8E4DC] hover:border-[#C5A880] transition-all duration-500 hover:shadow-xl hover:shadow-[#C5A880]/15 flex flex-col aspect-[4/3] sm:aspect-[16/11]"
    >
      <img
        src={community.coverImage}
        alt={community.name}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-[#18181B]/80 text-[#FAF9F5] border border-[#C5A880]/40 backdrop-blur-md flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-[#C5A880]" />
          {community.avgROI} ROI
        </span>

        <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-white/90 text-[#18181B] border border-[#E8E4DC] backdrop-blur-md shadow-xs">
          {community.propertyCount}+ Projects
        </span>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-3 left-3 right-3 space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white font-['Italiana',serif] group-hover:text-[#FAF9F5] transition tracking-wide">
            {community.name}
          </h3>
          <div className="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center group-hover:bg-[#C5A880] group-hover:text-[#18181B] transition backdrop-blur-sm">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
        <p className="text-xs text-[#FAF9F5]/90 line-clamp-1 font-light">{community.tagline}</p>
        <div className="text-[11px] text-[#FAF9F5] font-semibold pt-0.5 tracking-wide">
          Starting From {community.startingPrice}
        </div>
      </div>
    </Link>
  );
};

