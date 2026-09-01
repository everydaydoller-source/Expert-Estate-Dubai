import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { Toaster } from 'react-hot-toast';
import { Property } from './types';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StickyFloatingCTA } from './components/StickyFloatingCTA';
import { EnquireModal } from './components/EnquireModal';
import { PopupLeadModal } from './components/PopupLeadModal';
import { ProtectedRoute } from './components/ProtectedRoute';

// Public Pages
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail';
import { Communities } from './pages/Communities';
import { CommunityDetail } from './pages/CommunityDetail';
import { Developers } from './pages/Developers';
import { DeveloperDetail } from './pages/DeveloperDetail';
import { Blog } from './pages/Blog';
import { BlogDetail } from './pages/BlogDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Admin CMS Pages
import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';
import { AdminDashboard } from './admin/AdminDashboard';
import { AdminLeads } from './admin/AdminLeads';
import { AdminProperties } from './admin/AdminProperties';
import { AdminCommunities } from './admin/AdminCommunities';
import { AdminDevelopers } from './admin/AdminDevelopers';
import { AdminBlog } from './admin/AdminBlog';
import { AdminSettings } from './admin/AdminSettings';
import { AdminUsers } from './admin/AdminUsers';

// Main App Container to handle layout logic based on route
const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Global Enquire Modal State
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | undefined>(undefined);

  const handleOpenEnquire = (property?: Property) => {
    setSelectedProperty(property);
    setEnquireOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#18181B] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Show Public Navbar & CTAs only on non-admin routes */}
      {!isAdminRoute && <Navbar onOpenEnquire={() => handleOpenEnquire()} />}

      <div className="flex-1">
        <Routes>
          {/* Public Website Routes */}
          <Route path="/" element={<Home onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/properties" element={<Properties onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/property/:slug" element={<PropertyDetail onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/properties/:slug" element={<PropertyDetail onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/community/:slug" element={<CommunityDetail onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/developer/:slug" element={<DeveloperDetail onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Admin CMS Authentication */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin CMS Dashboard & Modules */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="properties" element={<AdminProperties />} />
            <Route path="communities" element={<AdminCommunities />} />
            <Route path="developers" element={<AdminDevelopers />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route
              path="users"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminUsers />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Fallback 404 Route */}
          <Route
            path="*"
            element={
              <div className="min-h-[70vh] flex items-center justify-center text-center p-6 bg-[#FAF9F5]">
                <div className="space-y-4 max-w-md bg-white border border-[#E8E4DC] p-10 rounded-3xl shadow-xl">
                  <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest block">Error 404</span>
                  <h1 className="text-4xl font-bold font-['Bodoni_Moda',serif] text-[#18181B]">Page Not Found</h1>
                  <p className="text-[#52525B] text-xs leading-relaxed">The luxury development or publication you requested does not exist or has been relocated.</p>
                  <a href="/" className="inline-block py-3 px-6 rounded-xl gold-gradient-btn font-bold text-xs uppercase tracking-wider">
                    Return to Homepage
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </div>

      {/* Public Footer & Floating Widgets */}
      {!isAdminRoute && (
        <>
          <Footer />
          <StickyFloatingCTA onOpenEnquire={() => handleOpenEnquire()} />
          <EnquireModal
            isOpen={enquireOpen}
            onClose={() => setEnquireOpen(false)}
            property={selectedProperty}
          />
          <PopupLeadModal onOpenEnquire={() => handleOpenEnquire()} />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CurrencyProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#FFFFFF',
                color: '#18181B',
                border: '1px solid #E8E4DC',
                borderRadius: '1rem',
                fontSize: '12px',
                fontWeight: 600,
                boxShadow: '0 20px 30px -10px rgba(24, 24, 27, 0.1)',
                padding: '12px 16px'
              }
            }}
          />
          <AppContent />
        </CurrencyProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
