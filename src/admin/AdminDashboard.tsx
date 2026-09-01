import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { Lead } from '../types';
import {
  Inbox,
  TrendingUp,
  Building2,
  BookOpen,
  Users,
  Clock,
  CheckCircle2,
  PhoneCall,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get('/stats/dashboard');
      setStats(res.data);
      setRecentLeads(res.data?.recentLeads || []);
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      await api.patch(`/leads/${leadId}/status`, { status: newStatus });
      toast.success(`Lead status updated to ${newStatus}`);
      fetchStats();
    } catch (err: any) {
      toast.error('Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
            Executive Summary
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Luxury Dubai Estate Performance Overview
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/leads"
            className="py-2.5 px-4 rounded-xl gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition shadow-md shadow-[#C5A880]/20"
          >
            <Inbox className="w-4 h-4" />
            <span>Open Leads CRM ({stats?.totalLeads || 0})</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total Leads */}
        <div className="p-6 bg-white border border-[#E8E4DC] rounded-2xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B]">Total Leads Captured</span>
            <div className="w-8 h-8 rounded-lg bg-[#F7F3EB] text-[#8C6D3F] border border-[#E8E4DC] flex items-center justify-center">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              {stats?.totalLeads || 0}
            </span>
            <span className="text-xs text-emerald-600 font-semibold">+{stats?.todayLeads || 0} Today</span>
          </div>
        </div>

        {/* This Month Leads */}
        <div className="p-6 bg-white border border-[#E8E4DC] rounded-2xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B]">This Month's Inquiries</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              {stats?.monthLeads || 0}
            </span>
            <span className="text-xs text-[#52525B]">Current Cycle</span>
          </div>
        </div>

        {/* Live Properties */}
        <div className="p-6 bg-white border border-[#E8E4DC] rounded-2xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B]">Active Properties</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              {stats?.totalProperties || 0}
            </span>
            <span className="text-xs text-[#52525B]">Live Inventory</span>
          </div>
        </div>

        {/* Published Articles */}
        <div className="p-6 bg-white border border-[#E8E4DC] rounded-2xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B]">Market Insights</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
              {stats?.totalBlogPosts || 0}
            </span>
            <span className="text-xs text-[#52525B]">Published Guides</span>
          </div>
        </div>
      </div>

      {/* Leads Breakdown (Status & Source) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads By Status */}
        <div className="p-6 bg-white border border-[#E8E4DC] rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-[#18181B] uppercase tracking-wider font-['Bodoni_Moda',serif]">
            Lead Status Pipeline
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(stats?.leadsByStatus || {}).map(([st, count]: any) => (
              <div key={st} className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E8E4DC]">
                <span className="text-xs text-[#52525B] block">{st}</span>
                <span className="text-xl font-bold text-[#8C6D3F] font-['Bodoni_Moda',serif]">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Leads By Source */}
        <div className="p-6 bg-white border border-[#E8E4DC] rounded-2xl space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-[#18181B] uppercase tracking-wider font-['Bodoni_Moda',serif]">
            Top Acquisition Channels
          </h3>
          <div className="space-y-2">
            {Object.entries(stats?.leadsBySource || {}).map(([src, count]: any) => (
              <div
                key={src}
                className="flex items-center justify-between p-2.5 bg-[#FAF9F5] rounded-xl border border-[#E8E4DC] text-xs"
              >
                <span className="text-[#18181B] font-medium truncate max-w-xs">{src}</span>
                <span className="font-bold text-[#8C6D3F]">{count} Leads</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Leads Feed */}
      <div className="bg-white border border-[#E8E4DC] rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#18181B] uppercase tracking-wider font-['Bodoni_Moda',serif]">
            Recent Inquiries Feed
          </h3>
          <Link
            to="/admin/leads"
            className="text-xs text-[#8C6D3F] font-bold hover:underline flex items-center gap-1"
          >
            <span>View All Leads</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#C5A880]" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F5] text-[#52525B] uppercase text-[10px] tracking-wider border-b border-[#E8E4DC]">
              <tr>
                <th className="p-3">Client</th>
                <th className="p-3">Phone / WhatsApp</th>
                <th className="p-3">Interest / Budget</th>
                <th className="p-3">Status</th>
                <th className="p-3">Captured</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC] text-[#18181B]">
              {recentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-[#FAF9F5]/70 transition">
                  <td className="p-3">
                    <strong className="text-[#18181B] block font-semibold">{lead.name}</strong>
                    <span className="text-[11px] text-[#52525B]">{lead.email}</span>
                  </td>
                  <td className="p-3 font-mono text-[#52525B]">
                    {lead.countryCode} {lead.phone}
                  </td>
                  <td className="p-3">
                    <span className="text-[#8C6D3F] font-semibold block">{lead.interestedIn}</span>
                    <span className="text-[10px] text-[#52525B]">{lead.budget}</span>
                  </td>
                  <td className="p-3">
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-bold outline-none cursor-pointer border ${
                        lead.status === 'New'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : lead.status === 'Contacted'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : lead.status === 'Qualified'
                          ? 'bg-purple-50 text-purple-700 border-purple-200'
                          : lead.status === 'Closed'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-red-50 text-red-700 border-red-200'
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Closed">Closed</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </td>
                  <td className="p-3 text-[11px] text-[#52525B]">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-right">
                    <a
                      href={`https://wa.me/${lead.countryCode.replace('+', '')}${lead.phone}?text=Hello%20${encodeURIComponent(
                        lead.name
                      )}%2C%20this%20is%20PropZilla%20Real%20Estate%20Dubai.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white inline-flex items-center transition border border-emerald-200"
                      title="Open WhatsApp"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
