import React, { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { User, Shield, Plus, Trash2, X, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminUsers: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'editor'>('editor');
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;

    setLoading(true);
    try {
      await api.post('/users', { name, email, password, role });
      toast.success('New user account created');
      fetchUsers();
      setShowAddModal(false);
      setName('');
      setEmail('');
      setPassword('');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (id === currentUser?.id) {
      toast.error('You cannot delete your own logged in account');
      return;
    }
    if (!window.confirm('Delete this user account?')) return;

    try {
      await api.delete(`/users/${id}`);
      toast.success('User removed');
      fetchUsers();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to delete user');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
            Security & Team
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Role-Based User Accounts
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="py-2.5 px-4 rounded-xl gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Team Member</span>
        </button>
      </div>

      <div className="bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F5] text-[#52525B] uppercase text-[10px] tracking-wider border-b border-[#E8E4DC]">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Created Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC] text-[#52525B]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#FAF9F5]/70 transition">
                  <td className="p-4">
                    <strong className="text-[#18181B] block font-medium">{u.name}</strong>
                  </td>
                  <td className="p-4 text-[#52525B] font-mono">{u.email}</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        u.role === 'admin'
                          ? 'bg-[#FAF9F5] text-[#8C6D3F] border border-[#E8E4DC]'
                          : 'bg-[#F0F4F8] text-[#335C67] border border-[#D5E1E8]'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 text-[#52525B]">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    {u.id !== currentUser?.id && (
                      <button
                        onClick={() => handleDeleteUser(u.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 transition cursor-pointer"
                        title="Delete User"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#E8E4DC] rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E8E4DC] pb-3">
              <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                Create User Account
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-7 h-7 rounded-full bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#18181B] border border-[#E8E4DC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-4 text-xs text-[#52525B]">
              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rashid Al Maktoum"
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="advisor@propzilla.ae"
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Password *</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Access Role *</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                >
                  <option value="editor">Editor (Properties, Blogs, Communities)</option>
                  <option value="admin">Administrator (Full Access & User Management)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8E4DC]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="py-2 px-4 bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#52525B] border border-[#E8E4DC] rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-2 px-6 gold-gradient-btn text-white rounded-xl font-bold uppercase cursor-pointer shadow-sm disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
