import React, { useState, useEffect } from 'react';
import api from '../api';
import { Developer } from '../types';
import { DeveloperCard } from '../components/DeveloperCard';
import { Award, ShieldCheck } from 'lucide-react';

export const Developers: React.FC = () => {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDevelopers = async () => {
      try {
        const res = await api.get('/developers');
        setDevelopers(res.data || []);
      } catch (err) {
        console.error('Error fetching developers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDevelopers();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Institutional Trust & Quality
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white font-['Playfair_Display',serif]">
            Dubai Master Developers
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
            Luxury Dubai Estate is an official tier-1 authorized channel partner with Dubai’s top-tier real estate developers, securing direct access to VIP pre-launch allocations, exclusive floor plans, and priority unit selection.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {developers.map((dev) => (
              <DeveloperCard key={dev.id} developer={dev} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
