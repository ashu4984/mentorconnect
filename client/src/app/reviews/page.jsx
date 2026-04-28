'use client';

import { useEffect, useState } from 'react';
import { MenteeLayout } from '@/components/layout/mentee-layout';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/userSlice';
import { 
  Star, 
  MessageSquare, 
  CheckCircle,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { getMyReviews } from '@/lib/api/reviews';
import { getMyBookings } from '@/lib/api/bookings';
import { StarRating } from '@/components/ui/star-rating';
import { formatDate } from '@/lib/utils/date';
import { getInitials, getAvatarColor } from '@/lib/utils/helpers';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function MyReviewsPage() {
  const user = useSelector(selectUser);
  const router = useRouter();
  const [reviews, setReviews] = useState([]);
  const [pendingSessions, setPendingSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending');
  
  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);
  
  const loadData = async () => {
    setLoading(true);
    try {
      const [reviewsData, bookingsData] = await Promise.all([
        getMyReviews(),
        getMyBookings()
      ]);
      
      setReviews(reviewsData);
      
      const pending = bookingsData.filter(
        session => session.status === 'completed' && !session.reviewedByMentee
      );
      setPendingSessions(pending);
      
      if (pending.length === 0 && reviewsData.length > 0) {
        setActiveTab('history');
      }
    } catch (error) {
      console.error('Error loading reviews data:', error);
      toast.error('Failed to load reviews data');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <MenteeLayout>
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold text-emerald-950 font-manrope tracking-tight mb-2">Reviews & Ratings</h1>
        <p className="text-emerald-700/60 font-medium">Your dedicated sanctuary for growth reflection and mentorship impact.</p>
      </header>

      {/* Ratings & Overview Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-[2rem] shadow-ambient border border-emerald-100/10 flex flex-col gap-4 transition-all hover:shadow-xl">
          <div className="w-12 h-12 signature-gradient rounded-2xl flex items-center justify-center text-white shadow-md">
            <Star size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-widest text-emerald-900/30 mb-1">Impact Score</p>
            <p className="text-3xl font-extrabold text-emerald-950 font-manrope">4.9 <span className="text-sm font-medium text-emerald-900/20">/ 5.0</span></p>
          </div>
        </div>
        <div className="bg-emerald-900 p-6 rounded-[2rem] shadow-lg flex flex-col gap-4">
          <div className="w-12 h-12 bg-emerald-800 rounded-2xl flex items-center justify-center text-emerald-100">
            <MessageSquare size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-1">Active Feedback</p>
            <p className="text-3xl font-extrabold text-white font-manrope">{reviews.length} <span className="text-sm font-medium opacity-20 text-white">Ratings</span></p>
          </div>
        </div>
        <div className="md:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-ambient border border-emerald-100/10 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-emerald-900/40 uppercase tracking-widest">Growth Distribution</span>
            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">92% Positive Momentum</span>
          </div>
          <div className="flex gap-2 items-end h-16">
            {[45, 65, 85, 55, 95, 75, 85, 90, 80, 100].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05 }}
                className="flex-1 signature-gradient rounded-t-sm opacity-20 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Tabs Nav */}
      <div className="flex bg-emerald-50/50 p-1 rounded-2xl w-fit mb-8 border border-emerald-100/50">
        <button
          onClick={() => setActiveTab('pending')}
          className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'pending' 
              ? 'bg-white shadow-sm text-emerald-900' 
              : 'text-emerald-900/40 hover:text-emerald-900'
          }`}
        >
          Give Feedback
          {pendingSessions.length > 0 && <span className="ml-2 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[10px]">{pendingSessions.length}</span>}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'history' 
              ? 'bg-white shadow-sm text-emerald-900' 
              : 'text-emerald-900/40 hover:text-emerald-900'
          }`}
        >
          Past Ratings
        </button>
      </div>
      
      <AnimatePresence mode="wait">
        {activeTab === 'pending' ? (
          <motion.div 
            key="pending"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {pendingSessions.length > 0 ? (
              pendingSessions.map((session) => (
                <motion.div 
                  whileHover={{ y: -5 }}
                  key={session._id} 
                  className="bg-white p-8 rounded-[2.5rem] shadow-ambient border border-emerald-100/10 flex flex-col group transition-all"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl signature-gradient flex items-center justify-center text-white text-xl font-bold font-manrope shadow-md">
                      {getInitials(session.mentor?.fullName || "M")}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold font-manrope text-emerald-950 truncate">{session.mentor?.fullName}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">Action Required</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-8 flex-1">
                    <div className="bg-emerald-50/30 p-4 rounded-2xl border border-emerald-100/10">
                      <p className="text-[10px] font-bold text-emerald-900/30 uppercase tracking-widest mb-1">Topic</p>
                      <p className="text-sm font-bold text-emerald-900 line-clamp-2">{session.topic}</p>
                    </div>
                    <div className="flex justify-between text-[11px] font-semibold text-emerald-700/60 px-2 uppercase tracking-tight">
                       <span>Date: {new Date(session.startTime).toLocaleDateString()}</span>
                       <span>• Completed</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => router.push(`/reviews/submit/${session._id}`)}
                    className="w-full py-4 bg-emerald-950 hover:bg-emerald-800 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
                  >
                    Write Review <ArrowRight size={16} />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white/50 border border-dashed border-emerald-100 rounded-[3rem]">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold font-manrope text-emerald-950 mb-2">Zen Mode Enabled</h3>
                <p className="text-emerald-700/60 max-w-xs mx-auto">No pending reviews. You&apos;re all caught up with your sanctuary reflections!</p>
                <button onClick={() => router.push('/search')} className="mt-8 px-8 py-3 signature-gradient text-white font-bold rounded-xl active:scale-95 transition-transform">Explore More Mentors</button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="history"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  key={review._id} 
                  className="bg-white p-8 rounded-[2.5rem] shadow-ambient border border-emerald-100/10 border-l-8 border-l-emerald-600"
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 ${getAvatarColor(review.reviewee?.fullName || 'U')} rounded-2xl flex items-center justify-center text-white font-extrabold font-manrope shadow-md`}>
                        {getInitials(review.reviewee?.fullName || 'U')}
                      </div>
                      <div>
                        <h3 className="font-extrabold font-manrope text-emerald-950">{review.reviewee?.fullName}</h3>
                        <p className="text-[10px] text-emerald-900/20 font-bold uppercase tracking-widest mt-1">{formatDate(review.createdAt)}</p>
                      </div>
                    </div>
                    <StarRating rating={review.rating} readonly size={18} />
                  </div>

                  <div className="bg-[#f6faf6] rounded-[1.5rem] p-6 relative">
                    <span className="material-symbols-outlined absolute -top-4 left-6 text-4xl text-emerald-900/5">format_quote</span>
                    <p className="text-sm font-medium text-emerald-900 leading-relaxed mb-4 italic">&quot;{review.comment}&quot;</p>
                    <div className="pt-4 border-t border-emerald-900/5 flex items-center gap-2">
                       <TrendingUp size={14} className="text-emerald-400" />
                       <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-900/30">Focus: {review.session?.topic || 'Mentorship Sync'}</span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white/50 border border-dashed border-emerald-100 rounded-[3rem]">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold font-manrope text-emerald-950 mb-2">No History Yet</h3>
                <p className="text-emerald-700/60 max-w-xs mx-auto">Complete your first session and leave a review to see it featured here.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </MenteeLayout>
  );
}
