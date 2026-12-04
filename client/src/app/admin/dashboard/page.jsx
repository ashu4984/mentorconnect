"use client";

import { useEffect, useState } from "react";
import { getAnalytics, getPendingMentors } from "@/lib/api/admin";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import Link from "next/link";
import { 
  Loader, 
  Users, 
  Shield, 
  Clock, 
  TrendingUp, 
  CheckCircle, 
  Activity,
  ArrowRight,
  ExternalLink,
  Star
} from "lucide-react";
import { useRouter } from "next/navigation";
import { AdminLayout } from "@/components/layout/admin-layout";

export default function AdminDashboard() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [pendingMentors, setPendingMentors] = useState([]);

  useEffect(() => {
    if (isAuthenticated && user?.role === "admin") {
      loadDashboardData();
    }
  }, [isAuthenticated, user]);

  const loadDashboardData = async () => {
    try {
      const [analyticsData, pendingData] = await Promise.all([
        getAnalytics().catch(() => null),
        getPendingMentors().catch(() => []),
      ]);
      setStats(analyticsData);
      setPendingMentors(pendingData);
    } catch (error) {
      console.error("Dashboard error:", error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-surface">
        <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-on-surface-variant font-body">Synchronizing command center...</p>
        </div>
      </div>
    );
  }

  const DashboardContent = (
    <div className="font-plus-jakarta text-emerald-950 animate-in fade-in duration-1000">
      <header className="mb-16">
        <h1 className="text-5xl font-manrope font-black text-emerald-950 tracking-tight mb-3">System Hub</h1>
        <p className="text-emerald-700/60 text-lg font-medium">Monitoring the pulse of the MentorConnect ecosystem.</p>
      </header>

      <section className="space-y-12">
        {/* Top Performance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           <div className="bg-white p-8 rounded-[3rem] border border-emerald-100/10 shadow-ambient group hover:shadow-xl transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Users size={22} />
                 </div>
                 <TrendingUp size={18} className="text-emerald-400" />
              </div>
              <div className="text-4xl font-manrope font-black text-emerald-950 mb-1">{stats?.totalUsers || 0}</div>
              <div className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em]">Global Community</div>
           </div>

           <div className="bg-white p-8 rounded-[3rem] border border-emerald-100/10 shadow-ambient group hover:shadow-xl transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Clock size={22} />
                 </div>
                 <Activity size={18} className="text-emerald-400" />
              </div>
              <div className="text-4xl font-manrope font-black text-emerald-950 mb-1">{stats?.totalSessions || 0}</div>
              <div className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em]">Engagements</div>
           </div>

           <div className="bg-white p-8 rounded-[3rem] border-2 border-dashed border-amber-200 shadow-ambient group hover:shadow-xl transition-all cursor-pointer relative overflow-hidden">
              {pendingMentors.length > 0 && <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full"></div>}
              <div className="flex justify-between items-start mb-6 relative z-10">
                 <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl group-hover:bg-amber-500 group-hover:text-white transition-all">
                    <Shield size={22} />
                 </div>
                 {pendingMentors.length > 0 && <div className="w-3 h-3 rounded-full bg-amber-500 animate-ping"></div>}
              </div>
              <div className="text-4xl font-manrope font-black text-emerald-950 mb-1 relative z-10">{pendingMentors.length}</div>
              <div className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] relative z-10">Sync Required</div>
           </div>

           <div className="bg-emerald-950 p-8 rounded-[3rem] shadow-2xl group hover:scale-[1.02] transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-4 bg-white/10 text-emerald-400 rounded-2xl group-hover:bg-emerald-400 group-hover:text-emerald-950 transition-all">
                    <CheckCircle size={22} />
                 </div>
              </div>
              <div className="text-4xl font-manrope font-black text-white mb-1">{stats?.completedSessions || 0}</div>
              <div className="text-[10px] font-black text-emerald-400/40 uppercase tracking-[0.2em]">Resolved Journeys</div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Analytics Area */}
          <div className="lg:col-span-2 space-y-12">
             <div className="bg-white p-12 rounded-[4rem] shadow-ambient border border-emerald-100/10 relative overflow-hidden group">
               <div className="flex justify-between items-center mb-12">
                  <h3 className="text-2xl font-manrope font-black text-emerald-950">System Trajectory</h3>
                  <div className="flex gap-4">
                     <span className="w-4 h-4 rounded-full signature-gradient shadow-sm"></span>
                     <span className="w-4 h-4 rounded-full bg-emerald-100"></span>
                  </div>
               </div>
               <div className="h-72 w-full relative flex items-end justify-between px-8 pb-4">
                  <div className="absolute inset-0 flex items-center justify-center opacity-5">
                     <TrendingUp size={180} />
                  </div>
                  {[40, 75, 55, 95, 70, 85, 100].map((h, i) => (
                     <div key={i} className="flex flex-col items-center gap-6 group/bar">
                        <div className="w-10 signature-gradient rounded-full opacity-40 group-hover/bar:opacity-100 transition-all cursor-pointer shadow-lg" style={{ height: `${h}%` }}></div>
                        <span className="text-[9px] font-black text-emerald-900/20 uppercase tracking-widest">Phase 0{i+1}</span>
                     </div>
                  ))}
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div onClick={() => router.push('/admin/users')} className="bg-emerald-950 text-white p-12 rounded-[3.5rem] group cursor-pointer hover:bg-black transition-all active:scale-95 flex flex-col justify-between h-56 shadow-2xl relative overflow-hidden">
                   <div className="absolute -right-8 -bottom-8 opacity-5 rotate-12 group-hover:rotate-0 transition-transform">
                      <Users size={180} />
                   </div>
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">Directory</p>
                   <div className="flex items-end justify-between relative z-10">
                      <span className="text-3xl font-manrope font-black leading-tight">Member<br/>Registry</span>
                      <ArrowRight size={24} className="group-hover:translate-x-3 transition-transform text-emerald-400" />
                   </div>
                </div>
                <div onClick={() => router.push('/admin/analytics')} className="signature-gradient text-white p-12 rounded-[3.5rem] group cursor-pointer transition-all active:scale-95 flex flex-col justify-between h-56 shadow-xl relative overflow-hidden">
                   <div className="absolute -right-8 -bottom-8 opacity-20 group-hover:scale-110 transition-transform">
                      <Activity size={180} />
                   </div>
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Intelligence</p>
                   <div className="flex items-end justify-between relative z-10">
                      <span className="text-3xl font-manrope font-black leading-tight">Insight<br/>Matrices</span>
                      <ExternalLink size={24} className="group-hover:scale-110 transition-transform" />
                   </div>
                </div>
             </div>
          </div>

           {/* Sidebar Area */}
           <div className="flex flex-col gap-12">
              <div className="bg-white p-10 rounded-[3.5rem] border border-emerald-100/30 flex flex-col shadow-ambient">
                 <div className="flex items-center justify-between mb-10">
                    <h3 className="text-xl font-manrope font-black text-emerald-950">Verification Queue</h3>
                    <span className="px-4 py-1.5 bg-amber-50 text-amber-700 rounded-full text-[10px] font-black uppercase tracking-widest">{pendingMentors.length}</span>
                 </div>

                 <div className="space-y-4">
                    {pendingMentors.length > 0 ? (
                      pendingMentors.slice(0, 3).map((mentor) => (
                        <div key={mentor._id} className="bg-emerald-50/30 p-5 rounded-[2rem] border border-emerald-50 flex items-center gap-5 group hover:bg-white hover:shadow-xl transition-all">
                           <div className="w-14 h-14 rounded-2xl signature-gradient text-white flex items-center justify-center font-black text-lg shadow-md">
                              {mentor.profile?.fullName?.charAt(0) || "M"}
                           </div>
                           <div className="flex-1 min-w-0">
                              <p className="text-sm font-black text-emerald-950 truncate leading-none mb-1">{mentor.profile?.fullName || mentor.fullName}</p>
                              <p className="text-[10px] text-emerald-900/30 font-black uppercase tracking-tight truncate">{mentor.email}</p>
                           </div>
                           <button onClick={() => router.push('/admin/mentors')} className="w-10 h-10 rounded-xl bg-white border border-emerald-100 group-hover:bg-emerald-950 group-hover:text-white transition-all flex items-center justify-center shadow-sm">
                              <ArrowRight size={16} />
                           </button>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-12 text-center opacity-20">
                         <Shield size={64} className="mb-4" />
                         <p className="text-[10px] font-black uppercase tracking-[0.2em]">Registry Synchronized</p>
                      </div>
                    )}
                 </div>

                 <button 
                    onClick={() => router.push('/admin/mentors')}
                    className="w-full mt-10 py-5 bg-emerald-50 text-emerald-700 font-black text-[10px] uppercase tracking-widest rounded-2xl border border-emerald-100 hover:bg-emerald-100 transition-all active:scale-95"
                 >
                    Full Registry
                 </button>
              </div>

              <div className="bg-emerald-950 text-white p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                 <div className="absolute -right-8 -top-8 opacity-5 rotate-12 group-hover:rotate-45 transition-transform duration-1000">
                    <Star size={180} />
                 </div>
                 <div className="relative z-10">
                    <h3 className="text-xl font-manrope font-black text-white mb-8">Quality Metrics</h3>
                    <div className="space-y-4">
                       {stats?.topMentors?.slice(0, 3).map((mentor, i) => (
                          <div key={i} className="flex items-center justify-between p-5 bg-white/5 rounded-[2rem] border border-white/5 backdrop-blur-sm group/mentor">
                             <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl signature-gradient flex items-center justify-center font-black text-white text-lg shadow-lg group-hover/mentor:scale-110 transition-transform">{mentor.fullName.charAt(0)}</div>
                                <div>
                                   <p className="text-xs font-black text-white mb-1">{mentor.fullName}</p>
                                   <div className="flex text-emerald-400">
                                      {Array.from({length: 5}).map((_, j) => (
                                         <Star key={j} size={10} fill={j < Math.round(mentor.rating) ? "currentColor" : "none"} />
                                      ))}
                                   </div>
                                </div>
                             </div>
                             <div className="text-right">
                                <p className="text-[8px] font-black text-emerald-400/40 uppercase tracking-widest">{mentor.reviewCount} Syncs</p>
                                <p className="text-sm font-black text-emerald-400 leading-none">{mentor.rating.toFixed(1)}</p>
                             </div>
                          </div>
                       )) || (
                          <div className="py-12 text-center opacity-40">
                             <Activity size={32} className="mx-auto mb-4" />
                             <p className="text-[10px] font-black uppercase tracking-widest">Awaiting Pulse...</p>
                          </div>
                       )}
                    </div>
                    <button onClick={() => router.push('/admin/reviews')} className="w-full mt-10 py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Resonance Hub</button>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );

  return (
    <AdminLayout pendingCount={pendingMentors.length}>
      {DashboardContent}
    </AdminLayout>
  );
}
