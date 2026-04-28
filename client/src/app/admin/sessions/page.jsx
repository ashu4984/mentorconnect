'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllSessions } from '@/lib/api/admin';
import { getInitials, getAvatarColor } from '@/lib/utils/helpers';
import { formatDateTime } from '@/lib/utils/date';
import toast from 'react-hot-toast';
import { 
  Calendar, Loader, Clock, Video, 
  CheckCircle, XCircle, Users, Search,
  ChevronRight
} from 'lucide-react';

export default function SessionsManagementPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState([]);
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    loadSessions();
  }, []);
  
  useEffect(() => {
    let filtered = sessions;
    
    // Tab filtering
    if (activeTab === 'upcoming') {
      filtered = filtered.filter(s => s.status === 'pending' || s.status === 'confirmed');
    } else if (activeTab === 'completed') {
      filtered = filtered.filter(s => s.status === 'completed');
    } else if (activeTab === 'cancelled') {
      filtered = filtered.filter(s => s.status === 'cancelled');
    }
    
    // Search filtering
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(s => 
        s.topic?.toLowerCase().includes(query) ||
        s.mentor?.fullName?.toLowerCase().includes(query) ||
        s.mentee?.fullName?.toLowerCase().includes(query)
      );
    }
    
    setFilteredSessions(filtered);
  }, [activeTab, searchQuery, sessions]);
  
  const loadSessions = async () => {
    try {
      const data = await getAllSessions();
      setSessions(data);
    } catch (error) {
      toast.error('Failed to load sessions');
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-surface">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-surface-variant font-body">Loading sessions sanctuary...</p>
        </div>
      </div>
    );
  }
  
  const stats = {
    total: sessions.length,
    upcoming: sessions.filter(s => s.status === 'pending' || s.status === 'confirmed').length,
    completed: sessions.filter(s => s.status === 'completed').length,
    cancelled: sessions.filter(s => s.status === 'cancelled').length,
  };
  
  const getStatusConfig = (status) => {
    const configs = {
      pending: { color: 'bg-amber-100 text-amber-700', label: 'Pending' },
      confirmed: { color: 'bg-blue-100 text-blue-700', label: 'Confirmed' },
      completed: { color: 'bg-emerald-100 text-emerald-700', label: 'Completed' },
      cancelled: { color: 'bg-red-100 text-red-700', label: 'Cancelled' },
    };
    return configs[status] || configs.pending;
  };
  
  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen">
      <style dangerouslySetInnerHTML={{__html: `
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            vertical-align: middle;
        }
        .signature-gradient {
            background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%);
        }
        .glass-header {
            background-color: rgba(246, 250, 246, 0.8);
            backdrop-filter: blur(24px);
        }
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        h1, h2, h3, .font-headline { font-family: 'Manrope', sans-serif; }
      `}} />

      {/* SideNavBar Shell */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-stone-50 dark:bg-stone-950 flex flex-col p-6 gap-2 z-40 hidden md:flex">
        <div className="text-xl font-extrabold text-emerald-900 dark:text-emerald-50 mb-8 font-headline">MentorConnect</div>
        <nav className="flex-1 space-y-1">
          <div onClick={() => router.push('/admin/dashboard')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">dashboard</span> Dashboard
          </div>
          <div onClick={() => router.push('/admin/sessions')} className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-stone-800 text-emerald-900 dark:text-emerald-50 rounded-lg shadow-sm font-bold font-manrope text-sm transition-all duration-200 cursor-pointer active:scale-95">
            <span className="material-symbols-outlined">event_available</span> Sessions
          </div>
          <div onClick={() => router.push('/admin/mentors')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">pending_actions</span> Approvals
          </div>
          <div onClick={() => router.push('/admin/users')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">people</span> Users
          </div>
          <div onClick={() => router.push('/admin/analytics')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">analytics</span> Analytics
          </div>
        </nav>
        <div className="mt-auto space-y-1 border-t border-stone-200/50 pt-4">
          <div onClick={() => router.push('/auth/login')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 font-manrope text-sm transition-all duration-200 cursor-pointer">
            <span className="material-symbols-outlined">logout</span> Logout
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="md:ml-64 min-h-screen flex flex-col">
        {/* Sticky Header Area */}
        <header className="glass-header sticky top-0 z-30 px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-on-surface font-headline tracking-tight">Platform Sessions</h1>
            <p className="text-sm text-on-surface-variant">Monitor and manage all mentorship interactions</p>
          </div>
        </header>

        <section className="p-8 space-y-8 flex-1">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-surface-container-low p-6 rounded-2xl relative overflow-hidden border border-outline-variant/5">
              <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1 opacity-70">Total Sessions</div>
              <div className="text-3xl font-extrabold font-headline">{stats.total}</div>
              <div className="absolute top-1/2 -right-4 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                <span className="material-symbols-outlined text-8xl">event_note</span>
              </div>
            </div>
            <div className="bg-blue-50 p-6 rounded-2xl relative overflow-hidden border border-blue-100">
              <div className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-1 opacity-70">Upcoming</div>
              <div className="text-3xl font-extrabold font-headline text-blue-900">{stats.upcoming}</div>
              <div className="absolute top-1/2 -right-4 -translate-y-1/2 text-blue-900 opacity-[0.05] pointer-events-none">
                <span className="material-symbols-outlined text-8xl">schedule</span>
              </div>
            </div>
            <div className="bg-emerald-50 p-6 rounded-2xl relative overflow-hidden border border-emerald-100">
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-1 opacity-70">Completed</div>
              <div className="text-3xl font-extrabold font-headline text-emerald-900">{stats.completed}</div>
              <div className="absolute top-1/2 -right-4 -translate-y-1/2 text-emerald-900 opacity-[0.05] pointer-events-none">
                <span className="material-symbols-outlined text-8xl">check_circle</span>
              </div>
            </div>
            <div className="bg-red-50 p-6 rounded-2xl relative overflow-hidden border border-red-100">
              <div className="text-xs font-bold text-red-700 uppercase tracking-widest mb-1 opacity-70">Cancelled</div>
              <div className="text-3xl font-extrabold font-headline text-red-900">{stats.cancelled}</div>
              <div className="absolute top-1/2 -right-4 -translate-y-1/2 text-red-900 opacity-[0.05] pointer-events-none">
                <span className="material-symbols-outlined text-8xl">cancel</span>
              </div>
            </div>
          </div>

          {/* Filters Area */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] border border-outline-variant/10">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              <div className="relative w-full lg:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant" size={20} />
                <input 
                  type="text"
                  placeholder="Search by topic, mentor or mentee..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low/50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
              
              <div className="flex bg-surface-container-low p-1.5 rounded-2xl gap-1 w-full lg:w-auto overflow-x-auto">
                {[
                  { id: 'all', label: 'All Sessions' },
                  { id: 'upcoming', label: 'Upcoming' },
                  { id: 'completed', label: 'Completed' },
                  { id: 'cancelled', label: 'Cancelled' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`whitespace-nowrap px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === tab.id 
                        ? 'bg-surface-container-lowest text-primary shadow-sm' 
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sessions List */}
          <div className="space-y-6">
            {filteredSessions.length > 0 ? (
              filteredSessions.map((session) => {
                const status = getStatusConfig(session.status);
                return (
                  <div key={session._id} className="bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-outline-variant/5 group hover:shadow-[0_30px_60px_rgba(43,53,48,0.1)] transition-all duration-700 overflow-hidden relative">
                    <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
                      
                      {/* Topic & Time Info */}
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-4">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-sm ${status.color}`}>
                            {status.label}
                          </span>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant opacity-60">
                            <Clock size={14} />
                            {formatDateTime(session.startTime)}
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-extrabold font-manrope group-hover:text-primary transition-colors duration-500">
                          {session.topic}
                        </h3>
                        
                        {session.zoomLink && (
                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary rounded-xl text-xs font-bold cursor-pointer hover:bg-primary/10 transition-colors">
                            <Video size={14} />
                            Virtual Meeting Room
                          </div>
                        )}
                      </div>

                      {/* Participants Divider (Desktop Only) */}
                      <div className="hidden lg:block h-16 w-px bg-outline-variant/10 mx-4"></div>

                      {/* Participants */}
                      <div className="flex flex-col sm:flex-row gap-8 w-full lg:w-auto lg:min-w-[400px]">
                        {/* Mentor */}
                        <div className="flex-1 flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-2xl shadow-md ${getAvatarColor(session.mentor?.fullName)} flex items-center justify-center text-white font-bold text-sm`}>
                            {getInitials(session.mentor?.fullName || 'M')}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-0.5">Mentor</p>
                            <p className="text-sm font-extrabold truncate">{session.mentor?.fullName || 'Unknown'}</p>
                            <p className="text-[11px] text-on-surface-variant opacity-60 truncate">{session.mentor?.email}</p>
                          </div>
                        </div>

                        {/* Mentee */}
                        <div className="flex-1 flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-2xl shadow-md ${getAvatarColor(session.mentee?.fullName)} flex items-center justify-center text-white font-bold text-sm`}>
                            {getInitials(session.mentee?.fullName || 'M')}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold text-secondary uppercase tracking-wider mb-0.5">Mentee</p>
                            <p className="text-sm font-extrabold truncate">{session.mentee?.fullName || 'Unknown'}</p>
                            <p className="text-[11px] text-on-surface-variant opacity-60 truncate">{session.mentee?.email}</p>
                          </div>
                        </div>
                      </div>

                      <div className="lg:ml-4">
                         <button className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all shadow-sm">
                            <ChevronRight size={20} />
                         </button>
                      </div>

                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-surface-container-lowest p-24 rounded-[3rem] text-center border-2 border-dashed border-outline-variant/10">
                <div className="w-24 h-24 bg-surface-container-low rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar size={48} className="text-outline-variant opacity-20" />
                </div>
                <h3 className="text-3xl font-extrabold font-manrope text-on-surface mb-3">No sessions found</h3>
                <p className="text-on-surface-variant max-w-sm mx-auto font-medium">Try adjusting your filters or search query to find specific mentoring sessions.</p>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full py-12 mt-auto bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center gap-6 px-4 text-center border-t border-stone-100 dark:border-stone-900/50">
          <div className="flex gap-8 text-stone-500 dark:text-stone-400 font-manrope text-xs tracking-wide uppercase">
            <span className="cursor-pointer hover:text-emerald-700 transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-emerald-700 transition-colors">Terms of Service</span>
            <span className="cursor-pointer hover:text-emerald-700 transition-colors">Contact Support</span>
          </div>
          <div className="text-stone-500 dark:text-stone-400 font-manrope text-[10px] tracking-widest uppercase">
             © 2026 MentorConnect. Facilitating digital growth across the globe.
          </div>
        </footer>
      </main>
    </div>
  );
}
