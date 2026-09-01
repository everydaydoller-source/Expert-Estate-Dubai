import React, { useState, useEffect } from 'react';
import api from '../api';
import { Community } from '../types';
import { Plus, Edit2, Trash2, X, MapPin, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminCommunities: React.FC = () => {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [editingCommunity, setEditingCommunity] = useState<Community | null | undefined>(undefined);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [avgROI, setAvgROI] = useState('8.5% Net');
  const [startingPrice, setStartingPrice] = useState('AED 1.8M');
  const [landmarksInput, setLandmarksInput] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCommunities = async () => {
    try {
      const res = await api.get('/communities');
      setCommunities(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  const openForm = (comm?: Community | null) => {
    if (comm) {
      setEditingCommunity(comm);
      setName(comm.name);
      setSlug(comm.slug);
      setTagline(comm.tagline);
      setDescription(comm.description);
      setCoverImage(comm.coverImage);
      setAvgROI(comm.avgROI);
      setStartingPrice(comm.startingPrice);
      setLandmarksInput(comm.nearbyLandmarks?.join(', ') || '');
    } else {
      setEditingCommunity(null);
      setName('');
      setSlug('');
      setTagline('');
      setDescription('');
      setCoverImage('');
      setAvgROI('8.5% Net');
      setStartingPrice('AED 1.5M');
      setLandmarksInput('');
    }
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingCommunity) {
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
      const landmarks = landmarksInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        name,
        slug,
        tagline,
        description,
        coverImage: coverImage || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
        avgROI,
        startingPrice,
        nearbyLandmarks: landmarks
      };

      if (editingCommunity?.id) {
        await api.put(`/communities/${editingCommunity.id}`, payload);
        toast.success('Community updated');
      } else {
        await api.post('/communities', payload);
        toast.success('Community created');
      }

      fetchCommunities();
      setEditingCommunity(undefined);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to save community');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this community?')) return;
    try {
      await api.delete(`/communities/${id}`);
      toast.success('Community deleted');
      fetchCommunities();
    } catch (err) {
      toast.error('Failed to delete community');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
            Locations
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Community Management
          </h1>
        </div>

        <button
          onClick={() => openForm(null)}
          className="py-2.5 px-4 rounded-xl gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Community</span>
        </button>
      </div>

      {/* Communities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communities.map((comm) => (
          <div
            key={comm.id}
            className="bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden p-5 flex flex-col justify-between space-y-4 shadow-sm"
          >
            <div className="space-y-3">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#FAF9F5] relative border border-[#E8E4DC]">
                <img
                  src={comm.coverImage}
                  alt={comm.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-1 rounded bg-[#18181B]/80 text-[#FAF9F5] text-[10px] font-bold">
                  {comm.avgROI}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">{comm.name}</h3>
                <p className="text-xs text-[#8C6D3F] font-semibold">{comm.tagline}</p>
                <p className="text-xs text-[#52525B] mt-1 line-clamp-2">{comm.description}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8E4DC] flex items-center justify-between">
              <span className="text-xs text-[#52525B]">From {comm.startingPrice}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => openForm(comm)}
                  className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#8C6D3F] border border-[#E8E4DC] transition cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(comm.id)}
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
      {editingCommunity !== undefined && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white border border-[#E8E4DC] rounded-3xl p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E8E4DC] pb-3">
              <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                {editingCommunity ? 'Edit Community' : 'Add Community'}
              </h3>
              <button
                onClick={() => setEditingCommunity(undefined)}
                className="w-7 h-7 rounded-full bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#18181B] border border-[#E8E4DC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs text-[#52525B]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Community Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Tagline</label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Avg ROI Yield</label>
                  <input
                    type="text"
                    value={avgROI}
                    onChange={(e) => setAvgROI(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Cover Image URL *</label>
                <input
                  type="url"
                  required
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Detailed Description *</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Nearby Landmarks (comma-separated)</label>
                <input
                  type="text"
                  value={landmarksInput}
                  onChange={(e) => setLandmarksInput(e.target.value)}
                  placeholder="5 mins to Burj Khalifa, 15 mins to DXB Airport"
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8E4DC]">
                <button
                  type="button"
                  onClick={() => setEditingCommunity(undefined)}
                  className="py-2 px-4 bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#52525B] border border-[#E8E4DC] rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-2 px-6 gold-gradient-btn text-white rounded-xl font-bold uppercase cursor-pointer shadow-sm disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save Community'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
