'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

const menuItems = [
  { icon: 'dashboard', label: 'Dashboard', href: '/mentor/dashboard' },
  { icon: 'event_upcoming', label: 'Sessions', href: '/mentor/sessions' },
  { icon: 'mail', label: 'Messages', href: '/messages' },
  { icon: 'calendar_month', label: 'Calendar', href: '/calendar' },
  { icon: 'pending_actions', label: 'Availability', href: '/mentor/availability' },
  { icon: 'star', label: 'Reviews', href: '/mentor/reviews' },
  { icon: 'settings', label: 'Settings', href: '/mentor/settings' },
];

export const SidebarMentor = ({ isOpen, onClose, isApproved, isCollapsed, setIsCollapsed }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  
  const userFirstName = user?.profile?.fullName?.split(" ")[0] || user?.email?.split("@")[0] || "Mentor";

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
          <span className="material-symbols-outlined text-[16px]">
            {isCollapsed ? 'chevron_right' : 'chevron_left'}
          </span>
        </button>

        {/* Logo */}
        <div 
          className={`flex items-center gap-3 mb-10 cursor-pointer group transition-all ${isCollapsed ? 'justify-center' : ''}`} 
          onClick={() => { router.push("/"); onClose?.(); }}
        >
          <div className="w-10 h-10 signature-gradient rounded-2xl flex items-center justify-center text-white font-black shadow-lg group-hover:rotate-12 transition-transform shrink-0">
            M
          </div>
          {!isCollapsed && (
            <span className="text-xl font-black text-emerald-900 dark:text-emerald-50 font-headline tracking-tight whitespace-nowrap overflow-hidden transition-all duration-300">
              MentorConnect
            </span>
          )}
        </div>

        {/* User Profile Summary */}
        <div className={`flex items-center gap-3 mb-8 bg-emerald-50/30 p-4 rounded-[1.5rem] border border-emerald-100/10 transition-all ${isCollapsed ? 'justify-center p-2' : ''}`}>
           <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold font-headline shadow-sm shrink-0">
              {userFirstName.charAt(0)}
           </div>
           {!isCollapsed && (
             <div className="overflow-hidden transition-all duration-300">
                <p className="font-bold text-sm text-emerald-950 truncate">{user?.profile?.fullName || 'Mentor'}</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-emerald-700/50">Senior Mentor</p>
             </div>
           )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1 overflow-y-auto pr-2 scrollbar-none">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onClose?.()}
                title={isCollapsed ? item.label : ''}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isCollapsed ? 'justify-center' : ''} ${
                  isActive
                    ? 'bg-emerald-900 text-white shadow-lg font-bold'
                    : 'text-emerald-700/70 dark:text-emerald-300/70 hover:bg-white/50'
                }`}
              >
                <span className={`material-symbols-outlined transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-emerald-600'}`}>
                  {item.icon}
                </span>
                {!isCollapsed && (
                  <span className="text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions & Logout */}
        <div className={`mt-auto pt-6 border-t border-emerald-100/20 flex flex-col gap-1 ${isCollapsed ? 'items-center' : ''}`}>
          {!isCollapsed && (
            <button 
              onClick={() => { router.push("/mentor/availability"); onClose?.(); }} 
              className="mb-4 bg-gradient-to-br from-primary to-primary-container text-white py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg scale-[1.02] transition-all text-sm"
            >
              <span className="material-symbols-outlined text-sm">add</span> Add Timeslots
            </button>
          )}
          
          <button 
            onClick={() => { logout(); }} 
            title={isCollapsed ? 'Logout' : ''}
            className={`flex items-center gap-3 px-4 py-2 text-error hover:bg-error-container/10 transition-colors rounded-xl w-full text-left ${isCollapsed ? 'justify-center' : ''}`}
          >
            <span className="material-symbols-outlined">logout</span>
            {!isCollapsed && <span className="text-xs font-bold">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
