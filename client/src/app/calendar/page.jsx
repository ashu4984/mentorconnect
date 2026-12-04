"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getMyBookings } from "@/lib/api/bookings";
import { useRouter } from "next/navigation";
import { Loader, ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Video, User } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { MenteeLayout } from "@/components/layout/mentee-layout";
import { MentorLayout } from "@/components/layout/mentor-layout";

export default function CalendarPage() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDaySessions, setSelectedDaySessions] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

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
      setSessions(data);
      // Initialize with today's sessions
      updateSelectedDaySessions(new Date(), data);
    } catch (error) {
      toast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  const updateSelectedDaySessions = (date, allSessions) => {
    const dateStr = date.toDateString();
    const daySessions = allSessions.filter(s => new Date(s.startTime).toDateString() === dateStr);
    setSelectedDaySessions(daySessions);
    setSelectedDate(date);
  };

  const daysInMonth = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const date = new Date(year, month, 1);
    const days = [];
    
    // Padding for start of month
    const firstDayIndex = date.getDay();
    for (let i = 0; i < firstDayIndex; i++) {
        days.push(null);
    }
    
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  }, [currentMonth]);

  const nextMonth = () => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  };
  const prevMonth = () => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  }

  const hasSessionOnDay = (day) => {
    if (!day) return null;
    const dateStr = day.toDateString();
    const daySessions = sessions.filter(s => new Date(s.startTime).toDateString() === dateStr);
    if (daySessions.length === 0) return null;
    
    // Return status of first session
    return daySessions[0].status;
  };

  if (authLoading || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#f6faf6]">
         <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
         <p className="mt-4 text-emerald-900 font-bold">Synchronizing Sanctuary...</p>
      </div>
    );
  }

  const DashboardContent = (
    <div className="font-plus-jakarta">
      <header className="mb-12">
        <h1 className="text-5xl font-extrabold font-manrope tracking-tight mb-2">My Calendar</h1>
        <p className="text-emerald-700/60 font-medium">Your temporal sanctuary for synchronized growth.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* MONTH VIEW CALENDAR */}
        <div className="lg:col-span-8 flex flex-col gap-6">
           <div className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
              <div className="flex items-center justify-between mb-10">
                 <div>
                    <h2 className="text-4xl font-manrope font-black text-emerald-950">
                        {currentMonth.toLocaleString('default', { month: 'long' })} <span className="text-emerald-900/20">{currentMonth.getFullYear()}</span>
                    </h2>
                    <p className="text-emerald-700/40 font-bold text-[10px] uppercase tracking-[0.2em] mt-2">Temporal Synchronization</p>
                 </div>
                 <div className="flex gap-3">
                    <button onClick={prevMonth} className="p-4 rounded-2xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors shadow-sm"><ChevronLeft className="w-5 h-5"/></button>
                    <button onClick={nextMonth} className="p-4 rounded-2xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors shadow-sm"><ChevronRight className="w-5 h-5"/></button>
                 </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <div key={d} className="text-center text-[10px] font-black text-emerald-900/30 uppercase tracking-widest py-4">{d}</div>
                ))}
                {daysInMonth.map((day, idx) => {
                    const status = hasSessionOnDay(day);
                    const isToday = day && day.toDateString() === new Date().toDateString();
                    const isSelected = day && day.toDateString() === selectedDate.toDateString();
                    
                    return (
                        <div key={idx} className="aspect-square flex items-center justify-center p-1">
                            {day ? (
                                <button 
                                    onClick={() => updateSelectedDaySessions(day, sessions)}
                                    className={`w-full h-full rounded-[1.25rem] text-sm font-black transition-all duration-300 relative group
                                        ${isSelected ? 'day-active' : (isToday ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm' : 'bg-white border border-emerald-50 text-emerald-900/60 hover:bg-emerald-50/50')}
                                    `}
                                >
                                    {day.getDate()}
                                    {status && (
                                        <div className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full shadow-sm
                                            ${status === 'confirmed' ? 'bg-emerald-500' : 'bg-amber-500'}
                                        `}></div>
                                    )}
                                    {isToday && !isSelected && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse"></div>}
                                </button>
                            ) : (
                                <div className="w-full h-full"></div>
                            )}
                        </div>
                    )
                })}
              </div>
           </div>
        </div>

        {/* SIDE DETAIL VIEW */}
        <div className="lg:col-span-4 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-emerald-950 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden"
            >
                <div className="absolute -right-12 -top-12 opacity-5 rotate-12"><CalendarIcon size={200}/></div>
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-4">{selectedDate.toLocaleString('default', { weekday: 'long' })}</p>
                <h3 className="text-3xl font-manrope font-black tracking-tight">{selectedDate.toLocaleDateString('default', { day: 'numeric', month: 'long' })}</h3>
                <div className="mt-8 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs font-bold text-emerald-400/60 uppercase tracking-widest">{selectedDaySessions.length} Transitions</span>
                </div>
            </motion.div>

            <div className="flex-grow space-y-6">
                {selectedDaySessions.length === 0 ? (
                    <div className="bg-white/50 border border-dashed border-emerald-200 rounded-[3rem] p-12 text-center flex flex-col items-center justify-center py-20">
                        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-6"><CalendarIcon className="w-8 h-8 text-emerald-300"/></div>
                        <p className="text-emerald-950 font-black font-manrope text-lg">Stillness found.</p>
                        <p className="text-emerald-700/40 text-xs font-bold uppercase tracking-widest mt-2">No journeys today</p>
                    </div>
                ) : (
                    selectedDaySessions.map((session, sIdx) => {
                        const isMentor = user?.role === 'mentor';
                        const otherPerson = isMentor ? session.mentee : session.mentor;
                        const startTime = new Date(session.startTime);
                        
                        return (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: sIdx * 0.1 }}
                              key={session._id} 
                              className="bg-white rounded-[2.5rem] p-8 shadow-ambient border border-emerald-100/10 group hover:shadow-xl transition-all"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                                        <Clock size={14}/>
                                        {startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${session.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {session.status}
                                    </span>
                                </div>
                                
                                <h4 className="text-xl font-manrope font-black text-emerald-950 mb-6 group-hover:text-emerald-600 transition-colors">{session.topic || "Mentorship Session"}</h4>
                                
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 rounded-2xl signature-gradient flex items-center justify-center text-white font-black text-xl shadow-lg">
                                        {otherPerson?.fullName?.charAt(0) || "M"}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-emerald-900/20 uppercase tracking-widest">{isMentor ? 'Mentee' : 'Mentor'}</p>
                                        <p className="font-bold text-emerald-950">{otherPerson?.fullName || "Member"}</p>
                                    </div>
                                </div>

                                {session.status === 'confirmed' ? (
                                    <button 
                                        onClick={() => window.open(session.zoomLink, '_blank')}
                                        className="w-full py-5 signature-gradient text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-emerald-900/10 hover:opacity-90 transition-all active:scale-95"
                                    >
                                        <Video size={18}/> Join Digital Sanctuary
                                    </button>
                                ) : (
                                    <div className="w-full py-5 bg-emerald-50 text-emerald-900/20 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
                                        <Clock size={18}/> Awaiting Seal
                                    </div>
                                )}
                            </motion.div>
                        )
                    })
                )}
            </div>
        </div>
      </div>
    </div>
  );

  const Layout = user?.role === 'mentor' ? MentorLayout : MenteeLayout;

  return (
    <Layout>
      {DashboardContent}
    </Layout>
  );
}
