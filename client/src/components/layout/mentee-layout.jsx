'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from './navbar';
import { SidebarMentee } from './sidebar-mentee';
import { useAuth } from '@/hooks/useAuth';
import { Loader } from 'lucide-react';

export const MenteeLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated, loading, user, role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !loading) {
      if (!isAuthenticated) {
        router.push('/auth/login');
      } else if (role !== 'mentee' && role !== 'admin') {
        // Admins can sometimes view mentee pages, but primarily check for mentee/admin
        if (role === 'mentor') {
          router.push('/mentor/dashboard');
        }
      }
    }
  }, [isAuthenticated, loading, mounted, router, role]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6faf6]">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-emerald-600 mx-auto mb-4" />
          <p className="text-emerald-900/60 text-[10px] font-bold uppercase tracking-widest">Entering Sanctuary...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f6faf6]">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <SidebarMentee
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      <main className={`${isCollapsed ? 'lg:pl-24' : 'lg:pl-72'} pt-20 transition-all duration-300 min-h-screen`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-12">
          {children}
        </div>
      </main>

      <footer className={`${isCollapsed ? 'lg:pl-24' : 'lg:pl-72'} w-full border-t border-emerald-100/20 bg-white/50 py-12 px-12 transition-all duration-300`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-emerald-900/40 text-xs font-medium">© 2026 MentorConnect. A Digital Sanctuary for Growth.</p>
          <div className="flex gap-8">
            <button onClick={() => router.push('/privacy')} className="text-emerald-900/40 hover:text-emerald-700 text-xs font-medium transition-colors">Privacy</button>
            <button onClick={() => router.push('/terms')} className="text-emerald-900/40 hover:text-emerald-700 text-xs font-medium transition-colors">Terms</button>
            <button onClick={() => router.push('/support')} className="text-emerald-900/40 hover:text-emerald-700 text-xs font-medium transition-colors">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
