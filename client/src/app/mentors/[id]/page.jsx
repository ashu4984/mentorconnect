"use client";

import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { getMentorById, followMentor } from '@/lib/api/mentors';
import { getMentorReviews } from '@/lib/api/reviews';
import { getMyBookings } from '@/lib/api/bookings';
import { BookingModal } from '@/components/features/booking-modal';
import { ReviewModal } from '@/components/features/review-modal';
import { StarRating } from '@/components/ui/star-rating';
import { formatDate, formatDateTime } from '@/lib/utils/date';
import { useAuth } from '@/hooks/useAuth';
import { accessChat } from '@/lib/api/messages';
import toast from 'react-hot-toast';
import Link from 'next/link';
import Image from 'next/image';
import { MenteeLayout } from '@/components/layout/mentee-layout';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Star, 
  MessageSquare, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';
export default function MentorProfilePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const mentorId = params.id;
  
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  
  const [mentor, setMentor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [pendingSession, setPendingSession] = useState(null);
  
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    if (user && mentorId) {
      setIsFollowing(user.profile?.followedMentors?.includes(mentorId));
    }
  }, [user, mentorId]);
  
  useEffect(() => {
    if (mentorId) {
      loadMentorData();
    }
    
    if (searchParams.get('action') === 'book') {
      setShowBookingModal(true);
    }
  }, [mentorId]);
  
  const loadMentorData = async () => {
    setLoading(true);
    try {
      const [mentorData, reviewsData, bookingsData] = await Promise.all([
        getMentorById(mentorId),
        getMentorReviews(mentorId).catch(() => []),
        isAuthenticated ? getMyBookings().catch(() => []) : Promise.resolve([])
      ]);
      
      setMentor(mentorData);
      setReviews(reviewsData || []);

      if (isAuthenticated) {
        const pending = bookingsData.find(
          b => (b.mentor?._id === mentorId || b.mentor?.id === mentorId) && 
               b.status === 'completed' && 
               !b.reviewedByMentee
        );
        setPendingSession(pending);
      }
    } catch (error) {
      console.error('Error loading mentor:', error);
      toast.error('Failed to load mentor profile');
      router.push('/search');
    } finally {
      setLoading(false);
    }
  };
  
  const handleSelectSlot = (slot) => {
    setSelectedSlot(slot);
    setShowBookingModal(true);
  };
  
  const handleBookingSuccess = () => {
    toast.success('Session booked! Check your email for details.');
    router.push('/sessions');
  };

  const handleMessage = async () => {
    try {
      await accessChat(mentor._id);
      router.push('/messages');
    } catch (error) {
      console.error('Error opening chat:', error);
      toast.error('Failed to open chat');
    }
  };

  const handleFollow = async () => {
    try {
      const response = await followMentor(mentorId);
      setIsFollowing(response.isFollowing);
      toast.success(response.message);
    } catch (error) {
      toast.error('Failed to update follow status');
    }
  };

  const handleReviewClick = () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    if (pendingSession) {
      setShowReviewModal(true);
    } else {
      toast.error('Complete a session to share your wisdom.', {
        icon: '✨',
        duration: 4000
      });
    }
  };
  
  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] bg-surface">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-surface-variant">Loading profile...</p>
        </div>
      </div>
    );
  }
  
  if (!mentor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center">
          <p className="text-on-surface mb-4 font-bold text-xl">Mentor not found</p>
          <Link href="/search" className="px-6 py-3 bg-primary text-on-primary rounded-xl font-bold">
            Back to Search
          </Link>
        </div>
      </div>
    );
  }
  
  const averageRating = mentor?.averageRating || 0;
  const totalReviews = reviews.length;

  return (
    <MenteeLayout>
      <div className="font-plus-jakarta text-emerald-950 animate-in fade-in duration-1000">
        <style dangerouslySetInnerHTML={{__html: `
          .font-manrope { font-family: 'Manrope', sans-serif; }
          .signature-gradient { background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%); }
          .shadow-ambient { box-shadow: 0 30px 60px rgba(0, 108, 83, 0.08); }
        `}} />

        {/* Header Section */}
        <header className="relative bg-white rounded-[3.5rem] p-10 md:p-16 shadow-ambient border border-emerald-100/10 mb-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 signature-gradient opacity-5 rounded-bl-[200px]"></div>
          
          <div className="max-w-6xl mx-auto relative z-10">
            <button 
              onClick={() => router.push('/search')} 
              className="group flex items-center gap-2 text-emerald-700 font-black text-[10px] uppercase tracking-widest mb-10 hover:text-emerald-950 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Discovery
            </button>

            <div className="flex flex-col md:flex-row items-center md:items-end gap-10">
              <div className="relative group">
                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                  <Image 
                    fill 
                    alt="Mentor Profile" 
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    src={mentor.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.fullName || "Mentor")}&background=8ff6d0&color=006c53`} 
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-emerald-950 text-white p-3 rounded-2xl shadow-xl border-4 border-white">
                  <ShieldCheck size={24} />
                </div>
              </div>
              
              <div className="flex-grow text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
                  <h1 className="text-4xl md:text-6xl font-manrope font-black text-emerald-950 tracking-tight">{mentor.fullName}</h1>
                  <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">Class of {mentor.graduationYear}</span>
                </div>
                <p className="text-emerald-700/60 font-black text-xl mb-6 font-manrope">{mentor.program} • {mentor.university}</p>
                
                <div className="flex flex-wrap justify-center md:justify-start items-center gap-8">
                  <button 
                    onClick={handleReviewClick}
                    className="flex items-center gap-2 group/stars cursor-pointer hover:bg-emerald-50 px-3 py-1.5 rounded-2xl transition-all"
                  >
                    <div className="flex text-emerald-500">
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star key={s} size={18} fill={s <= Math.round(averageRating) ? "currentColor" : "none"} className="group-hover/stars:scale-110 transition-transform" />
                      ))}
                    </div>
                    <span className="text-sm font-black text-emerald-950">{averageRating.toFixed(1)}</span>
                    <span className="text-[10px] font-black text-emerald-900/30 uppercase tracking-widest group-hover/stars:text-emerald-600">({totalReviews} Reviews)</span>
                    {pendingSession && (
                      <span className="ml-2 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                    )}
                  </button>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-100 hidden md:block"></div>
                  <div className="flex items-center gap-2 text-emerald-700/60 font-black text-[10px] uppercase tracking-widest">
                    <MessageSquare size={16} />
                    Fluent in English, Hindi
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-3 min-w-[180px]">
                <button 
                  onClick={handleFollow}
                  className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                    isFollowing 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                      : 'bg-emerald-950 text-white shadow-xl shadow-emerald-900/20 hover:bg-emerald-800'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow Mentor'}
                </button>
                <button 
                  onClick={handleMessage}
                  className="w-full py-4 bg-white border border-emerald-100 text-emerald-700 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-emerald-50 transition-all"
                >
                  Quick Message
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-16">
            <section>
              <h3 className="text-3xl font-manrope font-black text-emerald-950 mb-8 flex items-center gap-4">
                <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                Mentor Philosophy
              </h3>
              <p className="text-emerald-900/70 text-lg leading-relaxed font-medium bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10 italic">
                &quot;{mentor.bio || "In this sanctuary of wisdom, I focus on guiding mentees through the complexities of their academic and professional trajectories."}&quot;
              </p>
            </section>

            <section>
              <h3 className="text-3xl font-manrope font-black text-emerald-950 mb-8 flex items-center gap-4">
                <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                Domain Mastery
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {(mentor.expertise || ["System Architecture", "Leadership", "Career Strategy"]).map((skill, index) => (
                  <div key={index} className="bg-white p-8 rounded-[2.5rem] shadow-ambient border border-emerald-100/10 group hover:scale-[1.05] transition-all duration-500">
                    <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                      <Sparkles size={20} />
                    </div>
                    <h4 className="font-manrope font-black text-emerald-950 text-sm uppercase tracking-widest">{skill}</h4>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-3xl font-manrope font-black text-emerald-950 mb-8 flex items-center gap-4">
                <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                Mentee Resonance
              </h3>
              <div className="space-y-8">
                {reviews.length > 0 ? (
                  reviews.map((review, i) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      key={i} 
                      className="bg-white p-10 rounded-[3.5rem] shadow-ambient border border-emerald-100/10 relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 signature-gradient rounded-2xl flex items-center justify-center text-white font-black">
                            {review.reviewer?.fullName?.charAt(0) || 'M'}
                          </div>
                          <div>
                            <h4 className="font-manrope font-black text-emerald-950 leading-none mb-2">{review.reviewer?.fullName || 'Anonymous Mentee'}</h4>
                            <p className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em]">{formatDate(review.createdAt)}</p>
                          </div>
                        </div>
                        <div className="bg-emerald-50 px-4 py-2 rounded-2xl">
                          <StarRating rating={review.rating} readonly size={14} />
                        </div>
                      </div>
                      <p className="text-lg font-medium text-emerald-900 leading-relaxed italic">
                        &quot;{review.comment}&quot;
                      </p>
                    </motion.div>
                  ))
                ) : (
                  <div className="bg-emerald-50/20 py-20 rounded-[3.5rem] text-center border border-emerald-100/50">
                    <Star size={48} className="mx-auto mb-4 text-emerald-100" />
                    <p className="text-emerald-700/40 font-black text-sm uppercase tracking-widest">Resonance feed awaiting entries</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-12 bg-emerald-950 text-white rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px]"></div>
              
              <div className="relative z-10">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-8">Synchronization</h3>
                
                <div className="mb-10">
                  <p className="text-xs font-black text-emerald-400/60 uppercase tracking-widest mb-2">Hourly Exchange</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-manrope font-black">${mentor.hourlyRate || 120}</span>
                    <span className="text-sm font-black text-emerald-400/60 uppercase tracking-widest">/ session</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400/40">Available Trajectories</p>
                  <div className="space-y-3">
                    {mentor.availability && mentor.availability.length > 0 ? (
                      mentor.availability.slice(0, 4).map((slot, index) => (
                        <button 
                          key={index} 
                          onClick={() => handleSelectSlot(slot)}
                          className="w-full px-6 py-4 bg-white/10 border border-white/5 rounded-2xl text-left text-[11px] font-black uppercase tracking-widest hover:bg-white/20 transition-all flex items-center justify-between group/slot"
                        >
                          <span>{formatDateTime(slot)}</span>
                          <ArrowRight size={14} className="opacity-0 group-hover/slot:opacity-100 transition-all translate-x-2 group-hover/slot:translate-x-0" />
                        </button>
                      ))
                    ) : (
                      <div className="p-6 bg-white/5 rounded-2xl text-center text-xs font-medium text-emerald-400/40 border border-white/5">
                        No availability synced
                      </div>
                    )}
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    if (mentor.availability?.[0]) handleSelectSlot(mentor.availability[0]);
                    else setShowBookingModal(true);
                  }}
                  className="w-full py-5 bg-white text-emerald-950 font-black text-xs uppercase tracking-[0.2em] rounded-[1.75rem] shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Initiate Booking
                </button>
                <p className="text-center text-[9px] font-black text-emerald-400/30 uppercase tracking-[0.2em] mt-6">Secure Sync • No immediate charges</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {mentor && (
        <BookingModal
          isOpen={showBookingModal}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedSlot(null);
          }}
          mentor={mentor}
          selectedSlot={selectedSlot}
          onSuccess={handleBookingSuccess}
        />
      )}

      {/* Review Modal */}
      {pendingSession && (
        <ReviewModal
          isOpen={showReviewModal}
          onClose={() => setShowReviewModal(false)}
          session={pendingSession}
          onSuccess={() => {
            loadMentorData();
            setShowReviewModal(false);
          }}
        />
      )}
    </MenteeLayout>
  );
}
