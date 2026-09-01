import React, { useState, useEffect } from 'react';
import api from '../api';
import { Developer } from '../types';
import { Plus, Edit2, Trash2, X, Award } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminDevelopers: React.FC = () => {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [editingDev, setEditingDev] = useState<Developer | null | undefined>(undefined);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [logo, setLogo] = useState('');
  const [establishedYear, setEstablishedYear] = useState<number>(1997);
  const [deliveredUnits, setDeliveredUnits] = useState('105,000+');
  const [ongoingProjects, setOngoingProjects] = useState('45+');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchDevs = async () => {
    try {
      const res = await api.get('/developers');
      setDevelopers(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDevs();
  }, []);

  const openForm = (dev?: Developer | null) => {
    if (dev) {
      setEditingDev(dev);
      setName(dev.name);
      setSlug(dev.slug);
      setLogo(dev.logo);
      setEstablishedYear(dev.establishedYear);
      setDeliveredUnits(dev.deliveredUnits);
      setOngoingProjects(dev.ongoingProjects);
      setDescription(dev.description);
    } else {
      setEditingDev(null);
      setName('');
      setSlug('');
      setLogo('');
      setEstablishedYear(2000);
      setDeliveredUnits('25,000+');
      setOngoingProjects('12+');
      setDescription('');
    }
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingDev) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) return;

    setLoading(true);
    try {
      const payload = {
        name,
        slug,
        logo: logo || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
        establishedYear: Number(establishedYear),
        deliveredUnits,
        ongoingProjects,
        description
      };

      if (editingDev?.id) {
        await api.put(`/developers/${editingDev.id}`, payload);
        toast.success('Developer updated');
      } else {
        await api.post('/developers', payload);
        toast.success('Developer added');
      }

      fetchDevs();
      setEditingDev(undefined);
    } catch (err: any) {
      toast.error('Failed to save developer');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this developer?')) return;
    try {
      await api.delete(`/developers/${id}`);
      toast.success('Developer deleted');
      fetchDevs();
    } catch (err) {
      toast.error('Failed to delete developer');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
            Channel Partners
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Master Developers Catalog
          </h1>
        </div>

        <button
          onClick={() => openForm(null)}
          className="py-2.5 px-4 rounded-xl gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Developer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {developers.map((dev) => (
          <div
            key={dev.id}
            className="bg-white border border-[#E8E4DC] rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#FAF9F5] rounded-xl p-2 flex items-center justify-center border border-[#E8E4DC]">
                  <img src={dev.logo} alt={dev.name} referrerPolicy="no-referrer" className="max-h-full max-w-full" />
                </div>
                <span className="text-xs font-bold text-[#8C6D3F]">Est. {dev.establishedYear}</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">{dev.name}</h3>
                <p className="text-xs text-[#52525B] mt-1 line-clamp-3">{dev.description}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8E4DC] flex items-center justify-between text-xs">
              <span className="text-[#52525B]">{dev.deliveredUnits} delivered</span>
              <div className="flex gap-2">
                <button
                  onClick={() => openForm(dev)}
                  className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#8C6D3F] border border-[#E8E4DC] transition cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(dev.id)}
                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editingDev !== undefined && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white border border-[#E8E4DC] rounded-3xl p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E8E4DC] pb-3">
              <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                {editingDev ? 'Edit Developer' : 'Add Developer'}
              </h3>
              <button
                onClick={() => setEditingDev(undefined)}
                className="w-7 h-7 rounded-full bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#18181B] border border-[#E8E4DC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs text-[#52525B]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Developer Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Slug *</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Established Year</label>
                  <input
                    type="number"
                    value={establishedYear}
                    onChange={(e) => setEstablishedYear(Number(e.target.value))}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Delivered Units</label>
                  <input
                    type="text"
                    value={deliveredUnits}
                    onChange={(e) => setDeliveredUnits(e.target.value)}
                    placeholder="100,000+"
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Logo URL *</label>
                <input
                  type="url"
                  required
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Description & Track Record *</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8E4DC]">
                <button
                  type="button"
                  onClick={() => setEditingDev(undefined)}
                  className="py-2 px-4 bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#52525B] border border-[#E8E4DC] rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-2 px-6 gold-gradient-btn text-white rounded-xl font-bold uppercase cursor-pointer shadow-sm disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save Developer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
