"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getMyBookings, completeSession } from "@/lib/api/bookings";
import { MenteeLayout } from "@/components/layout/mentee-layout";
import { MentorLayout } from "@/components/layout/mentor-layout";
import toast from "react-hot-toast";
import Link from "next/link";
import { Loader, Star, Calendar, Clock, Video, Plus, ReceiptText } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function MySessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, isAuthenticated, loading: authLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadSessions();
    }
  }, [isAuthenticated]);

  const loadSessions = async () => {
    try {
      const data = await getMyBookings();
      
      if (data.length === 0) {
        // Mock data for momentum
        const mockData = [
          {
            _id: 'mock_u1',
            topic: 'Microservices & Distributed Systems',
            status: 'confirmed',
            startTime: new Date(Date.now() + 86400000),
            mentor: { _id: '64d2a7f5a1e2b4c5d6e7f8a1', fullName: 'Dr. Elizabeth Chen', expertise: ['Cloud Architecture'] },
            zoomLink: 'https://zoom.us/test-sanctuary',
            isPaid: true
          },
          {
            _id: 'mock_p1',
            topic: 'Database Optimization Strategies',
            status: 'completed',
            startTime: new Date(Date.now() - 604800000),
            mentor: { _id: '64d2a7f5a1e2b4c5d6e7f8a3', fullName: 'Aria Sterling', expertise: ['Backend'] },
            reviewedByMentee: true
          },
          {
            _id: 'mock_p2',
            topic: 'Career Growth Workshop',
            status: 'completed',
            startTime: new Date(Date.now() - 1209600000),
            mentor: { _id: '64d2a7f5a1e2b4c5d6e7f8a4', fullName: 'James Wilson', expertise: ['Leadership'] },
            reviewedByMentee: false
          }
        ];
        setSessions(mockData);
      } else {
        setSessions(data);
      }
    } catch (error) {
      toast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  const handleReschedule = (session) => {
    const mentorId = session.mentor?._id || session.mentor;
    router.push(`/mentors/${mentorId}?reschedule=${session._id}`);
  };

  const handleJoinSession = (zoomLink) => {
    window.open(zoomLink || "https://zoom.us/test", "_blank");
    toast.success("Opening meeting room...");
  };

  const handleReviewClick = (session) => {
    router.push(`/reviews/submit/${session._id}`);
  };

  const upcomingSessions = sessions.filter((s) => s.status === "pending" || s.status === "confirmed");
  const completedSessions = sessions.filter((s) => s.status === "completed" || s.status === "cancelled");

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f6faf6]">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const DashboardContent = (
    <div className="font-plus-jakarta">
      <header className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl font-extrabold font-manrope tracking-tight mb-2">My Sessions</h1>
            <p className="text-emerald-700/60 font-medium">Your digital sanctuary for growth and mentorship reflection.</p>
          </div>
          <div className="flex bg-emerald-50 p-1.5 rounded-2xl border border-emerald-100/50">
            {['upcoming', 'past'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)} 
                className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-emerald-700' : 'text-emerald-700/40 hover:text-emerald-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <AnimatePresence mode="wait">
          {activeTab === "upcoming" ? (
            upcomingSessions.length === 0 ? (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="col-span-full text-center py-20 bg-white/50 rounded-[3rem] border-2 border-dashed border-emerald-100">
                 <p className="text-emerald-700/40 text-lg font-bold">No upcoming journeys scheduled.</p>
                 <button onClick={() => router.push("/search")} className="mt-4 px-8 py-3 rounded-xl signature-gradient text-white font-bold shadow-lg active:scale-95 transition-all">Find a Mentor</button>
              </motion.div>
            ) : (
              upcomingSessions.map((session, index) => (
                <motion.div 
                  key={session._id} 
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`group bg-white p-8 rounded-[2.5rem] shadow-ambient border border-emerald-50/50 transition-all hover:scale-[1.02] flex flex-col ${index === 0 ? 'xl:col-span-2' : ''}`}
                >
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl signature-gradient flex items-center justify-center text-white font-black text-2xl shadow-lg">
                        {session.mentor?.fullName?.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold font-manrope text-xl">{session.mentor?.fullName}</h3>
                        <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">{session.mentor?.expertise?.[0] || 'Expert'}</p>
                      </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${session.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {session.status}
                    </span>
                  </div>

                  <p className="text-emerald-950/70 leading-relaxed mb-8 font-medium">
                    <span className="text-emerald-950 font-extrabold">Focus:</span> {session.topic}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                     <div className="p-4 bg-emerald-50/30 rounded-2xl border border-emerald-100/10 flex items-center gap-3">
                        <Calendar size={18} className="text-emerald-600" />
                        <span className="text-sm font-bold">{new Date(session.startTime).toLocaleDateString()}</span>
                     </div>
                     <div className="p-4 bg-emerald-50/30 rounded-2xl border border-emerald-100/10 flex items-center gap-3">
                        <Clock size={18} className="text-emerald-600" />
                        <span className="text-sm font-bold">{new Date(session.startTime).toLocaleTimeString([], {timeStyle: 'short'})}</span>
                     </div>
                  </div>

                  <div className="mt-auto flex gap-3">
                    {session.status === "confirmed" ? (
                      <button onClick={() => handleJoinSession(session.zoomLink)} className="flex-[2] py-4 signature-gradient text-white font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-emerald-900/10 active:scale-95 transition-all">
                        <Video size={18} /> Join Sanctuary
                      </button>
                    ) : (
                      <button disabled className="flex-[2] py-4 bg-emerald-50 text-emerald-700/40 font-black text-xs uppercase tracking-widest rounded-2xl cursor-not-allowed">
                        Awaiting Seal
                      </button>
                    )}
                    <button onClick={() => handleReschedule(session)} className="flex-1 py-4 border border-emerald-100 text-emerald-700 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-emerald-50 transition-all active:scale-95">
                      Shift
                    </button>
                  </div>
                </motion.div>
              ))
            )
          ) : (
            completedSessions.length === 0 ? (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="col-span-full text-center py-20 bg-white/50 rounded-[3rem] border-2 border-dashed border-emerald-100">
                 <p className="text-emerald-700/40 text-lg font-bold">Your past reflections are empty.</p>
              </motion.div>
            ) : (
              completedSessions.map((session, index) => (
                <motion.div 
                  key={session._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-emerald-50/50 flex flex-col opacity-80 hover:opacity-100 transition-all hover:shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-6">
                     <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-lg">
                       {session.mentor?.fullName?.charAt(0)}
                     </div>
                     <div>
                       <h3 className="font-bold text-emerald-950">{session.topic}</h3>
                       <p className="text-[10px] font-black text-emerald-700/40 uppercase tracking-widest">With {session.mentor?.fullName}</p>
                     </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-emerald-50">
                     <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${session.status === 'completed' ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
                        <span className="text-[10px] font-black text-emerald-700/60 uppercase tracking-widest">{session.status}</span>
                     </div>
                     {session.status === "completed" && (
                       <button 
                         onClick={() => handleReviewClick(session)}
                         className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${session.reviewedByMentee ? 'bg-emerald-50 text-emerald-600' : 'signature-gradient text-white shadow-lg shadow-emerald-900/10 active:scale-95'}`}
                       >
                          {session.reviewedByMentee ? 'View Reflection' : 'Seal Wisdom'}
                       </button>
                     )}
                  </div>
                </motion.div>
              ))
            )
          )}
        </AnimatePresence>
      </div>

      {/* FAB */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => router.push("/search")} 
        className="fixed bottom-12 right-12 signature-gradient w-16 h-16 rounded-[1.75rem] shadow-2xl flex items-center justify-center text-white z-50 group"
      >
        <Plus size={24} />
        <span className="absolute right-full mr-4 bg-emerald-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 whitespace-nowrap transition-all pointer-events-none">New Journey</span>
      </motion.button>
    </div>
  );

  const Layout = user?.role === 'mentor' ? MentorLayout : MenteeLayout;

  return (
    <Layout>
      {DashboardContent}
    </Layout>
  );
}
