"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { MenteeLayout } from "@/components/layout/mentee-layout";
import { MentorLayout } from "@/components/layout/mentor-layout";
import { Search, Loader, Info, ChevronDown, Star } from "lucide-react";
import { searchMentors } from "@/lib/api/mentors";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import Image from "next/image";
import { ReviewModal } from "@/components/features/review-modal";
import { StarRating } from "@/components/ui/star-rating";
import { getMyBookings } from "@/lib/api/bookings";

export default function SearchPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [mentors, setMentors] = useState([]);
  const [filters, setFilters] = useState({
    university: "",
    program: "",
    expertise: "",
    search: "",
  });
  const [pendingSessions, setPendingSessions] = useState([]);
  const [selectedSessionForReview, setSelectedSessionForReview] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);

  const canBook = user?.role === "mentee";
  const isMentor = user?.role === "mentor";

  useEffect(() => {
    loadMentors();
  }, []);

  const loadMentors = async (searchFilters = {}) => {
    setLoading(true);
    try {
      const [mentorsData, bookingsData] = await Promise.all([
        searchMentors(searchFilters),
        user ? getMyBookings().catch(() => []) : Promise.resolve([])
      ]);
      
      setMentors(mentorsData);
      setPendingSessions(bookingsData.filter(b => b.status === 'completed' && !b.reviewedByMentee));
    } catch (error) {
      toast.error("Failed to load mentors");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadMentors(filters);
  };

  const handleViewProfile = (mentorId) => {
    router.push(`/mentors/${mentorId}`);
  };

  const SearchContent = (
    <div className="font-plus-jakarta">
      <header className="mb-12">
        <h2 className="text-5xl font-extrabold tracking-tight text-emerald-950 mb-2 font-manrope">Find Your Guide</h2>
        <p className="text-emerald-700/60 text-lg font-medium">Connect with world-class mentors from top institutions.</p>
      </header>

      {/* Search & Filter Bar */}
      <form onSubmit={handleSearch} className="bg-white p-3 rounded-[3rem] flex flex-wrap lg:flex-nowrap items-center gap-3 shadow-ambient border border-emerald-100/10 mb-16 transition-all focus-within:shadow-xl">
        <div className="flex-grow flex items-center bg-emerald-50/30 rounded-full px-6 py-4 gap-3 focus-within:bg-white focus-within:ring-2 ring-emerald-500/10 transition-all border border-transparent focus-within:border-emerald-100/50">
          <Search className="text-emerald-400 w-5 h-5" />
          <input 
            className="bg-transparent border-none focus:ring-0 w-full text-emerald-950 font-medium placeholder:text-emerald-900/20" 
            placeholder="Search by name, role, or expertise..." 
            type="text"
            value={filters.search}
            onChange={(e) => setFilters({...filters, search: e.target.value})}
          />
        </div>
        
        <div className="hidden md:flex items-center bg-emerald-50/30 rounded-full px-6 py-4 gap-2 border border-transparent hover:border-emerald-100 transition-all">
            <span className="material-symbols-outlined text-emerald-600 text-xl">school</span>
            <input 
                className="bg-transparent border-none focus:ring-0 w-32 text-sm font-bold text-emerald-900 placeholder:text-emerald-900/40" 
                placeholder="University" 
                type="text"
                value={filters.university}
                onChange={(e) => setFilters({...filters, university: e.target.value})}
            />
        </div>

        <div className="hidden md:flex items-center bg-emerald-50/30 rounded-full px-6 py-4 gap-2 border border-transparent hover:border-emerald-100 transition-all">
            <span className="material-symbols-outlined text-emerald-600 text-xl">psychology</span>
            <input 
                className="bg-transparent border-none focus:ring-0 w-32 text-sm font-bold text-emerald-900 placeholder:text-emerald-900/40" 
                placeholder="Expertise" 
                type="text"
                value={filters.expertise}
                onChange={(e) => setFilters({...filters, expertise: e.target.value})}
            />
        </div>
        
        <button type="submit" className="signature-gradient text-white px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-900/10 hover:opacity-90 active:scale-95 transition-all">
          Sync Guides
        </button>
      </form>

      {/* Mentor Grid */}
      <section>
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader className="animate-spin h-10 w-10 text-emerald-600" />
            <p className="text-emerald-900/40 font-black text-[10px] uppercase tracking-[0.2em]">Summoning guides...</p>
          </div>
        ) : mentors.length === 0 ? (
          <div className="bg-white/50 rounded-[3rem] py-24 text-center border-2 border-dashed border-emerald-100/50">
            <Info className="w-12 h-12 text-emerald-100 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-emerald-950 mb-2 font-manrope">No guides found</h3>
            <p className="text-emerald-700/60 text-sm font-medium">Try expanding your search parameters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 pb-24">
            {mentors.map((mentor) => (
              <div key={mentor._id} className="group bg-white rounded-[2.5rem] p-10 shadow-ambient border border-emerald-100/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative mb-10">
                  <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-emerald-50 group-hover:ring-emerald-500/20 transition-all duration-500 relative">
                    <img 
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" 
                      src={mentor.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.fullName || mentor.email || "Mentor")}&background=8ff6d0&color=006c53`} 
                      alt={mentor.fullName || "Mentor"} 
                    />
                  </div>
                  <button 
                    onClick={() => {
                      const session = pendingSessions.find(s => s.mentor?._id === mentor._id || s.mentor?.id === mentor._id);
                      if (session) {
                        setSelectedSessionForReview(session);
                        setShowReviewModal(true);
                      } else if (user) {
                        toast.error("Complete a session to share your wisdom.", { icon: '✨' });
                      } else {
                        router.push('/auth/login');
                      }
                    }}
                    className="absolute -bottom-3 -right-3 signature-gradient text-white px-4 py-1.5 rounded-2xl text-[10px] font-black flex items-center gap-1.5 shadow-lg border border-white/20 hover:scale-105 transition-all group/star"
                  >
                    <Star size={12} fill="currentColor" className="group-hover/star:rotate-12 transition-transform" />
                    {mentor.averageRating?.toFixed(1) || "5.0"}
                    {pendingSessions.some(s => s.mentor?._id === mentor._id || s.mentor?.id === mentor._id) && (
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping ml-1"></span>
                    )}
                  </button>
                </div>
                
                <p className="text-[10px] font-black text-emerald-600 mb-2 flex items-center gap-1.5 uppercase tracking-widest opacity-60">
                  <span className="material-symbols-outlined text-lg">school</span>
                  {mentor.university || "Verified Mentor"}
                </p>
                <h3 className="text-2xl font-black text-emerald-950 mb-8 font-manrope tracking-tight group-hover:text-emerald-600 transition-colors leading-tight">{mentor.fullName || "Mentor"}</h3>
                
                <div className="flex flex-wrap gap-2 mb-12 min-h-[48px]">
                  {mentor.expertise?.slice(0, 3).map((exp, i) => (
                    <span key={i} className="bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-emerald-100/50">
                      {exp}
                    </span>
                  )) || (
                      <span className="bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">General Mentorship</span>
                  )}
                </div>
                
                <button 
                  onClick={() => handleViewProfile(mentor._id)}
                  className="w-full py-5 rounded-2xl border-2 border-emerald-100 text-emerald-950 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-950 hover:text-white hover:border-emerald-950 transition-all duration-300 flex justify-center items-center gap-2 group/btn active:scale-95"
                >
                  Enter Sanctuary
                  <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );

  const Layout = user?.role === 'mentor' ? MentorLayout : MenteeLayout;

  return (
    <Layout>
      {SearchContent}

      {selectedSessionForReview && (
        <ReviewModal 
          isOpen={showReviewModal}
          onClose={() => {
            setShowReviewModal(false);
            setSelectedSessionForReview(null);
          }}
          session={selectedSessionForReview}
          onSuccess={() => {
            loadMentors(filters);
            setShowReviewModal(false);
            setSelectedSessionForReview(null);
          }}
        />
      )}
    </Layout>
  );
}
