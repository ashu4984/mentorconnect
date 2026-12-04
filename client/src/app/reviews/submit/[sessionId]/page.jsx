'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { getBookingById } from '@/lib/api/bookings';
import { createReview } from '@/lib/api/reviews';
import { StarRating } from '@/components/ui/star-rating';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Star, MessageSquare, Award, ShieldCheck, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { MenteeLayout } from '@/components/layout/mentee-layout';

export default function SubmitReviewPage() {
  const { sessionId } = useParams();
  const router = useRouter();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    } else if (sessionId) {
      loadSession();
    }
  }, [authLoading, isAuthenticated, sessionId]);

  const loadSession = async () => {
    try {
      // For mock sessions or actual API
      if (sessionId.startsWith('mock')) {
         setSession({
           _id: sessionId,
           topic: 'Advanced Mentorship Session',
           mentor: { fullName: 'Ivy League Expert' }
         });
      } else {
        const data = await getBookingById(sessionId);
        setSession(data);
      }
    } catch (error) {
      toast.error('Session details not found');
      router.push('/sessions');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return toast.error('Please select a star rating');
    if (!comment.trim()) return toast.error('Please share your thoughts');

    setSubmitting(true);
    try {
      if (!sessionId.startsWith('mock')) {
        await createReview({
          sessionId,
          rating,
          comment: comment.trim()
        });
      }
      toast.success('Reflection shared! Thank you.');
      router.push('/sessions');
    } catch (error) {
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6faf6]">
        <Loader className="animate-spin text-primary h-12 w-12" />
      </div>
    );
  }

  return (
    <MenteeLayout>
      <div className="font-plus-jakarta antialiased py-6">
         <style dangerouslySetInnerHTML={{__html: `
          .font-manrope { font-family: 'Manrope', sans-serif; }
          .signature-gradient { background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%); }
          .soft-glow { box-shadow: 0 0 40px rgba(0, 108, 83, 0.08); }
        `}} />
  
        <div className="max-w-4xl mx-auto">
          <header className="mb-12 text-center">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6"
            >
              <Sparkles size={14} /> Sanctuary Reflection Flow
            </motion.div>
            <h1 className="text-5xl font-extrabold font-manrope text-emerald-950 tracking-tight mb-4">Share Your Wisdom</h1>
            <p className="text-emerald-700/60 text-lg max-w-xl mx-auto leading-relaxed">
              Your honest feedback helps our sanctuary bloom and guides fellow mentees toward their perfect match.
            </p>
          </header>
  
          <main className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Info Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 bg-emerald-900 text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden h-fit"
            >
               <div className="absolute -right-8 -top-8 opacity-10 rotate-12">
                 <Star size={160} />
               </div>
               <div className="relative z-10">
                  <p className="text-emerald-300 font-bold text-xs uppercase tracking-widest mb-2">Session Details</p>
                  <h2 className="text-2xl font-extrabold font-manrope mb-8 leading-tight">{session?.topic}</h2>
                  
                  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md mb-6">
                    <div className="w-12 h-12 bg-emerald-700 rounded-xl flex items-center justify-center font-black text-xl">
                      {session?.mentor?.fullName?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Your Mentor</p>
                      <p className="font-bold">{session?.mentor?.fullName}</p>
                    </div>
                  </div>
  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm opacity-80">
                      <ShieldCheck size={16} /> Verified Sanctuary Session
                    </div>
                    <div className="flex items-center gap-3 text-sm opacity-80">
                      <Award size={16} /> Impact Contribution
                    </div>
                  </div>
               </div>
            </motion.div>
  
            {/* Form Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3 bg-white rounded-[3rem] p-10 shadow-ambient border border-emerald-100/50"
            >
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-black text-emerald-900/40 uppercase tracking-[0.2em]">Rating Experience</label>
                    <span className="text-xs font-black text-emerald-600 px-3 py-1 bg-emerald-50 rounded-full">{rating > 0 ? `${rating}.0 / 5.0` : 'Required'}</span>
                  </div>
                  <div className="bg-emerald-50/20 p-8 rounded-[2rem] border border-emerald-100/20 flex flex-col items-center gap-4 soft-glow transition-all hover:bg-emerald-50/40">
                    <StarRating 
                      rating={rating} 
                      onRatingChange={setRating}
                      size={48}
                    />
                    <p className="text-[10px] font-bold text-emerald-700/40 uppercase tracking-widest mt-2">
                      {rating === 5 ? 'Exceptional Guidance' : rating === 4 ? 'Great Insight' : rating === 3 ? 'Helpful Session' : rating > 0 ? 'Needs Improvement' : 'Tap to rate'}
                    </p>
                  </div>
                </div>
  
                <div className="space-y-4">
                  <label className="text-xs font-black text-emerald-900/40 uppercase tracking-[0.2em]">Detailed Perspective</label>
                  <div className="relative">
                     <Textarea
                      placeholder="How did this mentor guide your journey? Share specific breakthroughs or insights..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="rounded-[2rem] border-emerald-100/50 focus:ring-emerald-500/20 focus:border-emerald-500 min-h-[180px] p-8 text-base font-medium shadow-sm transition-all"
                      maxLength={1000}
                      disabled={submitting}
                    />
                    <div className="absolute top-8 right-8 text-emerald-100">
                      <MessageSquare size={32} />
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-4">
                     <p className="text-[10px] font-bold text-emerald-900/20 uppercase tracking-widest">{comment.length} / 1000 characters</p>
                     {comment.length > 50 && <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 uppercase tracking-widest"><ShieldCheck size={12}/> Detailed insight</span>}
                  </div>
                </div>
  
                <div className="flex gap-4 pt-4">
                   <button 
                    type="button" 
                    onClick={() => router.back()}
                    className="flex-1 py-5 rounded-[1.75rem] border border-emerald-100 text-emerald-700 font-black text-sm uppercase tracking-widest hover:bg-emerald-50 transition-all active:scale-95"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={submitting}
                    className="flex-[2] py-5 signature-gradient text-white rounded-[1.75rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-900/10 hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    {submitting ? <Loader className="animate-spin" size={20} /> : <Sparkles size={20} />}
                    {submitting ? 'Syncing...' : 'Seal Reflection'}
                  </button>
                </div>
              </form>
            </motion.div>
          </main>
        </div>
      </div>
    </MenteeLayout>
  );
}
