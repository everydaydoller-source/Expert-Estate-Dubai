import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Building2,
  MapPin,
  Award,
  BookOpen,
  Settings,
  Shield,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Sparkles,
  Inbox
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard },
    { label: 'Leads CRM', path: '/admin/leads', icon: Inbox },
    { label: 'Properties', path: '/admin/properties', icon: Building2 },
    { label: 'Communities', path: '/admin/communities', icon: MapPin },
    { label: 'Developers', path: '/admin/developers', icon: Award },
    { label: 'Blog & Insights', path: '/admin/blog', icon: BookOpen },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
    ...(user?.role === 'admin' ? [{ label: 'User Roles', path: '/admin/users', icon: Shield }] : [])
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-white border-b border-[#E8E4DC] p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gold-gradient-btn text-white flex items-center justify-center font-bold font-['Cinzel',serif]">
            LDE
          </div>
          <span className="font-bold text-[#18181B] text-sm font-['Cinzel',serif]">Luxury Dubai Estate CMS</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-[#FAF9F5] text-[#18181B] border border-[#E8E4DC]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 h-auto md:h-screen w-64 bg-white border-r border-[#E8E4DC] p-5 flex flex-col justify-between z-40 transition-all shadow-sm ${
          mobileOpen ? 'left-0' : '-left-64 md:left-0'
        }`}
      >
        <div className="space-y-6">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl gold-gradient-btn flex items-center justify-center text-white font-bold shadow-sm">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-['Cinzel',serif] text-xs font-bold text-[#18181B] tracking-wider block">
                  LUXURY DUBAI <span className="text-[#8C6D3F]">ESTATE</span>
                </span>
                <span className="text-[10px] text-[#8C6D3F] font-bold uppercase tracking-widest">
                  CMS Control Desk
                </span>
              </div>
            </Link>
          </div>

          {/* User Profile Card */}
          {user && (
            <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E8E4DC] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F7F3EB] text-[#8C6D3F] border border-[#E8E4DC] flex items-center justify-center font-bold text-xs">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden flex-1">
                <p className="text-xs font-bold text-[#18181B] truncate">{user.name}</p>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-[#8C6D3F] border border-[#E8E4DC] font-mono font-semibold uppercase">
                  {user.role}
                </span>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'gold-gradient-btn text-white font-bold shadow-md shadow-[#C5A880]/20'
                      : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#FAF9F5]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-[#E8E4DC] space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 text-xs text-[#52525B] hover:text-[#8C6D3F] hover:bg-[#FAF9F5] rounded-xl transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Website</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-4 sm:p-8 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
};
