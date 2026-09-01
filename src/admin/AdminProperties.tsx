import React, { useState, useEffect } from 'react';
import api from '../api';
import { Property, Community, Developer } from '../types';
import { AdminPropertyForm } from './AdminPropertyForm';
import { useCurrency } from '../context/CurrencyContext';
import {
  Building2,
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  Sparkles,
  MapPin
} from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminProperties: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeveloper, setSelectedDeveloper] = useState('All');
  const [editingProperty, setEditingProperty] = useState<Property | null | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const { formatPrice } = useCurrency();

  const fetchData = async () => {
    try {
      const [propsRes, commsRes, devsRes] = await Promise.all([
        api.get('/properties'),
        api.get('/communities'),
        api.get('/developers')
      ]);
      setProperties(propsRes.data || []);
      setCommunities(commsRes.data || []);
      setDevelopers(devsRes.data || []);
    } catch (err) {
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (propId: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this property?')) return;
    try {
      await api.delete(`/properties/${propId}`);
      toast.success('Property removed');
      fetchData();
    } catch (err: any) {
      toast.error('Failed to delete property');
    }
  };

  const filtered = properties.filter((p) => {
    if (selectedDeveloper !== 'All' && p.developer !== selectedDeveloper) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.community.toLowerCase().includes(q) ||
        p.developer.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
            Inventory & Developments
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Property Catalog Management
          </h1>
        </div>

        <button
          onClick={() => setEditingProperty(null)}
          className="py-2.5 px-4 rounded-xl gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition shadow-md shadow-[#C5A880]/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Property</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-[#E8E4DC] rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl pl-9 pr-3 py-2 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none focus:border-[#C5A880]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-[#52525B] whitespace-nowrap">Developer:</span>
          <select
            value={selectedDeveloper}
            onChange={(e) => setSelectedDeveloper(e.target.value)}
            className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3 py-2 text-xs text-[#18181B] outline-none cursor-pointer"
          >
            <option value="All">All Developers</option>
            {developers.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Property List Table */}
      <div className="bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F5] text-[#52525B] uppercase text-[10px] tracking-wider border-b border-[#E8E4DC]">
              <tr>
                <th className="p-4">Project</th>
                <th className="p-4">Developer</th>
                <th className="p-4">Community</th>
                <th className="p-4">Starting Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Handover</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC] text-[#18181B]">
              {filtered.map((prop) => (
                <tr key={prop.id} className="hover:bg-[#FAF9F5]/70 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prop.heroImage || prop.images[0]}
                        alt={prop.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-10 object-cover rounded-lg border border-[#E8E4DC]"
                      />
                      <div>
                        <strong className="text-[#18181B] block font-medium">{prop.title}</strong>
                        <span className="text-[10px] text-[#52525B]">{prop.type} • {prop.bedrooms}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-[#18181B]">{prop.developer}</td>
                  <td className="p-4 text-[#52525B]">{prop.community}</td>
                  <td className="p-4 text-[#8C6D3F] font-bold font-['Bodoni_Moda',serif]">
                    {formatPrice(prop.price)}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                        prop.status === 'Ready'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {prop.status}
                    </span>
                  </td>
                  <td className="p-4 text-[#52525B]">{prop.handoverDate}</td>
                  <td className="p-4 text-right space-x-2">
                    <a
                      href={`/property/${prop.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#52525B] hover:text-[#18181B] border border-[#E8E4DC] inline-flex items-center transition"
                      title="View on site"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => setEditingProperty(prop)}
                      className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#8C6D3F] hover:text-[#18181B] border border-[#E8E4DC] inline-flex items-center transition cursor-pointer"
                      title="Edit Property"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDelete(prop.id)}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 inline-flex items-center transition cursor-pointer"
                      title="Delete Property"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Property Add/Edit Modal */}
      {editingProperty !== undefined && (
        <AdminPropertyForm
          property={editingProperty}
          communities={communities}
          developers={developers}
          onClose={() => setEditingProperty(undefined)}
          onSaved={() => fetchData()}
        />
      )}
    </div>
  );
};
