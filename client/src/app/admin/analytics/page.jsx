'use client';

import { useEffect, useState } from 'react';
import { getAnalytics, getAnalyticsReport } from '@/lib/api/admin';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/hooks/useAuth';

export default function AnalyticsPage() {
  const router = useRouter();
  const { isAuthenticated, user, loading: authLoading, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [activePeriod, setActivePeriod] = useState('thisMonth');
  const [downloading, setDownloading] = useState(false);
  
  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        router.push('/auth/login');
      } else if (user?.role !== 'admin') {
        router.push('/unauthorized');
      }
    }
  }, [authLoading, isAuthenticated, user, router]);

  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      loadAnalytics(activePeriod);
    }
  }, [activePeriod, isAuthenticated, user]);
  
  const loadAnalytics = async (period) => {
    setLoading(true);
    try {
      const data = await getAnalytics(period);
      setAnalytics(data);
    } catch (error) {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const handlePeriodChange = (period) => {
    setActivePeriod(period);
  };

  const handleDownloadReport = async () => {
    setDownloading(true);
    try {
      const report = await getAnalyticsReport(activePeriod);
      
      // Generate CSV content
      const periodLabel = activePeriod === 'thisMonth' ? 'This Month' : activePeriod === 'lastMonth' ? 'Last Month' : 'Last Quarter';
      let csv = `MentorConnect Analytics Report - ${periodLabel}\n`;
      csv += `Generated: ${new Date().toLocaleDateString()}\n\n`;
      csv += `SUMMARY\n`;
      csv += `Total Users,${report.summary.totalUsers}\n`;
      csv += `Total Mentors,${report.summary.totalMentors}\n`;
      csv += `Total Mentees,${report.summary.totalMentees}\n`;
      csv += `Total Sessions,${report.summary.totalSessions}\n`;
      csv += `Completed Sessions,${report.summary.completedSessions}\n`;
      csv += `Cancelled Sessions,${report.summary.cancelledSessions}\n\n`;
      
      if (report.sessions && report.sessions.length > 0) {
        csv += `SESSION DETAILS\n`;
        csv += `Topic,Status,Start Time,End Time,Mentor,Mentee,Paid\n`;
        report.sessions.forEach(s => {
          csv += `"${s.topic}",${s.status},${new Date(s.startTime).toLocaleString()},${new Date(s.endTime).toLocaleString()},"${s.mentor}","${s.mentee}",${s.isPaid ? 'Yes' : 'No'}\n`;
        });
      }

      // Download file
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `mentorconnect-report-${activePeriod}-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success('Report downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download report');
    } finally {
      setDownloading(false);
    }
  };
  
  if (loading) {
     return (
      <div className="flex items-center justify-center min-h-[60vh] bg-surface">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-surface-variant font-body">Loading analytics...</p>
        </div>
      </div>
    );
  }

  const periodLabels = {
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    lastQuarter: 'Last Quarter',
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
            <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span> Dashboard
          </div>
          <div onClick={() => router.push('/admin/sessions')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined" data-icon="event_available">event_available</span> Sessions
          </div>
          <div onClick={() => router.push('/admin/mentors')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined" data-icon="pending_actions">pending_actions</span> Approvals
          </div>
          <div onClick={() => router.push('/admin/users')} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1 transition-all duration-200 cursor-pointer active:scale-95 font-manrope text-sm font-medium">
            <span className="material-symbols-outlined" data-icon="people">people</span> Users
          </div>
          <div onClick={() => router.push('/admin/analytics')} className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-stone-800 text-emerald-900 dark:text-emerald-50 rounded-lg shadow-sm font-bold font-manrope text-sm transition-all duration-200 cursor-pointer active:scale-95">
            <span className="material-symbols-outlined" data-icon="analytics">analytics</span> Analytics
          </div>
        </nav>
        <div className="mt-auto space-y-1 border-t border-stone-200/50 pt-4">
          <div onClick={logout} className="flex items-center gap-3 px-4 py-3 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 font-manrope text-sm transition-all duration-200 cursor-pointer">
            <span className="material-symbols-outlined" data-icon="logout">logout</span> Logout
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="md:ml-64 min-h-screen flex flex-col">
        {/* Sticky Header Area */}
        <header className="glass-header sticky top-0 z-30 px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-on-surface font-headline tracking-tight">Admin Analytics</h1>
            <p className="text-sm text-on-surface-variant">
              Insights for your Digital Sanctuary 
              {activePeriod !== 'thisMonth' && (
                <span className="ml-2 text-primary font-semibold">• {periodLabels[activePeriod]}</span>
              )}
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-surface-container-low p-1 rounded-xl">
            <button 
              onClick={() => handlePeriodChange('thisMonth')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activePeriod === 'thisMonth' 
                  ? 'bg-surface-container-lowest text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              This Month
            </button>
            <button 
              onClick={() => handlePeriodChange('lastMonth')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activePeriod === 'lastMonth' 
                  ? 'bg-surface-container-lowest text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Last Month
            </button>
            <button 
              onClick={() => handlePeriodChange('lastQuarter')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activePeriod === 'lastQuarter' 
                  ? 'bg-surface-container-lowest text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Last Quarter
            </button>
          </div>
        </header>

        <section className="p-8 space-y-8 flex-1">
          {/* Top Metric Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] flex flex-col gap-4 border border-outline-variant/10">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-primary-container/20 rounded-lg text-primary">
                  <span className="material-symbols-outlined" data-icon="groups">groups</span>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-primary-container/30 px-2 py-1 rounded-full">Active</span>
              </div>
              <div>
                <div className="text-3xl font-extrabold font-headline">{analytics?.activeMentors || 0}</div>
                <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mt-1">Active Mentors</div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] flex flex-col gap-4 border border-outline-variant/10">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-secondary-container/20 rounded-lg text-secondary">
                  <span className="material-symbols-outlined" data-icon="timer">timer</span>
                </div>
                <span className="text-xs font-bold text-secondary bg-secondary-container/30 px-2 py-1 rounded-full">{periodLabels[activePeriod]}</span>
              </div>
              <div>
                <div className="text-3xl font-extrabold font-headline">{analytics?.totalSessions || 0}</div>
                <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mt-1">Total Sessions</div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] flex flex-col gap-4 border border-outline-variant/10">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-tertiary-container/20 rounded-lg text-tertiary">
                  <span className="material-symbols-outlined" data-icon="star">star</span>
                </div>
                <span className="text-xs font-bold text-tertiary bg-tertiary-container/30 px-2 py-1 rounded-full">Rating</span>
              </div>
              <div>
                <div className="text-3xl font-extrabold font-headline">{analytics?.averageRating?.toFixed(1) || '0.0'}</div>
                <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mt-1">Satisfaction</div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] flex flex-col gap-4 border border-outline-variant/10">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <span className="material-symbols-outlined" data-icon="trending_up">trending_up</span>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-primary-container/30 px-2 py-1 rounded-full">Platform</span>
              </div>
              <div>
                <div className="text-3xl font-extrabold font-headline">{analytics?.totalUsers || 0}</div>
                <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mt-1">Total Users</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Session Volume Line Chart Simulation */}
            <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] border border-outline-variant/10">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-bold font-headline text-on-surface">Session Volume</h3>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span className="text-xs text-on-surface-variant font-medium">{periodLabels[activePeriod]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-outline-variant/40"></div>
                    <span className="text-xs text-on-surface-variant font-medium">Previous Period</span>
                  </div>
                </div>
              </div>
              <div className="relative h-64 w-full flex items-end justify-between px-4">
                <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                  <path d="M0,180 Q100,140 200,160 T400,80 T600,120 T800,40" fill="none" stroke="#006c53" strokeLinecap="round" strokeWidth="4"></path>
                  <path d="M0,200 Q100,180 200,190 T400,140 T600,160 T800,120" fill="none" opacity="0.4" stroke="#aab4ae" strokeDasharray="8,8" strokeLinecap="round" strokeWidth="2"></path>
                </svg>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                  <div key={day} className="flex flex-col items-center gap-2 group cursor-pointer relative z-10">
                    <div className="h-40 w-[2px] bg-transparent group-hover:bg-primary-container/20"></div>
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase">{day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Split Pie Chart */}
            <div className="bg-surface-container-high p-8 rounded-xl flex flex-col justify-between border border-outline-variant/10">
               <div>
                 <h3 className="text-xl font-bold font-headline text-on-surface mb-2">Platform Split</h3>
                 <p className="text-xs text-on-surface-variant font-medium">User Distribution Matrix</p>
               </div>
               <div className="relative w-48 h-48 mx-auto my-8">
                 <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                   <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#eff5f0" strokeWidth="3.8"></circle>
                   <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#006c53" strokeDasharray="40 100" strokeLinecap="round" strokeWidth="4"></circle>
                   <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#6e4da7" strokeDasharray="25 100" strokeDashoffset="-40" strokeLinecap="round" strokeWidth="4"></circle>
                   <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#406475" strokeDasharray="15 100" strokeDashoffset="-65" strokeLinecap="round" strokeWidth="4"></circle>
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                   <span className="text-2xl font-extrabold text-primary font-headline">{analytics?.mentees || 0}</span>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Mentees</span>
                 </div>
               </div>
               <div className="space-y-3">
                 <div className="flex justify-between items-center text-sm">
                   <span className="flex items-center gap-2 font-semibold"><span className="w-2 h-2 rounded-full bg-primary"></span>Mentees</span>
                   <span className="text-on-surface-variant">{analytics?.mentees || 0}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                   <span className="flex items-center gap-2 font-semibold"><span className="w-2 h-2 rounded-full bg-secondary"></span>Mentors</span>
                   <span className="text-on-surface-variant">{analytics?.mentors || 0}</span>
                 </div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 bg-surface-container-lowest p-8 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] border border-outline-variant/10">
               <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-xl font-bold font-headline text-on-surface">System Performance</h3>
                    <p className="text-xs text-on-surface-variant">Session outcome overview • {periodLabels[activePeriod]}</p>
                  </div>
                  <button 
                    onClick={handleDownloadReport}
                    disabled={downloading}
                    className="signature-gradient text-on-primary px-6 py-2 rounded-xl text-sm font-bold transition-all duration-200 shadow-sm hover:shadow-lg hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {downloading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-sm">download</span>
                        Download Report
                      </>
                    )}
                  </button>
               </div>
               <div className="flex items-end justify-between h-56 gap-2">
                 <div className="flex-1 bg-surface-container flex flex-col items-center justify-end rounded-t-lg group cursor-pointer hover:bg-primary-container/40 transition-colors relative">
                    <div className="w-full bg-primary/20 h-1/4 rounded-t-lg mb-4 group-hover:bg-primary/40"></div>
                 </div>
                 <div className="flex-1 bg-surface-container flex flex-col items-center justify-end rounded-t-lg group cursor-pointer hover:bg-primary-container/40 transition-colors relative">
                    <div className="w-full bg-primary h-4/5 rounded-t-lg mb-4 shadow-[0_10px_20px_rgba(0,108,83,0.1)] flex items-center justify-center">
                       <span className="font-bold text-white text-xs">{analytics?.completedSessions || 0}</span>
                    </div>
                    <span className="text-[10px] font-bold text-primary mb-2">Completed</span>
                 </div>
                 <div className="flex-1 bg-surface-container flex flex-col items-center justify-end rounded-t-lg group cursor-pointer hover:bg-primary-container/40 transition-colors relative">
                    <div className="w-full bg-secondary/40 h-2/5 rounded-t-lg mb-4 group-hover:bg-secondary/60 flex items-center justify-center">
                        <span className="font-bold text-white text-xs">{analytics?.upcomingSessions || 0}</span>
                    </div>
                    <span className="text-[10px] font-bold text-secondary mb-2">Upcoming</span>
                 </div>
                 <div className="flex-1 bg-surface-container flex flex-col items-center justify-end rounded-t-lg group cursor-pointer hover:bg-primary-container/40 transition-colors relative">
                    <div className="w-full bg-error/40 h-1/5 rounded-t-lg mb-4 group-hover:bg-error/60 flex items-center justify-center">
                        <span className="font-bold text-white text-xs">{analytics?.cancelledSessions || 0}</span>
                    </div>
                    <span className="text-[10px] font-bold text-error mb-2">Cancelled</span>
                 </div>
                 <div className="flex-1 bg-surface-container flex flex-col items-center justify-end rounded-t-lg group cursor-pointer hover:bg-primary-container/40 transition-colors relative">
                    <div className="w-full bg-primary/20 h-1/3 rounded-t-lg mb-4 group-hover:bg-primary/40"></div>
                 </div>
               </div>
            </div>
            
            <div className="bg-surface p-8 rounded-xl border border-outline-variant/10 flex flex-col">
               <h3 className="text-lg font-bold font-headline text-on-surface mb-6">Approval Metrics</h3>
               <div className="space-y-6 flex-1 flex flex-col justify-center">
                  <div className="text-center">
                     <span className="text-5xl font-extrabold text-secondary font-headline">{analytics?.approvalRate || 0}%</span>
                     <p className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest mt-2">Approval Rate</p>
                  </div>
                  <div className="h-[1px] bg-outline-variant/20 w-full my-4"></div>
                  <div className="text-center">
                     <span className="text-5xl font-extrabold text-tertiary font-headline">{analytics?.avgSessionDuration || 60}m</span>
                     <p className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest mt-2">Avg. Session</p>
                  </div>
               </div>
               <button onClick={() => router.push('/admin/mentors')} className="w-full mt-8 py-3 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest border-t border-outline-variant/10 pt-4">
                 View Approvals
               </button>
            </div>
          </div>
        </section>

        {/* Footer Shell */}
        <footer className="w-full py-12 mt-auto bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center gap-6 px-4 text-center border-t border-stone-100 dark:border-stone-900/50">
          <div className="flex gap-8 text-stone-500 dark:text-stone-400 font-manrope text-xs tracking-wide uppercase">
            <Link className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors" href="/terms">Privacy Policy</Link>
            <Link className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors" href="/terms">Terms of Service</Link>
            <Link className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors" href="/contact">Contact Us</Link>
          </div>
          <div className="text-stone-500 dark:text-stone-400 font-manrope text-xs tracking-wide uppercase">
             © 2026 MentorConnect. A Digital Sanctuary for Growth.
          </div>
        </footer>
      </main>
    </div>
  );
}
