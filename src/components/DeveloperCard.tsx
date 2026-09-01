import React from 'react';
import { Link } from 'react-router-dom';
import { Developer } from '../types';
import { ArrowRight } from 'lucide-react';

interface DeveloperCardProps {
  developer: Developer;
}

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ developer }) => {
  return (
    <Link
      to={`/developers/${developer.slug}`}
      className="group bg-white border border-[#E8E4DC] hover:border-[#C5A880] rounded-2xl overflow-hidden p-6 transition-all duration-500 hover:shadow-xl hover:shadow-[#C5A880]/15 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] p-2 flex items-center justify-center overflow-hidden">
            <img
              src={developer.logo}
              alt={developer.name}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain filter contrast-125 opacity-90 group-hover:opacity-100 transition"
            />
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#FAF9F5] text-[#8C6D3F] border border-[#E8E4DC]">
            Est. {developer.establishedYear}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#18181B] group-hover:text-[#8C6D3F] transition font-['Italiana',serif] tracking-wide">
          {developer.name}
        </h3>

        <p className="text-xs text-[#52525B] mt-2 line-clamp-3 leading-relaxed font-light">
          {developer.description}
        </p>
      </div>

      <div className="pt-6 mt-6 border-t border-[#E8E4DC] space-y-2">
        <div className="flex items-center justify-between text-xs text-[#52525B]">
          <span className="text-[#71717A]">Delivered Units:</span>
          <span className="font-semibold text-[#18181B]">{developer.deliveredUnits}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-[#52525B]">
          <span className="text-[#71717A]">Active Pipeline:</span>
          <span className="font-semibold text-[#8C6D3F]">{developer.ongoingProjects}</span>
        </div>

        <div className="pt-2 flex items-center gap-1 text-xs font-bold text-[#8C6D3F] group-hover:translate-x-1 transition-transform">
          <span>Explore Portfolio</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
};

