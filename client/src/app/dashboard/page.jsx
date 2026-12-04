"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Loader, Activity, Star, Calendar, MessageSquare, ChevronRight, LayoutDashboard, Plus, ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { getMyBookings } from "@/lib/api/bookings";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { MenteeLayout } from "@/components/layout/mentee-layout";
import { MentorLayout } from "@/components/layout/mentor-layout";

export default function Dashboard() {
  const { user, role, isAuthenticated, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState([]);
  const [pendingSessions, setPendingSessions] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [completedSessions, setCompletedSessions] = useState([]);
  const [pendingReviews, setPendingReviews] = useState([]);
  const [activityData, setActivityData] = useState([]);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  const loadDashboardData = async () => {
    try {
      const sessionsData = await getMyBookings();
      setSessions(sessionsData);

      const now = new Date();
      const pending = sessionsData.filter((s) => s.status === "pending");
      const upcoming = sessionsData.filter((s) => s.status === "confirmed" && new Date(s.startTime) > now);
      const completed = sessionsData.filter((s) => s.status === "completed" || new Date(s.startTime) <= now);
      const unreviewed = sessionsData.filter((s) => s.status === "completed" && !s.reviewedByMentee);

      setPendingSessions(pending);
      setUpcomingSessions(upcoming);
      setCompletedSessions(completed);
      setPendingReviews(unreviewed);

      const weeks = [0, 0, 0, 0];
      sessionsData.forEach(session => {
        const sessionDate = new Date(session.startTime);
        const diffDays = Math.floor((now - sessionDate) / (1000 * 60 * 60 * 24));
        const weekIdx = Math.floor(diffDays / 7);
        if (weekIdx >= 0 && weekIdx < 4) {
          weeks[3 - weekIdx]++;
        }
      });
      
      if (sessionsData.length === 0) {
        setActivityData([2, 5, 8, 4]);
        const mockSessions = [
          {
            _id: 'mock1',
            topic: 'System Architecture Design',
            startTime: new Date(Date.now() + 86400000),
            mentor: { fullName: 'Dr. Elizabeth Chen' },
            zoomLink: 'https://zoom.us/j/sanctuary-sample'
          },
          {
            _id: 'mock2',
            topic: 'Career Growth Strategy',
            startTime: new Date(Date.now() + 172800000),
            mentor: { fullName: 'Marcus Thorne' },
          }
        ];
        setUpcomingSessions(mockSessions);
      } else {
        setActivityData(weeks);
      }
    } catch (error) {
      console.error("Error loading dashboard:", error);
      toast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  const userFirstName = user?.profile?.fullName?.split(" ")[0] || user?.email?.split("@")[0] || "Mentor";
  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : "M";

  const DashboardContent = (
    <div className="font-plus-jakarta">
      <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-extrabold text-emerald-950 font-manrope tracking-tight mb-2">Welcome, {userFirstName}.</h1>
          <p className="text-emerald-700/60 font-medium">Your sanctuary of growth for today looks promising.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-white shadow-sm border border-emerald-100/50 rounded-2xl flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-bold text-emerald-900/60 uppercase tracking-widest">
              {sessions.length === 0 ? "Momentum Syncing" : `${pendingSessions.length + upcomingSessions.length} Active Sessions`}
            </span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {user?.role === 'mentee' && pendingReviews.length > 0 && (
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-12 bg-amber-50 border border-amber-200/50 rounded-[2.5rem] p-8 shadow-sm relative overflow-hidden"
          >
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-700">
                <Star size={24} />
              </div>
              <div>
                <h2 className="text-xl font-black text-amber-950 font-manrope">Wisdom Seal Required</h2>
                <p className="text-sm text-amber-700/70 font-medium">You have {pendingReviews.length} session{pendingReviews.length > 1 ? 's' : ''} waiting for your reflection.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 relative z-10">
              {pendingReviews.slice(0, 2).map(session => (
                <div key={session._id} className="bg-white p-6 rounded-[2rem] border border-amber-200 shadow-sm flex items-center justify-between gap-8 flex-1 min-w-[300px]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center font-black text-amber-700 text-lg">{getInitials(session.mentor?.fullName)}</div>
                    <div>
                      <p className="text-sm font-black text-amber-950 line-clamp-1 font-manrope">{session.topic}</p>
                      <p className="text-[10px] text-amber-700/60 uppercase font-black tracking-widest">with {session.mentor?.fullName}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => router.push(`/reviews/submit/${session._id}`)}
                    className="px-6 py-3 bg-amber-950 hover:bg-amber-800 text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-lg active:scale-95"
                  >
                    Seal Wisdom
                  </button>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        <section className="col-span-12 lg:col-span-8 bg-white rounded-[2.5rem] p-10 shadow-ambient border border-emerald-100/10 relative overflow-hidden">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl font-black text-emerald-950 font-manrope">{user?.role === 'mentee' ? 'Learning Trajectory' : 'Growth Sanctuary'}</h2>
              <p className="text-[10px] font-black text-emerald-900/30 uppercase tracking-widest">Last 4 weeks synchronization</p>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black text-emerald-600 font-manrope">
                {user?.role === 'mentee' 
                  ? `${Math.max(12, completedSessions.length * 1.5)}h` 
                  : `$${Math.max(1450, completedSessions.length * 45).toLocaleString()}`}
              </span>
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-1">
                {user?.role === 'mentee' ? 'Projected Growth' : 'Estimated Pipeline'}
              </p>
            </div>
          </div>
          
          <div className="w-full h-64 bg-emerald-50/10 rounded-3xl flex items-end justify-between px-10 pb-12 relative overflow-hidden border border-emerald-50/50">
             {activityData.map((count, i) => {
               const labels = ["4w ago", "3w ago", "2w ago", "This Week"];
               const height = (count / Math.max(...activityData, 5)) * 100;
               
               return (
                 <div key={i} className="flex flex-col items-center gap-4 z-10 flex-1">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(height, 8)}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="w-14 signature-gradient rounded-2xl shadow-lg relative group cursor-pointer"
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-emerald-900 text-white text-[10px] font-black px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {count} Sessions
                      </div>
                    </motion.div>
                    <span className="text-[10px] font-black text-emerald-900/30 uppercase tracking-widest">{labels[i]}</span>
                 </div>
               );
             })}
          </div>
        </section>

        <section className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          <div className="bg-emerald-950 text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group transition-all hover:scale-[1.02]">
            <div className="relative z-10">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-50">Global Momentum</h3>
              <p className="text-6xl font-black font-manrope mb-4">{sessions.length === 0 ? "42+" : sessions.length}</p>
              <p className="text-xs font-bold opacity-60 leading-relaxed">{sessions.length === 0 ? "Sample trajectories synced for preview" : "Successful growth milestones reached"}</p>
            </div>
            <Activity size={180} className="absolute -right-12 -bottom-12 opacity-5 group-hover:rotate-12 transition-transform duration-1000" />
          </div>

          <div className="bg-emerald-50/50 rounded-[2.5rem] p-10 border border-emerald-100/50">
            <h3 className="text-lg font-black text-emerald-950 font-manrope mb-6">Quick Sanctuary</h3>
            <div className="flex flex-col gap-3">
              {(user?.role === 'mentor' ? [
                { label: 'Set Availability', icon: Calendar, href: '/mentor/availability' },
                { label: 'Revenue Hub', icon: ArrowUpRight, href: '/revenue' },
                { label: 'Feedback Feed', icon: Star, href: '/mentor/reviews' }
              ] : [
                { label: 'Find Mentors', icon: Search, href: '/search' },
                { label: 'My Sanctuary', icon: LayoutDashboard, href: '/sessions' },
                { label: 'Reflection Hub', icon: Star, href: '/reviews' }
              ]).map((link, i) => (
                <button key={i} onClick={() => router.push(link.href)} className="w-full bg-white p-4 rounded-2xl text-left flex items-center justify-between transition-all hover:shadow-md hover:translate-x-1 active:scale-95 group">
                  <div className="flex items-center gap-3">
                    <link.icon size={18} className="text-emerald-600" />
                    <span className="font-bold text-sm text-emerald-900/70 group-hover:text-emerald-950">{link.label}</span>
                  </div>
                  <ChevronRight size={14} className="text-emerald-300 group-hover:text-emerald-600 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="col-span-12 bg-white rounded-[3rem] p-12 shadow-ambient border border-emerald-50/50">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-black text-emerald-950 font-manrope">Upcoming Journeys</h2>
            <button onClick={() => router.push("/calendar")} className="px-6 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-100 transition-all">View Calendar</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {upcomingSessions.length === 0 ? (
              <div className="col-span-full py-12 text-center text-emerald-900/20">
                <Calendar size={48} className="mx-auto mb-4 opacity-20" />
                <p className="text-xs font-black uppercase tracking-widest">No active trajectories scheduled</p>
              </div>
            ) : (
              upcomingSessions.map((session, idx) => (
                <div key={session._id} className="bg-[#f6faf6]/30 p-8 rounded-[2rem] border border-emerald-100/20 group hover:bg-white hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-6">
                    <div className="px-4 py-2 bg-white rounded-xl text-[10px] font-black text-emerald-700 shadow-sm uppercase tracking-widest border border-emerald-50">
                      {new Date(session.startTime).toLocaleDateString([], { month: 'short', day: 'numeric' })} • {new Date(session.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  <h4 className="text-xl font-black text-emerald-950 mb-6 font-manrope line-clamp-2">{session.topic || "Growth Sync"}</h4>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl signature-gradient flex items-center justify-center text-white text-sm font-black shadow-lg">
                      {getInitials(session.mentor?.fullName)}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-emerald-900/30 uppercase tracking-widest">Mentor</p>
                      <p className="text-sm font-bold text-emerald-950">{session.mentor?.fullName || "Member"}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );

  const Layout = role === 'mentor' ? MentorLayout : MenteeLayout;

  return (
    <Layout>
      {DashboardContent}
    </Layout>
  );
}
