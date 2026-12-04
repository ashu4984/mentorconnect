'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from './navbar';
import { SidebarAdmin } from './sidebar-admin';
import { useAuth } from '@/hooks/useAuth';
import { Loader } from 'lucide-react';

export const AdminLayout = ({ children, pendingCount = 0 }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated, loading, role } = useAuth();
  const router = useRouter();
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  
  useEffect(() => {
    if (mounted && !loading) {
      if (!isAuthenticated) {
        router.push('/auth/login');
      } else if (role !== 'admin') {
        router.push('/dashboard');
      }
    }
  }, [isAuthenticated, loading, mounted, router, role]);
  
  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6faf6]">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-emerald-600 mx-auto mb-4" />
          <p className="text-emerald-900/60 text-[10px] font-black uppercase tracking-widest">Entering Command Sanctuary...</p>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated || role !== 'admin') {
    return null;
  }
  
  return (
    <div className="min-h-screen bg-[#f6faf6]">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <SidebarAdmin 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        pendingCount={pendingCount}
      />
      
      <main className="lg:pl-72 pt-20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-12">
          {children}
        </div>
      </main>

      <footer className="lg:pl-72 w-full border-t border-emerald-100/20 bg-white/50 py-12 px-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-emerald-900/40 text-xs font-medium">© 2026 MentorConnect. Admin Sanctuary v2.4.</p>
          <div className="flex gap-8">
            <button className="text-emerald-900/40 hover:text-emerald-700 text-xs font-medium transition-colors">Logs</button>
            <button className="text-emerald-900/40 hover:text-emerald-700 text-xs font-medium transition-colors">Audit</button>
            <button className="text-emerald-900/40 hover:text-emerald-700 text-xs font-medium transition-colors">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
