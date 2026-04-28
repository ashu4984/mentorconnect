'use client';

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getMyBookings, confirmSession, rejectSession } from "@/lib/api/bookings";
import toast from "react-hot-toast";
import Link from "next/link";
import { Loader, Calendar, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { MentorLayout } from "@/components/layout/mentor-layout";
import { motion } from "framer-motion";

export default function MentorSessionsPage() {
  const { user, role, isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState([]);
  const [confirmingId, setConfirmingId] = useState(null);
  const [activeTab, setActiveTab] = useState("upcoming");

  useEffect(() => {
    if (isAuthenticated) {
      loadSessions();
      // Auto-refresh every 30 seconds
      const interval = setInterval(loadSessions, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  const loadSessions = async () => {
    try {
      const data = await getMyBookings();
      setSessions(data);
    } catch (error) {
      console.error("Mentor Sessions API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmSession = async (sessionId) => {
    setConfirmingId(sessionId);
    try {
      const updatedSession = await confirmSession(sessionId);

      setSessions((prev) =>
        prev.map((s) =>
          (s._id === sessionId || s.id === sessionId)
            ? {
              ...s,
              ...updatedSession,
              status: "confirmed",
              zoomLink: updatedSession.zoomLink,
            }
            : s
        )
      );

      toast.success("Session confirmed! Zoom link generated.");

    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to confirm session");
    } finally {
      setConfirmingId(null);
    }
  };

  const handleRejectSession = async (sessionId) => {
    try {
      await rejectSession(sessionId, "Schedule conflict");
      toast.success("Session rejected");
      loadSessions();
    } catch (error) {
      toast.error("Failed to reject session");
    }
  };

  const handleJoinSession = (zoomLink) => {
    if (zoomLink) {
      window.open(zoomLink, "_blank");
    } else {
      toast.error("Zoom link not available");
    }
  };

  const now = new Date();
  const upcoming = sessions.filter((s) => s.status === "confirmed" && new Date(s.startTime) > now);
  const pending = sessions.filter((s) => s.status === "pending");
  const completed = sessions.filter((s) => s.status === "completed");
  const rejected = sessions.filter((s) => s.status === "rejected" || s.status === "cancelled");

  const getActiveList = () => {
    switch (activeTab) {
      case "upcoming": return upcoming;
      case "pending": return pending;
      case "completed": return completed;
      case "rejected": return rejected;
      default: return [];
    }
  };

  const activeList = getActiveList();

  return (
    <MentorLayout>
      <div className="font-plus-jakarta text-emerald-950 animate-in fade-in duration-1000">
        <header className="mb-12">
          <h1 className="text-5xl font-manrope font-black text-emerald-950 tracking-tight mb-3">Meeting Sanctuary</h1>
          <p className="text-emerald-700/60 text-lg font-medium">Manage your professional trajectories and connection requests.</p>
        </header>

        {/* Custom Tabs */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-none">
          {[
            { id: "upcoming", label: "Confirmed Syncs", count: upcoming.length, icon: "event", activeClass: "signature-gradient text-white shadow-xl shadow-emerald-900/10" },
            { id: "pending", label: "New Requests", count: pending.length, icon: "hourglass_empty", activeClass: "bg-amber-500 text-white shadow-xl shadow-amber-500/20", highlight: pending.length > 0 },
            { id: "completed", label: "Past Journeys", count: completed.length, icon: "task_alt", activeClass: "bg-emerald-900 text-white shadow-xl" },
            { id: "rejected", label: "Archived", count: rejected.length, icon: "block", activeClass: "bg-slate-900 text-white" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-8 py-4 rounded-[1.75rem] font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap relative active:scale-95 ${activeTab === tab.id
                  ? tab.activeClass
                  : "bg-white text-emerald-950/40 hover:text-emerald-950 border border-emerald-100/50 shadow-ambient"
                }`}
            >
              {tab.highlight && activeTab !== tab.id && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full animate-ping border-2 border-white"></span>
              )}
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              {tab.label}
              <span className={`ml-2 px-3 py-0.5 rounded-full text-[9px] font-black ${activeTab === tab.id ? 'bg-white/20' : 'bg-emerald-50 text-emerald-700/40'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Active List */}
        <div className="space-y-10">
          {activeList.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-emerald-100 rounded-[4rem] py-32 text-center shadow-ambient">
              <div className="w-24 h-24 bg-emerald-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-emerald-100">
                <span className="material-symbols-outlined text-[48px]">{activeTab === 'rejected' ? 'block' : 'event_busy'}</span>
              </div>
              <h3 className="text-3xl font-manrope font-black text-emerald-950 mb-3">Silent Sanctuary</h3>
              <p className="text-emerald-700/40 font-black text-[10px] uppercase tracking-widest max-w-sm mx-auto">No {activeTab} encounters found in this temporal slice.</p>
            </div>
          ) : (
            activeList.map((session, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                key={session._id || session.id} 
                className="bg-white p-10 rounded-[3.5rem] shadow-ambient border border-emerald-100/10 flex flex-col lg:flex-row gap-12 hover:shadow-2xl transition-all relative overflow-hidden group"
              >
                {/* Visual Accent */}
                <div className={`absolute left-0 top-0 bottom-0 w-3 ${
                    session.status === 'confirmed' ? 'signature-gradient' :
                    session.status === 'pending' ? 'bg-amber-400' :
                    session.status === 'completed' ? 'bg-emerald-950' : 'bg-slate-400'
                  }`} />

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 text-[9px] font-black text-emerald-900/30 uppercase tracking-[0.2em] mb-8">
                    <span className="flex items-center gap-2 bg-emerald-50 px-5 py-2 rounded-full border border-emerald-100"><Calendar size={14} className="text-emerald-600" /> {new Date(session.startTime).toLocaleDateString()}</span>
                    <span className="flex items-center gap-2 bg-emerald-50 px-5 py-2 rounded-full border border-emerald-100"><Clock size={14} className="text-emerald-600" /> {new Date(session.startTime).toLocaleTimeString([], { timeStyle: 'short' })}</span>
                  </div>

                  <h3 className="text-3xl font-manrope font-black text-emerald-950 mb-8 leading-tight">{session.topic}</h3>

                  <div className="bg-[#f6faf6] rounded-[2.5rem] p-8 flex items-center gap-6 border border-emerald-50">
                    <div className="w-16 h-16 rounded-2xl signature-gradient flex items-center justify-center font-black text-white text-2xl shadow-xl">
                      {session.mentee?.fullName?.charAt(0) || "U"}
                    </div>
                    <div>
                      <p className="font-manrope font-black text-xl text-emerald-950 leading-none mb-2">{session.mentee?.fullName || "Mentee User"}</p>
                      <p className="text-[10px] font-black text-emerald-900/30 uppercase tracking-widest">{session.mentee?.email || "No email synchronized"}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 min-w-[280px] justify-center">
                  {session.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleConfirmSession(session._id || session.id)}
                        disabled={confirmingId === (session._id || session.id)}
                        className="w-full signature-gradient text-white font-black text-[10px] uppercase tracking-widest py-6 px-8 rounded-[1.75rem] shadow-xl shadow-emerald-900/10 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                      >
                        {confirmingId === (session._id || session.id) ? (
                          <Loader className="animate-spin w-5 h-5" />
                        ) : (
                          <>Seal Connection</>
                        )}
                      </button>
                      <button
                        onClick={() => handleRejectSession(session._id || session.id)}
                        className="w-full bg-slate-50 text-slate-400 font-black text-[10px] uppercase tracking-widest py-6 px-8 rounded-[1.75rem] hover:bg-slate-100 transition-all active:scale-95"
                      >
                        Decline Request
                      </button>
                    </>
                  )}

                  {session.status === "confirmed" && session.zoomLink && (
                    <button
                      onClick={() => handleJoinSession(session.zoomLink)}
                      className="w-full signature-gradient text-white font-black text-[10px] uppercase tracking-widest py-6 px-8 rounded-[1.75rem] shadow-xl shadow-emerald-900/10 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                    >
                      Virtual Sanctuary
                    </button>
                  )}

                  {session.status === "confirmed" && !session.zoomLink && (
                    <div className="w-full bg-emerald-50 text-emerald-700/40 font-black text-[10px] uppercase tracking-widest py-6 px-8 rounded-[1.75rem] flex items-center justify-center gap-3 border border-emerald-100 border-dashed">
                      <Loader className="animate-spin w-4 h-4" /> Syncing Space
                    </div>
                  )}

                  {session.status === "rejected" || session.status === "cancelled" ? (
                    <div className="w-full bg-slate-50 text-slate-300 font-black text-[9px] uppercase tracking-widest text-center py-6 px-8 rounded-[1.75rem] border border-slate-100">
                      Sync Terminated
                    </div>
                  ) : null}

                  {session.status === "completed" && (
                    <div className="w-full bg-emerald-950 text-white font-black text-[9px] uppercase tracking-widest text-center py-6 px-8 rounded-[1.75rem] shadow-xl">
                      Impact Achieved
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </MentorLayout>
  );
}
