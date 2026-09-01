import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { Developer, Property } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { LeadForm } from '../components/LeadForm';
import { Award, Building, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

interface DeveloperDetailProps {
  onOpenEnquire: (prop?: Property) => void;
}

export const DeveloperDetail: React.FC<DeveloperDetailProps> = ({ onOpenEnquire }) => {
  const { slug } = useParams<{ slug: string }>();
  const [developer, setDeveloper] = useState<Developer | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const devRes = await api.get(`/developers/${slug}`);
        setDeveloper(devRes.data);

        // Fetch properties by this developer
        const propsRes = await api.get('/properties');
        const devProps = (propsRes.data || []).filter(
          (p: Property) => p.developer?.toLowerCase() === devRes.data?.name?.toLowerCase()
        );
        setProperties(devProps);
      } catch (err) {
        console.error('Error fetching developer details:', err);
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

  if (!developer) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] flex items-center justify-center p-4">
        <div className="text-center space-y-4 bg-white border border-[#E8E4DC] p-8 rounded-3xl shadow-sm">
          <h2 className="text-2xl font-bold font-['Bodoni_Moda',serif]">Developer Not Found</h2>
          <Link to="/properties" className="text-[#8C6D3F] font-bold underline">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-[#52525B] mb-6 font-medium">
          <Link to="/" className="hover:text-[#8C6D3F]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
          <Link to="/properties" className="hover:text-[#8C6D3F]">Developers</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
          <span className="text-[#8C6D3F] font-semibold">{developer.name}</span>
        </div>

        {/* Developer Profile Header Card */}
        <div className="bg-white border border-[#E8E4DC] rounded-3xl p-8 sm:p-10 mb-12 shadow-sm">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-[#FAF9F5] rounded-2xl border border-[#E8E4DC] p-3 flex items-center justify-center">
                <img
                  src={developer.logo}
                  alt={developer.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-wider">
                  Established {developer.establishedYear}
                </span>
                <h1 className="text-2xl sm:text-4xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  {developer.name}
                </h1>
                <p className="text-xs text-[#52525B]">
                  Authorized Master Channel Partner with Luxury Dubai Estate
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              <div className="p-4 bg-[#FAF9F5] rounded-xl border border-[#E8E4DC] text-center">
                <span className="block text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  {developer.deliveredUnits}
                </span>
                <span className="text-[10px] text-[#52525B] uppercase font-semibold">Delivered Units</span>
              </div>
              <div className="p-4 bg-[#FAF9F5] rounded-xl border border-[#E8E4DC] text-center">
                <span className="block text-lg font-bold text-[#8C6D3F] font-['Bodoni_Moda',serif]">
                  {developer.ongoingProjects}
                </span>
                <span className="text-[10px] text-[#52525B] uppercase font-semibold">Under Construction</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#E8E4DC]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#18181B] mb-2 font-['Bodoni_Moda',serif]">
              Company Overview & Track Record
            </h3>
            <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed whitespace-pre-line">
              {developer.description}
            </p>
          </div>
        </div>

        {/* Projects by this Developer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
              <h2 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                Active Launches by {developer.name} ({properties.length})
              </h2>
            </div>

            {properties.length === 0 ? (
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-8 text-center text-[#52525B] text-xs shadow-sm">
                New project launches by {developer.name} are coming soon. Register VIP interest to be notified first.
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

          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <LeadForm
                source={`Developer Page: ${developer.name}`}
                title={`VIP Interest in ${developer.name}`}
                subtitle="Direct developer pricing, private allocations, and fast-track booking."
                buttonText="Request Developer Catalog"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
