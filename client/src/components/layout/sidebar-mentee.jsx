'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Home, 
  Search, 
  Calendar, 
  Star, 
  User, 
  X, 
  Clock, 
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Search, label: 'Find Mentors', href: '/search' },
  { icon: Calendar, label: 'My Sessions', href: '/sessions' },
  { icon: MessageSquare, label: 'Messages', href: '/messages' },
  { icon: Calendar, label: 'Calendar View', href: '/calendar' },
  { icon: Star, label: 'My Reviews', href: '/reviews' },
  { icon: User, label: 'Profile', href: '/profile' },
];

export const SidebarMentee = ({ isOpen, onClose, isCollapsed, setIsCollapsed }) => {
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
        fixed top-0 left-0 bottom-0 bg-white dark:bg-emerald-950 flex flex-col p-6 gap-2 z-50 border-r border-emerald-100/50
        transform transition-all duration-300 ease-in-out shadow-2xl
        ${isCollapsed ? 'w-24' : 'w-72'}
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Toggle Button (Desktop) */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-white border border-emerald-100 rounded-full items-center justify-center text-emerald-600 shadow-sm z-50 hover:bg-emerald-50 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Logo */}
        <div 
          onClick={() => router.push('/dashboard')}
          className="flex items-center gap-3 mb-10 cursor-pointer group px-2" 
        >
          <div className="w-10 h-10 signature-gradient rounded-2xl flex items-center justify-center text-white font-black shadow-lg group-hover:rotate-12 transition-transform shrink-0">
            M
          </div>
          {!isCollapsed && (
            <span className="text-xl font-black text-emerald-950 dark:text-emerald-50 font-manrope tracking-tight whitespace-nowrap overflow-hidden">
              MentorConnect
            </span>
          )}
        </div>
        
        {/* Menu items */}
        <nav className="flex-1 flex flex-col gap-1 overflow-y-auto pr-2 scrollbar-none">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onClose()}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 shadow-sm font-bold border border-emerald-100/50'
                    : 'text-emerald-900/60 dark:text-emerald-400/60 hover:bg-emerald-50/50 hover:text-emerald-700'
                }`}
              >
                <Icon size={20} className={`shrink-0 ${isActive ? 'text-emerald-700' : 'text-emerald-900/40'}`} />
                {!isCollapsed && <span className="text-sm whitespace-nowrap overflow-hidden">{item.label}</span>}
                {isCollapsed && (
                  <div className="absolute left-full ml-4 px-3 py-2 bg-emerald-900 text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
        
        {/* Logout */}
        <button
          onClick={() => { logout(); }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-emerald-900/60 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group mb-4"
        >
          <LogOut size={20} className="shrink-0" />
          {!isCollapsed && <span className="text-sm font-bold">Logout</span>}
        </button>

        {/* Help Center */}
        {!isCollapsed ? (
          <div className="mt-auto pt-6 border-t border-emerald-100/50">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-50/30 rounded-[1.5rem] p-5 border border-emerald-100/20 shadow-sm">
              <p className="text-[10px] font-black text-emerald-700 uppercase tracking-widest mb-1">
                Need assistance?
              </p>
              <p className="text-[11px] text-emerald-900/60 mb-4 font-medium leading-relaxed">
                Our support team is here for your journey.
              </p>
              <Link 
                href="/support"
                className="text-[10px] text-emerald-700 hover:text-emerald-800 font-black flex items-center gap-2 group uppercase tracking-widest"
              >
                Get Support <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-auto pt-6 border-t border-emerald-100/50 flex justify-center">
            <Link href="/support" className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 hover:bg-emerald-100 transition-colors">
              <HelpCircle size={20} />
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};
