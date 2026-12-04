'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllSessions } from '@/lib/api/admin';
import { getInitials, getAvatarColor } from '@/lib/utils/helpers';
import { formatDate } from '@/lib/utils/date';
import toast from 'react-hot-toast';
import { 
  Star, MessageSquare, Loader, User, 
  ArrowRight, Quote, Calendar, TrendingUp
} from 'lucide-react';
import { AdminLayout } from '@/components/layout/admin-layout';
import { motion } from 'framer-motion';

export default function AdminReviewsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  
  useEffect(() => {
    loadReviews();
  }, []);
  
  const loadReviews = async () => {
    try {
      const sessions = await getAllSessions();
      // Look for reviews in completed sessions
      // Some schemas might have session.review, others might have distinct review objects
      const reviewsList = sessions
        .filter(s => s.status === 'completed' && s.review)
        .map(s => ({
          ...s.review,
          session: s,
        }));
      
      setReviews(reviewsList);
    } catch (error) {
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((acc, r) => acc + (r.rating || 0), 0) / reviews.length
    : 0;
  
  const starCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => Math.round(r.rating) === star).length,
    percentage: reviews.length > 0 
      ? (reviews.filter(r => Math.round(r.rating) === star).length / reviews.length) * 100 
      : 0
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-surface">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-surface-variant font-body">Gathering feedback...</p>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="font-plus-jakarta text-emerald-950 animate-in fade-in duration-1000">
        <header className="mb-16">
          <h1 className="text-5xl font-manrope font-black text-emerald-950 tracking-tight mb-3">Community Echoes</h1>
          <p className="text-emerald-700/60 text-lg font-medium">Monitoring the resonance and quality of mentorship exchanges across the sanctuary.</p>
        </header>

        {/* Stats Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          <div className="bg-white p-12 rounded-[3.5rem] shadow-ambient border border-emerald-100/10 flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-all duration-500">
            <div className="text-8xl font-manrope font-black text-emerald-950 mb-4 tracking-tighter group-hover:scale-110 transition-transform duration-500">
              {averageRating.toFixed(1)}
            </div>
            <div className="flex gap-2 mb-6 text-emerald-500">
              {[1, 2, 3, 4, 5].map(star => (
                 <Star key={star} size={28} fill={star <= Math.round(averageRating) ? "currentColor" : "none"} />
              ))}
            </div>
            <p className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.3em]">Sanctuary Quality Index</p>
          </div>

          <div className="lg:col-span-2 bg-emerald-950 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-64 h-64 signature-gradient opacity-10 rounded-bl-[200px]"></div>
             
             <div className="relative z-10">
               <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-10 flex items-center gap-3">
                 <TrendingUp size={20} />
                 Resonance Distribution
               </h3>
               <div className="space-y-6">
                 {starCounts.map(({ star, count, percentage }) => (
                   <div key={star} className="flex items-center gap-6 group/row">
                     <span className="text-sm font-black w-4 text-emerald-400">{star}</span>
                     <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: star * 0.1 }}
                        className="h-full bg-white rounded-full group-hover/row:bg-emerald-400 transition-colors"
                       />
                     </div>
                     <span className="text-[10px] font-black text-emerald-400/40 w-12 text-right uppercase tracking-widest">{count} Syncs</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-12">
          <div className="flex items-center justify-between border-b border-emerald-100/50 pb-8">
            <h2 className="text-3xl font-manrope font-black text-emerald-950">Recent Testimonials</h2>
            <div className="flex items-center gap-3 px-6 py-3 bg-emerald-50 rounded-full">
               <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700">Platform-Wide Feed</span>
            </div>
          </div>
          
          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              {reviews.map((review, index) => (
                <div key={index} className="bg-white p-10 rounded-[3.5rem] shadow-ambient border border-emerald-100/10 group hover:shadow-2xl transition-all duration-700 relative overflow-hidden">
                  <div className="absolute -top-6 -right-6 text-emerald-950/5 rotate-12 group-hover:scale-110 transition-transform">
                    <Quote size={120} />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-10">
                      <div className="flex items-center gap-6">
                        <div className={`w-16 h-16 rounded-[1.25rem] shadow-xl shadow-emerald-900/10 signature-gradient flex items-center justify-center text-white font-black text-2xl`}>
                          {getInitials(review.reviewer?.fullName || 'U')}
                        </div>
                        <div>
                          <h4 className="font-manrope font-black text-xl text-emerald-950 leading-none mb-2">{review.reviewer?.fullName || 'Anonymous'}</h4>
                          <div className="flex items-center gap-3">
                            <div className="flex text-emerald-500">
                              {[1, 2, 3, 4, 5].map(s => (
                                <Star key={s} size={14} fill={s <= review.rating ? "currentColor" : "none"} />
                              ))}
                            </div>
                            <span className="text-[9px] font-black text-emerald-900/30 uppercase tracking-[0.2em] flex items-center gap-1">
                              <Calendar size={12} /> {formatDate(review.createdAt || new Date())}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#f6faf6]/50 p-10 rounded-[2.5rem] mb-10 relative border border-emerald-50/50 group-hover:bg-[#f6faf6] transition-colors">
                      <p className="text-emerald-950 leading-relaxed font-medium italic text-lg">
                        &quot;{review.comment || 'The mentee left no comment, but the star rating speaks for the quality of the session.'}&quot;
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-emerald-100/50 pt-8 group-hover:border-emerald-500/10 transition-colors">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm">
                            <User size={18} />
                         </div>
                         <div>
                           <p className="text-[9px] font-black text-emerald-700/40 uppercase tracking-widest mb-1 leading-none">Mentorship Sync</p>
                           <p className="text-sm font-black text-emerald-950 leading-none">{review.reviewee?.fullName || 'Platform Member'}</p>
                         </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-2 transition-transform cursor-pointer">
                         Trace Sync <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-emerald-50/20 py-32 rounded-[4rem] text-center border-2 border-dashed border-emerald-100/50">
              <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-emerald-100 shadow-xl">
                <Star size={48} />
              </div>
              <h3 className="text-3xl font-manrope font-black text-emerald-950 mb-3">Silent Sanctuary</h3>
              <p className="text-emerald-700/60 max-w-sm mx-auto font-medium leading-relaxed">No reviews have been recorded yet. Feedback will manifest once sessions are completed.</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
