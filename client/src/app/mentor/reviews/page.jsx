'use client';

import { useEffect, useState } from 'react';
import { getMentorReviews } from '@/lib/api/reviews';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/userSlice';
import { StarRating } from '@/components/ui/star-rating';
import { formatDate } from '@/lib/utils/date';
import { getInitials, getAvatarColor } from '@/lib/utils/helpers';
import { MentorLayout } from '@/components/layout/mentor-layout';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  MessageSquare, 
  TrendingUp, 
  Award,
  Users,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function MentorReviewsPage() {
  const user = useSelector(selectUser);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    averageRating: 0,
    totalReviews: 0,
  });
  
  useEffect(() => {
    if (user) {
      loadReviews();
    }
  }, [user]);
  
  const loadReviews = async () => {
    try {
      const mentorId = user?._id || user?.id;
      if (!mentorId) return;
      
      const data = await getMentorReviews(mentorId);
      
      if (data.length === 0) {
        // Sample reviews for showcase
        const sampleReviews = [
          {
            _id: 'sample1',
            reviewer: { fullName: 'Alex Rivers' },
            rating: 5,
            comment: 'Absolutely transformative session! The insights on architecture were life-changing.',
            createdAt: new Date(),
            session: { topic: 'System Design Mastery' }
          },
          {
            _id: 'sample2',
            reviewer: { fullName: 'Sarah Chen' },
            rating: 5,
            comment: 'Highly professional and deep technical knowledge. Highly recommend!',
            createdAt: new Date(Date.now() - 86400000),
            session: { topic: 'Frontend Optimization' }
          }
        ];
        setReviews(sampleReviews);
        setStats({ averageRating: 5.0, totalReviews: 2 });
      } else {
        setReviews(data);
        const total = data.length;
        const sum = data.reduce((acc, r) => acc + r.rating, 0);
        setStats({
          averageRating: sum / total,
          totalReviews: total,
        });
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to sync feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MentorLayout>
      <div className="font-plus-jakarta animate-in fade-in duration-1000">
        <header className="mb-16">
          <h1 className="text-5xl font-manrope font-black text-emerald-950 tracking-tight mb-3">Expert Feedback</h1>
          <p className="text-emerald-700/60 text-lg font-medium">Your sanctuary of professional growth and community impact.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-ambient border border-emerald-100/10 flex flex-col gap-6 group hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 signature-gradient rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-900/10">
              <Star size={28} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-black tracking-[0.2em] text-emerald-900/30 mb-2">Average Rating</p>
              <p className="text-4xl font-manrope font-black text-emerald-950">
                {stats.averageRating.toFixed(1)} <span className="text-sm font-medium text-emerald-200">/ 5.0</span>
              </p>
            </div>
          </div>

          <div className="bg-emerald-950 text-white p-10 rounded-[2.5rem] shadow-2xl flex flex-col gap-6 relative overflow-hidden group hover:-translate-y-1 transition-all">
            <div className="absolute -right-6 -bottom-6 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-1000">
              <Users size={160} />
            </div>
            <div className="w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center text-white relative z-10">
              <Users size={28} />
            </div>
            <div className="relative z-10">
              <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-40 mb-2">Total Impact</p>
              <p className="text-4xl font-manrope font-black">{stats.totalReviews} <span className="text-sm font-medium opacity-20">Reviews</span></p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-ambient border border-emerald-100/10 flex flex-col gap-6 group hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
              <ShieldCheck size={28} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-black tracking-[0.2em] text-emerald-900/30 mb-2">Verification</p>
              <p className="text-2xl font-manrope font-black text-emerald-950 uppercase tracking-wider">Verified Expert</p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-ambient border border-emerald-100/10 flex flex-col gap-6 group hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
              <Zap size={28} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-black tracking-[0.2em] text-emerald-900/30 mb-2">Retention</p>
              <p className="text-4xl font-manrope font-black text-emerald-950">98%</p>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        <div className="space-y-12">
          <div className="flex items-center justify-between border-b border-emerald-100/50 pb-8">
            <h3 className="text-3xl font-manrope font-black text-emerald-950">Recent Mentee Voices</h3>
            <div className="flex items-center gap-3 px-6 py-3 bg-emerald-50 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700">Live Resonance Feed</span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            <AnimatePresence>
              {reviews.map((review) => (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  key={review._id} 
                  className="bg-white p-10 rounded-[3.5rem] shadow-ambient border border-emerald-100/10 group transition-all hover:shadow-2xl hover:border-emerald-500/10"
                >
                  <div className="flex items-start justify-between mb-10">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 signature-gradient rounded-[1.25rem] flex items-center justify-center text-white text-2xl font-black shadow-lg group-hover:scale-105 transition-transform">
                        {getInitials(review.reviewer?.fullName || 'U')}
                      </div>
                      <div>
                        <h4 className="font-manrope font-black text-xl text-emerald-950 leading-none mb-2">{review.reviewer?.fullName}</h4>
                        <p className="text-[10px] text-emerald-700/40 font-black uppercase tracking-widest flex items-center gap-2">
                          <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                          {formatDate(review.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="bg-[#f6faf6]/50 px-4 py-2 rounded-2xl border border-emerald-50/50">
                      <StarRating rating={review.rating} readonly size={16} />
                    </div>
                  </div>

                  <div className="bg-[#f6faf6]/30 rounded-[2.5rem] p-10 relative overflow-hidden border border-emerald-50/20">
                    <MessageSquare size={64} className="absolute -top-6 -right-6 text-emerald-950/5 rotate-12" />
                    <p className="text-lg font-medium text-emerald-950 leading-relaxed italic relative z-10">&quot;{review.comment}&quot;</p>
                    
                    <div className="mt-10 pt-8 border-t border-emerald-100/50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <Award size={16} />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700/40">Focus: {review.session?.topic || 'Guidance Session'}</span>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-emerald-600 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all">
                        <TrendingUp size={18} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}
