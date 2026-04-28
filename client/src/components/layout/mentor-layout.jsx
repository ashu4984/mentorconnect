'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from './navbar';
import { SidebarMentor } from './sidebar-mentor';
import { useAuth } from '@/hooks/useAuth';
import { Loader } from 'lucide-react';

export const MentorLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated, loading, user, role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !loading) {
      if (!isAuthenticated) {
        router.push('/auth/login');
      } else if (role !== 'mentor') {
        router.push('/dashboard');
      }
    }
  }, [isAuthenticated, loading, mounted, router, role]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-primary mx-auto mb-4" />
          <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">Entering Sanctuary...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || role !== 'mentor') {
    return null;
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <SidebarMentor
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isApproved={user?.isApproved}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      <main className={`${isCollapsed ? 'lg:pl-24' : 'lg:pl-72'} pt-20 transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-12">
          {children}
        </div>
      </main>
    </div>
  );
};
