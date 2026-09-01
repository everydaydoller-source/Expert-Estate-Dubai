import React, { useState, useEffect } from 'react';
import api from '../api';
import { Lead } from '../types';
import {
  Inbox,
  Search,
  Download,
  Filter,
  MessageSquare,
  Phone,
  Mail,
  User,
  Calendar,
  X,
  Plus,
  Trash2,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminLeads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedSource, setSelectedSource] = useState('All');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    try {
      const res = await api.get('/leads');
      setLeads(res.data || []);
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusUpdate = async (leadId: string, newStatus: string) => {
    try {
      await api.patch(`/leads/${leadId}/status`, { status: newStatus });
      toast.success(`Status set to ${newStatus}`);
      fetchLeads();
      if (selectedLead && selectedLead.id === leadId) {
        setSelectedLead({ ...selectedLead, status: newStatus as any });
      }
    } catch (err: any) {
      toast.error('Failed to update status');
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNote.trim()) return;

    try {
      const res = await api.post(`/leads/${selectedLead.id}/notes`, { note: newNote.trim() });
      toast.success('Note added');
      setSelectedLead(res.data.lead);
      setNewNote('');
      fetchLeads();
    } catch (err: any) {
      toast.error('Failed to add note');
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this lead?')) return;

    try {
      await api.delete(`/leads/${leadId}`);
      toast.success('Lead deleted');
      if (selectedLead?.id === leadId) setSelectedLead(null);
      fetchLeads();
    } catch (err: any) {
      toast.error('Failed to delete lead');
    }
  };

  const exportCSV = () => {
    if (leads.length === 0) {
      toast.error('No leads to export');
      return;
    }

    const headers = ['ID,Name,Email,CountryCode,Phone,Interest,Budget,Source,Property,Status,Date,Notes'];
    const rows = leads.map((l) =>
      [
        l.id,
        `"${l.name}"`,
        `"${l.email}"`,
        `"${l.countryCode}"`,
        `"${l.phone}"`,
        `"${l.interestedIn}"`,
        `"${l.budget}"`,
        `"${l.source}"`,
        `"${l.propertyTitle || ''}"`,
        `"${l.status}"`,
        `"${new Date(l.createdAt).toLocaleString()}"`,
        `"${(l.notes || []).map((n) => n.text).join(' | ')}"`
      ].join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + headers.concat(rows).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `propzilla_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Leads exported to CSV');
  };

  const sources = Array.from(new Set(leads.map((l) => l.source).filter(Boolean)));

  const filtered = leads.filter((l) => {
    if (selectedStatus !== 'All' && l.status !== selectedStatus) return false;
    if (selectedSource !== 'All' && l.source !== selectedSource) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = l.name.toLowerCase().includes(q);
      const matchEmail = l.email.toLowerCase().includes(q);
      const matchPhone = l.phone.toLowerCase().includes(q);
      const matchProp = (l.propertyTitle || '').toLowerCase().includes(q);
      return matchName || matchEmail || matchPhone || matchProp;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
            CRM Central Desk
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Leads & Investor Inquiries
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF9F5] text-[#8C6D3F] border border-[#E8E4DC] text-xs font-bold flex items-center gap-2 transition cursor-pointer shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-[#E8E4DC] rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads by name, email, phone..."
            className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl pl-10 pr-3 py-2 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none focus:border-[#C5A880]"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3 py-2 text-xs text-[#8C6D3F] font-semibold outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Closed">Closed</option>
            <option value="Lost">Lost</option>
          </select>

          {/* Source Filter */}
          <select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
            className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3 py-2 text-xs text-[#18181B] outline-none cursor-pointer max-w-xs truncate"
          >
            <option value="All">All Lead Sources</option>
            {sources.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F5] text-[#52525B] uppercase text-[10px] tracking-wider border-b border-[#E8E4DC]">
              <tr>
                <th className="p-4">Client Name</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Interest & Budget</th>
                <th className="p-4">Inquiry Source</th>
                <th className="p-4">Status</th>
                <th className="p-4">Captured</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC] text-[#18181B]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#52525B]">
                    No leads found matching criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#FAF9F5]/70 transition">
                    <td className="p-4">
                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="text-left font-bold text-[#18181B] hover:text-[#8C6D3F] transition cursor-pointer"
                      >
                        {lead.name}
                      </button>
                      <span className="text-[11px] text-[#52525B] block">{lead.email}</span>
                    </td>
                    <td className="p-4 font-mono text-[#52525B]">
                      {lead.countryCode} {lead.phone}
                    </td>
                    <td className="p-4">
                      <span className="text-[#8C6D3F] font-semibold block">{lead.interestedIn}</span>
                      <span className="text-[10px] text-[#52525B]">{lead.budget}</span>
                    </td>
                    <td className="p-4 text-[11px] text-[#52525B] truncate max-w-xs">
                      {lead.propertyTitle ? (
                        <span className="text-[#18181B] font-medium">{lead.propertyTitle}</span>
                      ) : (
                        lead.source
                      )}
                    </td>
                    <td className="p-4">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold outline-none cursor-pointer border ${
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
                    <td className="p-4 text-[11px] text-[#52525B]">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <a
                        href={`https://wa.me/${lead.countryCode.replace('+', '')}${lead.phone}?text=Hello%20${encodeURIComponent(
                          lead.name
                        )}%2C%20this%20is%20PropZilla%20Real%20Estate%20Dubai.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white inline-flex items-center transition border border-emerald-200"
                        title="Chat on WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </a>

                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#18181B] border border-[#E8E4DC] inline-flex items-center transition cursor-pointer"
                        title="View Details & Notes"
                      >
                        <User className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteLead(lead.id)}
                        className="p-2 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 inline-flex items-center transition cursor-pointer"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Details & Notes Drawer Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white border border-[#E8E4DC] rounded-3xl p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-4">
              <div>
                <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-wider">
                  Lead Profile
                </span>
                <h3 className="text-xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                  {selectedLead.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="w-8 h-8 rounded-full bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#18181B] border border-[#E8E4DC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-[#FAF9F5] p-4 rounded-2xl border border-[#E8E4DC]">
              <div>
                <span className="text-[#52525B] block">Email:</span>
                <a href={`mailto:${selectedLead.email}`} className="text-[#8C6D3F] font-semibold underline truncate block">
                  {selectedLead.email}
                </a>
              </div>
              <div>
                <span className="text-[#52525B] block">Phone:</span>
                <span className="text-[#18181B] font-mono font-medium">{selectedLead.countryCode} {selectedLead.phone}</span>
              </div>
              <div>
                <span className="text-[#52525B] block">Interest:</span>
                <span className="text-[#18181B] font-semibold">{selectedLead.interestedIn}</span>
              </div>
              <div>
                <span className="text-[#52525B] block">Budget:</span>
                <span className="text-[#18181B] font-semibold">{selectedLead.budget}</span>
              </div>
              <div>
                <span className="text-[#52525B] block">Source:</span>
                <span className="text-[#52525B]">{selectedLead.source}</span>
              </div>
              <div>
                <span className="text-[#52525B] block">Captured:</span>
                <span className="text-[#52525B]">{new Date(selectedLead.createdAt).toLocaleString()}</span>
              </div>
            </div>

            {selectedLead.message && (
              <div className="p-4 bg-[#FAF9F5] rounded-2xl border border-[#E8E4DC] text-xs">
                <span className="text-[#52525B] block font-semibold mb-1">User Message / Requirement:</span>
                <p className="text-[#18181B]">{selectedLead.message}</p>
              </div>
            )}

            {/* Notes History */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#18181B]">
                Advisor Notes History
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {(!selectedLead.notes || selectedLead.notes.length === 0) ? (
                  <p className="text-xs text-[#52525B] italic">No notes logged yet.</p>
                ) : (
                  selectedLead.notes.map((note) => (
                    <div key={note.id} className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E8E4DC] text-xs space-y-1">
                      <div className="flex justify-between text-[10px] text-[#52525B]">
                        <strong className="text-[#8C6D3F]">{note.author}</strong>
                        <span>{new Date(note.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="text-[#18181B]">{note.text}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Note Form */}
              <form onSubmit={handleAddNote} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add note e.g. Called client, interested in 2BR Sobha..."
                  className="flex-1 bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3 py-2 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none focus:border-[#C5A880]"
                />
                <button
                  type="submit"
                  className="py-2 px-4 rounded-xl gold-gradient-btn text-white font-bold text-xs cursor-pointer shadow-sm"
                >
                  Add Note
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
