'use client';

import { useEffect, useState, useMemo } from "react";
import { Loader, ChevronLeft, ChevronRight, Clock, Plus, Trash2, Calendar as CalendarIcon, Info, Save, Sparkles, RotateCcw } from "lucide-react";
import { getMyMentorProfile, updateAvailability } from "@/lib/api/mentors";
import toast from "react-hot-toast";
import { formatDate, formatTime } from "@/lib/utils/date";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { MentorLayout } from "@/components/layout/mentor-layout";

export default function AvailabilityPage() {
  const { role, isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [slots, setSlots] = useState([]); // Array of ISO strings
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    if (isAuthenticated) {
      loadAvailability();
    }
  }, [isAuthenticated]);

  const loadAvailability = async () => {
    try {
      const profile = await getMyMentorProfile();
      const existingSlots = profile.profile?.availability || [];
      setSlots(existingSlots.map(s => new Date(s).toISOString()));
    } catch (error) {
      toast.error("Failed to load availability");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateAvailability(slots);
      toast.success("Calendar updated successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update availability");
    } finally {
      setSaving(false);
    }
  };

  const generateNext10Days = () => {
    const newSlots = [...slots];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const defaultHours = [9, 10, 11, 12, 14, 15, 16, 17]; 

    for (let i = 0; i < 10; i++) {
      const targetDate = new Date(today);
      targetDate.setDate(today.getDate() + i);
      
      defaultHours.forEach(h => {
        const d = new Date(targetDate);
        d.setHours(h, 0, 0, 0);
        const iso = d.toISOString();
        if (!newSlots.includes(iso)) {
          newSlots.push(iso);
        }
      });
    }
    
    setSlots(newSlots.sort());
    toast.success("Generated slots for the next 10 days!");
  };

  const clearAllSlots = () => {
    if (window.confirm("Are you sure you want to clear all availability? This cannot be undone until you save.")) {
      setSlots([]);
      toast.success("All slots cleared from view. Click Save to apply.");
    }
  };

  const daysInMonth = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const date = new Date(year, month, 1);
    const days = [];
    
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

  const toggleSlot = (timeStr) => {
    const date = new Date(selectedDate);
    const [hours, minutes] = timeStr.split(':');
    date.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    const iso = date.toISOString();

    if (slots.includes(iso)) {
      setSlots(slots.filter(s => s !== iso));
    } else {
      setSlots([...slots, iso].sort());
    }
  };

  const isSelected = (day) => {
    return day && selectedDate.toDateString() === day.toDateString();
  };

  const hasSlotsOnDay = (day) => {
    if (!day) return false;
    const dateStr = day.toDateString();
    return slots.some(s => new Date(s).toDateString() === dateStr);
  };

  const daySlots = useMemo(() => {
    const dateStr = selectedDate.toDateString();
    return slots.filter(s => new Date(s).toDateString() === dateStr)
               .sort((a, b) => new Date(a) - new Date(b));
  }, [slots, selectedDate]);

  const timeOptions = [
    "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", 
    "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"
  ];

  return (
    <MentorLayout>
      <div className="font-body animate-in fade-in duration-700">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2 font-headline">Availability Sanctuary</h1>
            <p className="text-on-surface-variant text-lg">Define your presence and open doors for eager minds.</p>
          </div>
          <button 
            disabled={saving} 
            onClick={handleSave} 
            className="px-10 py-4 signature-gradient text-white font-black rounded-[1.5rem] shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center gap-3 disabled:opacity-50"
          >
            {saving ? <Loader className="animate-spin" size={20} /> : <Save size={20} />}
            {saving ? "Syncing..." : "Save Changes"}
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: MONTH VIEW */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-[2.5rem] shadow-ambient border border-outline-variant/10">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-headline font-black text-on-surface">
                    {currentMonth.toLocaleString('default', { month: 'long' })} <span className="text-on-surface-variant/30">{currentMonth.getFullYear()}</span>
                  </h2>
                  <p className="text-on-surface-variant/60 font-bold text-xs uppercase tracking-widest mt-1">Interactive Calendar</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={prevMonth} className="p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container-high transition-colors"><ChevronLeft size={20}/></button>
                  <button onClick={nextMonth} className="p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container-high transition-colors"><ChevronRight size={20}/></button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-6">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="text-center text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest py-3">{d}</div>
                ))}
                {daysInMonth.map((day, idx) => (
                  <div key={idx} className="aspect-square flex items-center justify-center relative">
                    {day ? (
                      <button 
                        onClick={() => setSelectedDate(day)}
                        className={`w-full h-full rounded-2xl text-sm font-black transition-all duration-300 flex flex-col items-center justify-center gap-1.5 group relative active:scale-90
                          ${isSelected(day) ? 'bg-primary text-on-primary shadow-lg shadow-primary/20 scale-105' : 'hover:bg-primary/5 text-on-surface'}
                        `}
                      >
                        {day.getDate()}
                        {hasSlotsOnDay(day) && (
                          <span className={`w-1.5 h-1.5 rounded-full ${isSelected(day) ? 'bg-white' : 'bg-primary'} shadow-sm`}></span>
                        )}
                      </button>
                    ) : (
                      <div className="w-full h-full"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: TIME SLOTS & ACTIONS */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* BULK ACTIONS */}
            <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-primary/10 shadow-sm">
              <h4 className="text-[10px] font-black text-primary uppercase tracking-widest mb-6 flex items-center gap-2">
                <Sparkles size={14}/> Productivity Presets
              </h4>
              <div className="flex flex-col gap-4">
                <button 
                  onClick={generateNext10Days}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white border border-primary/5 text-on-surface hover:border-primary/20 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CalendarIcon size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black font-headline">Next 10 Days</p>
                      <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase">9 AM - 5 PM Batch</p>
                    </div>
                  </div>
                  <Plus size={18} className="text-primary/30" />
                </button>

                <button 
                  onClick={clearAllSlots}
                  className="w-full flex items-center justify-between p-5 rounded-2xl bg-white border border-error/5 text-on-surface hover:border-error/20 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-error/10 text-error rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <RotateCcw size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black font-headline">Reset Sanctuary</p>
                      <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase">Clear all draft slots</p>
                    </div>
                  </div>
                  <Trash2 size={18} className="text-error/30" />
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-[2.5rem] shadow-ambient border border-outline-variant/10 flex-grow">
              <header className="mb-8 p-8 bg-on-surface rounded-[2rem] text-on-primary shadow-xl relative overflow-hidden group">
                  <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-125 transition-transform duration-700"><CalendarIcon size={160}/></div>
                  <div className="relative z-10">
                      <p className="text-[10px] font-black text-primary-container uppercase tracking-widest mb-1">{selectedDate.toLocaleString('default', { weekday: 'long' })}</p>
                      <h3 className="text-3xl font-headline font-black">{selectedDate.toLocaleDateString('default', { day: 'numeric', month: 'long' })}</h3>
                  </div>
              </header>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Clock size={14}/> Available Time Units
                </h4>
                <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-none">
                  {timeOptions.map(time => {
                      const d = new Date(selectedDate);
                      const [h, m] = time.split(':');
                      d.setHours(parseInt(h), parseInt(m), 0, 0);
                      const iso = d.toISOString();
                      const active = slots.includes(iso);
                      
                      return (
                          <button 
                              key={time}
                              onClick={() => toggleSlot(time)}
                              className={`p-5 rounded-2xl font-black text-sm border-2 transition-all flex items-center justify-between group active:scale-95
                                  ${active 
                                    ? 'bg-primary border-primary text-on-primary shadow-lg shadow-primary/10' 
                                    : 'bg-white border-outline-variant/10 text-on-surface hover:border-primary/40'}
                              `}
                          >
                              {formatTime(d)}
                              {active ? <Trash2 size={16} className="opacity-60"/> : <Plus size={16} className="text-on-surface-variant/20 group-hover:text-primary"/>}
                          </button>
                      )
                  })}
                </div>
              </div>

              {daySlots.length === 0 && (
                  <div className="text-center py-10 px-8 border-2 border-dashed border-outline-variant/10 rounded-[2rem] mt-8 bg-surface-container-low/50">
                      <p className="text-on-surface-variant/40 text-xs font-bold uppercase tracking-widest">No presence defined for this date.</p>
                  </div>
              )}
            </div>
            
            <div className="p-10 signature-gradient rounded-[2.5rem] text-on-primary flex justify-between items-center shadow-xl group overflow-hidden relative">
               <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="relative z-10">
                  <p className="text-on-primary/60 text-[10px] font-black uppercase tracking-widest mb-1">Drafting Momentum</p>
                  <h3 className="text-4xl font-headline font-black">{slots.length} <span className="text-lg font-medium opacity-50">Slots</span></h3>
               </div>
               <div className="p-5 bg-white/20 rounded-3xl relative z-10 group-hover:rotate-12 transition-transform duration-500"><Clock size={32}/></div>
            </div>
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}
