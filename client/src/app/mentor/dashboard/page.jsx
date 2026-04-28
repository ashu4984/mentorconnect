'use client';

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getMyBookings, confirmSession, rejectSession } from "@/lib/api/bookings";
import { getMyMentorProfile } from "@/lib/api/mentors";
import toast from "react-hot-toast";
import Link from "next/link";
import { Loader, Bell, Activity, Sparkles, History, Video, Check, Pending, Add, ArrowRight, Star, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MentorLayout } from "@/components/layout/mentor-layout";

export default function MentorDashboard() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [pendingSessions, setPendingSessions] = useState([]);
  const [confirmingId, setConfirmingId] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  const loadDashboardData = async () => {
    try {
      const [profileData, sessionsData] = await Promise.all([
        getMyMentorProfile().catch(() => null),
        getMyBookings().catch(() => []),
      ]);

      setProfile(profileData);
      setSessions(sessionsData);
      setPendingSessions(sessionsData.filter((s) => s.status === "pending"));
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (sessionId) => {
    setConfirmingId(sessionId);
    try {
      await confirmSession(sessionId);
      toast.success("Session confirmed! Zoom link generated.");
      loadDashboardData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to confirm session");
    } finally {
      setConfirmingId(null);
    }
  };

  const handleReject = async (sessionId) => {
    try {
      await rejectSession(sessionId, "Schedule conflict");
      toast.success("Session request rejected");
      loadDashboardData();
    } catch (error) {
       toast.error("Failed to reject session");
    }
  };

  const upcomingSessions = sessions.filter((s) => s.status === "confirmed" && new Date(s.startTime) > new Date()).slice(0, 5);
  const completedSessionsCount = sessions.filter((s) => s.status === "completed").length;
  const userFirstName = user?.profile?.fullName?.split(" ")[0] || user?.email?.split("@")[0] || "Mentor";

  return (
    <MentorLayout>
      <div className="font-plus-jakarta animate-in fade-in duration-1000">
        {!user?.isApproved && (
           <motion.div 
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             className="mb-10 bg-amber-50/50 backdrop-blur-xl border border-amber-200/50 text-amber-900 p-6 rounded-[2rem] font-medium flex items-center gap-4 shadow-sm"
           >
             <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
               <span className="material-symbols-outlined">verified_user</span>
             </div>
             <div>
               <p className="text-sm font-black text-amber-950 uppercase tracking-widest mb-1">Identity Verification Pending</p>
               <p className="text-xs text-amber-700/80 leading-relaxed font-bold">Your profile is currently being synchronized with our quality standards. You will become visible in the Sanctuary once approved.</p>
             </div>
           </motion.div>
        )}

        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl font-manrope font-black text-emerald-950 tracking-tight mb-3">Welcome back, {userFirstName}.</h1>
            <p className="text-emerald-700/60 text-lg font-medium">Your mentorship sanctuary is active and ready for wisdom exchange.</p>
          </div>
          {pendingSessions.length > 0 ? (
            <div className="px-8 py-4 bg-emerald-50 border border-emerald-100 shadow-ambient rounded-3xl flex items-center gap-4 animate-bounce-slow">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-emerald-900 uppercase tracking-[0.2em]">{pendingSessions.length} New Requests Awaiting</span>
            </div>
          ) : (
            <div className="px-8 py-4 bg-white/50 border border-emerald-100/30 rounded-3xl flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-emerald-200"></div>
              <span className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em]">Sanctuary in Harmony</span>
            </div>
          )}
        </header>

        {pendingSessions.length > 0 && (
           <section className="mb-20">
             <div className="flex items-center gap-4 mb-10">
               <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                 <Bell size={24} />
               </div>
               <h2 className="text-3xl font-manrope font-black text-emerald-950">Pending Connections</h2>
             </div>
             
             <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {pendingSessions.map(session => (
                  <div key={session._id} className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10 flex flex-col gap-8 hover:shadow-xl transition-all group">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-5">
                         <div className="w-16 h-16 rounded-[1.5rem] signature-gradient text-white flex items-center justify-center font-black text-2xl shadow-xl shadow-emerald-900/10">
                           {session.mentee?.fullName?.charAt(0)}
                         </div>
                         <div>
                           <h3 className="text-xl font-manrope font-black text-emerald-950 leading-none mb-2">{session.mentee?.fullName}</h3>
                           <p className="text-[10px] font-black text-emerald-700/40 uppercase tracking-widest">{session.topic}</p>
                         </div>
                      </div>
                      <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-full uppercase tracking-widest border border-emerald-100">Request</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 p-6 bg-emerald-50/30 rounded-[2rem] border border-emerald-100/20">
                       <div className="space-y-1">
                          <p className="text-[9px] font-black text-emerald-900/30 uppercase tracking-widest">Temporal Sync</p>
                          <p className="text-sm font-black text-emerald-950 flex items-center gap-2">
                             <span className="material-symbols-outlined text-[18px] text-emerald-300">calendar_today</span>
                             {new Date(session.startTime).toLocaleDateString([], {month: 'short', day: 'numeric'})}
                          </p>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[9px] font-black text-emerald-900/30 uppercase tracking-widest">Precise Time</p>
                          <p className="text-sm font-black text-emerald-950 flex items-center gap-2">
                             <span className="material-symbols-outlined text-[18px] text-emerald-300">schedule</span>
                             {new Date(session.startTime).toLocaleTimeString([], {timeStyle: 'short'})}
                          </p>
                       </div>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => handleConfirm(session._id)} 
                        disabled={confirmingId === session._id} 
                        className="flex-[2] signature-gradient text-white font-black text-[11px] uppercase tracking-widest py-5 rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-emerald-900/10 flex items-center justify-center gap-3 disabled:opacity-50"
                      >
                        {confirmingId === session._id ? <Loader className="animate-spin" size={20}/> : <Check size={18} />} Accept Sync
                      </button>
                      <button 
                        onClick={() => handleReject(session._id)} 
                        className="flex-1 bg-white border border-red-100 text-red-500 font-black text-[11px] uppercase tracking-widest py-5 rounded-2xl hover:bg-red-50 transition-all active:scale-95"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
             </div>
           </section>
        )}

        <div className="grid grid-cols-12 gap-10">
          {/* Impact Stats */}
          <section className="col-span-12 lg:col-span-8 bg-white rounded-[3.5rem] p-12 shadow-ambient border border-emerald-100/10 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-3xl font-manrope font-black text-emerald-950 mb-2">Mentorship Resonance</h2>
                <p className="text-emerald-700/60 font-medium">Your historical impact and quality metrics.</p>
              </div>
              <div className="text-right">
                <div className="text-6xl font-manrope font-black text-emerald-600 mb-2">
                  {profile?.profile?.totalReviews || 0}
                </div>
                <div className="flex items-center justify-end gap-2 text-emerald-600">
                  <Star size={16} fill="currentColor" />
                  <span className="font-black text-xs uppercase tracking-widest">{profile?.profile?.rating?.toFixed(1) || "5.0"} Rating</span>
                </div>
              </div>
            </div>
            
            <div className="w-full h-80 bg-emerald-50/20 rounded-[2.5rem] border border-emerald-100/50 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
               <div className="text-center relative z-10 px-10">
                  <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-6 text-emerald-600 border border-emerald-50 group-hover:scale-110 transition-transform duration-700">
                     <Activity size={32} />
                  </div>
                  <p className="text-emerald-950 font-black text-lg mb-2">Synchronizing Trajectories</p>
                  <p className="text-emerald-700/60 text-sm font-medium max-w-sm mx-auto leading-relaxed">
                     Your visual impact maps are currently being generated. Analytics will manifest as you continue to exchange wisdom.
                  </p>
               </div>
            </div>
          </section>

          {/* Side Panels */}
          <section className="col-span-12 lg:col-span-4 flex flex-col gap-10">
            <div className="bg-emerald-950 text-white rounded-[3rem] p-12 shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-700">
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-40">Cumulative Impact</p>
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-7xl font-manrope font-black group-hover:scale-110 transition-transform duration-500 block origin-left">
                    {completedSessionsCount}
                  </span>
                  <span className="text-emerald-400 font-black uppercase tracking-widest text-[10px]">Syncs Completed</span>
                </div>
                <p className="text-xs font-medium text-emerald-100/60 leading-relaxed">Successful mentorship exchanges facilitated within the Sanctuary.</p>
              </div>
              <Sparkles size={180} className="absolute -right-12 -bottom-12 opacity-5 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />
            </div>

            <div className="bg-white rounded-[3rem] p-12 border border-emerald-100/30 shadow-ambient">
              <h3 className="text-xl font-manrope font-black text-emerald-950 mb-10 leading-none">Fast Pathways</h3>
              <div className="space-y-4">
                {[
                  { label: 'Temporal Slots', icon: Calendar, href: '/mentor/availability', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Session Legacy', icon: History, href: '/mentor/sessions', color: 'text-purple-600', bg: 'bg-purple-50' }
                ].map((link, i) => (
                  <Link key={i} href={link.href} className="group flex items-center justify-between p-2 bg-emerald-50/30 hover:bg-white rounded-[1.5rem] border border-transparent hover:border-emerald-100 hover:shadow-xl transition-all active:scale-95">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 ${link.bg} ${link.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                         <link.icon size={22} />
                      </div>
                      <span className="font-black text-sm text-emerald-950/70 group-hover:text-emerald-950 uppercase tracking-widest">{link.label}</span>
                    </div>
                    <ArrowRight size={18} className="text-emerald-200 group-hover:text-emerald-600 transition-all mr-4" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section className="col-span-12 bg-white rounded-[4rem] p-12 md:p-16 border border-emerald-100/10 shadow-ambient">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-manrope font-black text-emerald-950 mb-2">Next in Sanctuary</h2>
                <p className="text-emerald-700/60 font-medium">Your confirmed upcoming growth synchronization sessions.</p>
              </div>
              <Link href="/mentor/sessions" className="group flex items-center gap-3 px-8 py-4 bg-emerald-50 text-emerald-700 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-100 transition-all">
                Full Trajectory <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {upcomingSessions.length === 0 ? (
               <div className="bg-emerald-50/20 py-24 rounded-[3rem] text-center border border-emerald-100/50">
                  <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-emerald-100 shadow-xl">
                    <span className="material-symbols-outlined text-[48px]">event_busy</span>
                  </div>
                  <h3 className="text-2xl font-manrope font-black text-emerald-950 mb-3">Sanctuary is Quiet</h3>
                  <p className="text-emerald-700/60 font-medium max-w-sm mx-auto leading-relaxed">No upcoming confirmed sessions. Your availability is open for new growth syncs.</p>
               </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                {upcomingSessions.map((session, idx) => (
                  <div key={session._id} className="bg-[#f6faf6]/30 p-10 rounded-[3rem] border border-emerald-100/30 group hover:bg-white hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 signature-gradient opacity-5 rounded-bl-[100px]"></div>
                    
                    <div className="flex justify-between items-start mb-8 relative z-10">
                      <div className="px-5 py-2.5 bg-white rounded-2xl text-[10px] font-black text-emerald-700 shadow-sm border border-emerald-50 uppercase tracking-widest">
                        {new Date(session.startTime).toLocaleDateString([], { month: 'short', day: 'numeric' })} • {new Date(session.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    <h4 className="text-2xl font-manrope font-black text-emerald-950 mb-10 line-clamp-2 leading-tight relative z-10">{session.topic}</h4>
                    
                    <div className="flex items-center justify-between pt-8 border-t border-emerald-100/50 relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl signature-gradient flex items-center justify-center text-white text-lg font-black shadow-lg shadow-emerald-900/10">
                          {session.mentee?.fullName?.charAt(0)}
                        </div>
                        <div>
                          <p className="text-[9px] font-black text-emerald-900/30 uppercase tracking-[0.2em] mb-1 leading-none">Mentee</p>
                          <p className="text-base font-black text-emerald-950 leading-none">{session.mentee?.fullName}</p>
                        </div>
                      </div>
                      {session.zoomLink && (
                        <a href={session.zoomLink} target="_blank" className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
                           <Video size={22} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </MentorLayout>
  );
}
