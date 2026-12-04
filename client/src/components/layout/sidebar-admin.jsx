'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { 
  Home, Users, Calendar, Star, BarChart3, 
  UserCheck, Settings, X, LogOut 
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const menuItems = [
  { icon: Home, label: 'Dashboard', href: '/admin/dashboard' },
  { icon: UserCheck, label: 'Mentor Approvals', href: '/admin/mentors', badge: true },
  { icon: Users, label: 'Users', href: '/admin/users' },
  { icon: Calendar, label: 'Sessions', href: '/admin/sessions' },
  { icon: Star, label: 'Reviews', href: '/admin/reviews' },
  { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export const SidebarAdmin = ({ isOpen, onClose, pendingCount = 0 }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-emerald-950 flex flex-col p-6 gap-2 z-50 border-r border-emerald-100/50
        transform transition-all duration-300 ease-in-out shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div 
          onClick={() => { router.push('/admin/dashboard'); onClose?.(); }}
          className="flex items-center gap-3 mb-10 cursor-pointer group px-2" 
        >
          <div className="w-10 h-10 signature-gradient rounded-2xl flex items-center justify-center text-white font-black shadow-lg group-hover:rotate-12 transition-transform shrink-0">
            M
          </div>
          <span className="text-xl font-black text-emerald-950 dark:text-emerald-50 font-manrope tracking-tight whitespace-nowrap overflow-hidden">
            MentorConnect
          </span>
        </div>
        
        {/* Menu items */}
        <nav className="flex-1 flex flex-col gap-1 overflow-y-auto pr-2 scrollbar-none">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            const showBadge = item.badge && pendingCount > 0;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onClose?.()}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'signature-gradient text-white shadow-lg font-bold'
                    : 'text-emerald-900/60 dark:text-emerald-400/60 hover:bg-emerald-50/50 hover:text-emerald-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className={`shrink-0 ${isActive ? 'text-white' : 'text-emerald-900/40'}`} />
                  <span className="text-sm font-medium whitespace-nowrap overflow-hidden">{item.label}</span>
                </div>
                {showBadge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${isActive ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-700'}`}>
                    {pendingCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        
        {/* Logout Button */}
        <div className="mt-4 pt-4 border-t border-emerald-100/50">
          <button 
            onClick={() => { logout(); onClose?.(); }}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 font-bold text-sm"
          >
            <LogOut size={20} />
            <span>Logout Sanctuary</span>
          </button>
        </div>

        {/* Admin Branding Panel */}
        <div className="mt-4">
          <div className="bg-emerald-950 rounded-[1.5rem] p-5 text-white shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                <BarChart3 size={60} />
             </div>
             <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-1">Command Hub</p>
             <p className="text-[11px] text-emerald-100/60 font-medium leading-relaxed relative z-10">
                Authorized access level: System Architect
             </p>
          </div>
        </div>
      </aside>
    </>
  );
};
