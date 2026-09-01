import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Building2, Lock, Mail, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/admin';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate(from, { replace: true });
    }
  };

  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#E8E4DC] rounded-3xl p-8 shadow-xl space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl gold-gradient-btn flex items-center justify-center text-white font-bold mx-auto shadow-md shadow-[#C5A880]/20">
            <Building2 className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Luxury Dubai Estate CMS Portal
          </h1>
          <p className="text-xs text-[#52525B]">
            Authorized real estate administrative control center.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#18181B] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@propzilla.ae"
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl pl-10 pr-4 py-3 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-xl pl-10 pr-4 py-3 text-xs text-[#18181B] placeholder-[#A1A1AA] outline-none transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl gold-gradient-btn hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-[#C5A880]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Credentials Buttons */}
        <div className="pt-4 border-t border-[#E8E4DC] space-y-2">
          <span className="text-[10px] text-[#52525B] uppercase font-semibold block text-center">
            Instant Demo Logins
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickFill('admin@propzilla.ae', 'Admin@123')}
              className="p-2.5 bg-[#FAF9F5] hover:bg-[#F7F3EB] border border-[#E8E4DC] hover:border-[#C5A880] rounded-xl text-left text-[11px] transition cursor-pointer"
            >
              <span className="font-bold text-[#8C6D3F] block">Fill Admin</span>
              <span className="text-[#52525B] text-[9px]">Full Access</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('editor@propzilla.ae', 'Editor@123')}
              className="p-2.5 bg-[#FAF9F5] hover:bg-[#F7F3EB] border border-[#E8E4DC] hover:border-[#C5A880] rounded-xl text-left text-[11px] transition cursor-pointer"
            >
              <span className="font-bold text-[#18181B] block">Fill Editor</span>
              <span className="text-[#52525B] text-[9px]">Content Editing</span>
            </button>
          </div>
        </div>

        <div className="text-center text-[10px] text-[#52525B]">
          <a href="/" className="hover:text-[#8C6D3F] underline">
            ← Return to Public Website
          </a>
        </div>
      </div>
    </div>
  );
};
