'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllUsers, updateUserStatus } from '@/lib/api/admin';
import { getInitials, getAvatarColor } from '@/lib/utils/helpers';
import { formatDate } from '@/lib/utils/date';
import toast from 'react-hot-toast';
import { 
  Loader, Search, Mail, Calendar, 
  UserX, UserCheck, Shield, User as UserIcon,
  CheckCircle, AlertCircle
} from 'lucide-react';

export default function UsersManagementPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [processing, setProcessing] = useState(null);
  
  useEffect(() => {
    loadUsers();
  }, []);
  
  useEffect(() => {
    filterUsers();
  }, [searchQuery, roleFilter, users]);
  
  const loadUsers = async () => {
    try {
      const data = await getAllUsers();
      // Map isActive to suspended for UI logic consistency if needed, 
      // but better to just use isActive directly.
      setUsers(data);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };
  
  const filterUsers = () => {
    let filtered = users;
    
    // Role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(u => u.role === roleFilter);
    }
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(u => 
        u.fullName?.toLowerCase().includes(query) ||
        u.email?.toLowerCase().includes(query) ||
        u.profile?.fullName?.toLowerCase().includes(query) ||
        u.profile?.university?.toLowerCase().includes(query)
      );
    }
    
    setFilteredUsers(filtered);
  };
  
  const handleToggleStatus = async (userId, currentIsActive) => {
    setProcessing(userId);
    try {
      // If user is currently active (!currentIsActive is false), we want to suspend them (suspended: true)
      // If user is currently suspended (!currentIsActive is true), we want to activate them (suspended: false)
      const targetSuspensionState = !!currentIsActive; // If active, we suspend. If inactive, we activate.
      
      const response = await updateUserStatus(userId, targetSuspensionState); 
      const updatedUser = response.user;
      
      // Update local state immediately for better responsiveness
      setUsers(prevUsers => prevUsers.map(u => u._id === userId ? { ...u, isActive: updatedUser.isActive } : u));
      
      toast.success(`User ${updatedUser.isActive ? 'activated' : 'suspended'} successfully`);
    } catch (error) {
      console.error('Status update failed:', error);
      toast.error('Failed to update user status');
    } finally {
      setProcessing(null);
    }
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-surface">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-surface-variant font-body">Loading users...</p>
        </div>
      </div>
    );
  }
  
  const stats = {
    total: users.length,
    active: users.filter(u => u.isActive !== false).length,
    suspended: users.filter(u => u.isActive === false).length,
    mentees: users.filter(u => u.role === 'mentee').length,
    mentors: users.filter(u => u.role === 'mentor').length,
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
          <div onClick={() => router.push('/admin/sessions')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">event_available</span> Sessions
          </div>
          <div onClick={() => router.push('/admin/mentors')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">pending_actions</span> Approvals
          </div>
          <div onClick={() => router.push('/admin/users')} className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-stone-800 text-emerald-900 dark:text-emerald-50 rounded-lg shadow-sm font-bold font-manrope text-sm transition-all duration-200 cursor-pointer active:scale-95">
            <span className="material-symbols-outlined">people</span> Users
          </div>
          <div onClick={() => router.push('/admin/reviews')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">rate_review</span> Reviews
          </div>
          <div onClick={() => router.push('/admin/analytics')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined">analytics</span> Analytics
          </div>
        </nav>
        <div className="mt-auto space-y-1 border-t border-stone-200/50 pt-4">
          <div onClick={() => { router.push('/auth/login'); }} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 font-manrope text-sm transition-all duration-200 cursor-pointer">
            <span className="material-symbols-outlined">logout</span> Logout
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="md:ml-64 min-h-screen flex flex-col">
        {/* Sticky Header Area */}
        <header className="glass-header sticky top-0 z-30 px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-on-surface font-headline tracking-tight">User Management</h1>
            <p className="text-sm text-on-surface-variant flex items-center gap-2">
              Oversee account status and platform health <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">{stats.total} Total Users</span>
            </p>
          </div>
        </header>

        <section className="p-8 space-y-8 flex-1">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-emerald-50 p-6 rounded-2xl relative overflow-hidden group border border-emerald-100">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
                  <CheckCircle size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-full">Active In Use</span>
              </div>
              <div className="text-3xl font-extrabold font-headline text-emerald-900">{stats.active}</div>
              <div className="text-xs text-emerald-700/70 mt-1 font-medium">Users currently working</div>
            </div>
            
            <div className="bg-red-50 p-6 rounded-2xl relative overflow-hidden group border border-red-100">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-red-500/10 rounded-lg text-red-600">
                  <AlertCircle size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-600 bg-red-500/10 px-2 py-1 rounded-full">Suspended</span>
              </div>
              <div className="text-3xl font-extrabold font-headline text-red-900">{stats.suspended}</div>
              <div className="text-xs text-red-700/70 mt-1 font-medium">Accounts on hold</div>
            </div>

            <div className="bg-surface-container-low p-6 rounded-2xl relative overflow-hidden border border-outline-variant/10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Shield size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-full">Community</span>
              </div>
              <div className="text-3xl font-extrabold font-headline">{stats.mentees} Mentees</div>
              <div className="text-xs text-on-surface-variant mt-1 font-medium">{stats.mentors} Active Mentors</div>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] border border-outline-variant/10">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="relative flex-1 w-full">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">search</span>
                <input 
                  type="text"
                  placeholder="Search by name, email, or university..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-high/30 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
              
              <div className="flex bg-surface-container-low p-1.5 rounded-2xl gap-1 w-full md:w-auto">
                {['all', 'mentee', 'mentor', 'admin'].map(role => (
                  <button
                    key={role}
                    onClick={() => setRoleFilter(role)}
                    className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      roleFilter === role 
                        ? 'bg-surface-container-lowest text-primary shadow-sm' 
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* User List */}
          <div className="space-y-4">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => {
                const isActive = user.isActive !== false;
                return (
                  <div key={user._id} className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-outline-variant/5 flex flex-col md:flex-row items-center gap-6 group hover:shadow-[0_20px_40px_rgba(43,53,48,0.08)] transition-all duration-500">
                    <div className={`w-16 h-16 rounded-3xl ${getAvatarColor(user.fullName || user.profile?.fullName)} shadow-lg flex items-center justify-center text-white text-xl font-bold transition-transform group-hover:scale-105 duration-500`}>
                      {getInitials(user.fullName || user.profile?.fullName || 'User')}
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex flex-col md:flex-row items-center gap-2 mb-2">
                        <h3 className="text-lg font-extrabold font-manrope">{user.fullName || user.profile?.fullName || 'No Name'}</h3>
                        <div className="flex gap-2">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                            user.role === 'admin' ? 'bg-red-100 text-red-600' :
                            user.role === 'mentor' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                          }`}>
                            {user.role}
                          </span>
                          
                          {isActive ? (
                            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-700 flex items-center gap-1">
                               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                               Working
                            </span>
                          ) : (
                            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-red-500 text-white shadow-sm flex items-center gap-1">
                               Suspended
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-on-surface-variant font-medium">
                        <p className="flex items-center gap-1.5 opacity-80"><Mail size={14} className="text-primary"/> {user.email}</p>
                        {user.profile?.university && (
                          <p className="flex items-center gap-1.5 opacity-80"><span className="material-symbols-outlined text-[16px] text-primary">school</span> {user.profile.university}</p>
                        )}
                        <p className="flex items-center gap-1.5 opacity-80 text-[12px] uppercase tracking-tighter"><Calendar size={14} className="text-primary"/> Joined {formatDate(user.createdAt || new Date())}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 w-full md:w-auto">
                      <button
                        onClick={() => handleToggleStatus(user._id, isActive)}
                        disabled={processing === user._id || user.role === 'admin'}
                        className={`flex-1 md:flex-none px-6 py-3 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                          !isActive 
                          ? 'bg-primary text-white shadow-lg hover:shadow-primary/20 hover:scale-105' 
                          : 'bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/20'
                        } disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed`}
                      >
                        {processing === user._id ? (
                          <Loader className="animate-spin" size={16} />
                        ) : !isActive ? (
                          <>
                            <UserCheck size={16} />
                            Activate User
                          </>
                        ) : (
                          <>
                            <UserX size={16} />
                            Suspend Account
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-surface-container-lowest p-20 rounded-[3rem] text-center shadow-sm border border-dashed border-outline-variant/30">
                <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search size={40} className="text-outline-variant opacity-20" />
                </div>
                <h3 className="text-2xl font-extrabold font-manrope text-on-surface mb-2">No users found</h3>
                <p className="text-on-surface-variant max-w-xs mx-auto">We couldn't find any users matching your current search or filters.</p>
              </div>
            )}
          </div>
        </section>

        {/* Footer Shell */}
        <footer className="w-full py-12 mt-auto bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center gap-6 px-4 text-center border-t border-stone-100 dark:border-stone-900/50">
          <div className="flex gap-8 text-stone-500 font-manrope text-xs font-bold tracking-wide uppercase">
            <span className="cursor-pointer hover:text-emerald-700">Privacy</span>
            <span className="cursor-pointer hover:text-emerald-700">Terms</span>
            <span className="cursor-pointer hover:text-emerald-700">Policy</span>
          </div>
          <div className="text-stone-400 font-manrope text-[10px] tracking-widest uppercase">
             © 2026 MentorConnect. Ensuring community integrity.
          </div>
        </footer>
      </main>
    </div>
  );
}
