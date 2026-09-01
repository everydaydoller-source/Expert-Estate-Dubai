import React, { useState, useEffect } from 'react';
import api from '../api';
import { Settings, ShieldCheck, Phone, Mail, MapPin, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState<any>({
    siteName: 'Luxury Dubai Estate',
    tagline: 'Dubai Luxury Real Estate & Master Developer Channel Partner',
    phone: '+971 4 582 9900',
    whatsapp: '+971 50 892 7722',
    email: 'contact@luxurydubaiestate.com',
    address: 'Suite 1804, The Binary Tower, Marasi Drive, Business Bay, Dubai, UAE',
    reraORN: 'ORN #24890',
    dldLicense: 'DLD-104992',
    facebook: 'https://facebook.com/luxurydubaiestate',
    instagram: 'https://instagram.com/luxurydubaiestate',
    linkedin: 'https://linkedin.com/company/luxurydubaiestate',
    youtube: 'https://youtube.com/@luxurydubaiestate'
  });
  const [loading, setLoading] = useState(false);

  const fetchSettings = async () => {
    try {
      const res = await api.get('/settings');
      if (res.data) setSettings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (field: string, val: string) => {
    setSettings((prev: any) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put('/settings', settings);
      toast.success('Agency settings updated');
    } catch (err: any) {
      toast.error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
          Configuration & Compliance
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
          Agency & Contact Settings
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 space-y-6 text-xs text-[#52525B] shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-[#18181B] mb-1">Company / Brand Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => handleChange('siteName', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#18181B] mb-1">Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => handleChange('tagline', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#18181B] mb-1">Contact Phone</label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#18181B] mb-1">Official WhatsApp</label>
            <input
              type="text"
              value={settings.whatsapp}
              onChange={(e) => handleChange('whatsapp', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#18181B] mb-1">Support / Inquiries Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#18181B] mb-1">Office Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#18181B] mb-1">RERA ORN Registration #</label>
            <input
              type="text"
              value={settings.reraORN}
              onChange={(e) => handleChange('reraORN', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#8C6D3F] font-mono font-bold outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#18181B] mb-1">DLD License Number</label>
            <input
              type="text"
              value={settings.dldLicense}
              onChange={(e) => handleChange('dldLicense', e.target.value)}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#8C6D3F] font-mono font-bold outline-none focus:border-[#C5A880]"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#E8E4DC]">
          <h3 className="text-sm font-bold text-[#18181B] font-['Bodoni_Moda',serif] mb-3">Social Media URLs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#18181B] mb-1">Instagram URL</label>
              <input
                type="url"
                value={settings.instagram}
                onChange={(e) => handleChange('instagram', e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#18181B] mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={settings.linkedin}
                onChange={(e) => handleChange('linkedin', e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#18181B] mb-1">YouTube URL</label>
              <input
                type="url"
                value={settings.youtube}
                onChange={(e) => handleChange('youtube', e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#18181B] mb-1">Facebook URL</label>
              <input
                type="url"
                value={settings.facebook}
                onChange={(e) => handleChange('facebook', e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E8E4DC] flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="py-3 px-8 rounded-xl gold-gradient-btn text-white font-bold uppercase tracking-wider transition cursor-pointer shadow-sm disabled:opacity-50"
          >
            {loading ? 'Saving Changes...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};
