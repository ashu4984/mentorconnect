'use client';

import { useState } from 'react';
import { Loader } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import toast from 'react-hot-toast';
import { createReview } from '@/lib/api/reviews';
import { StarRating } from '@/components/ui/star-rating';

export const ReviewModal = ({ isOpen, onClose, session, onSuccess }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    
    if (!comment.trim()) {
      toast.error('Please write a review comment');
      return;
    }
    
    setLoading(true);
    
    try {
      // ✅ Sanctuary Dynamic: Handle Mock Sessions
      if (session?._id?.toString().startsWith('mock')) {
        console.log("🕯️ Sanctuary: Simulating success for momentum sample...");
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network
      } else {
        const reviewData = {
          sessionId: session._id,
          rating,
          comment: comment.trim(),
        };
        await createReview(reviewData);
      }
      
      toast.success('Review submitted successfully!');
      setRating(0);
      setComment('');
      onSuccess?.();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };
  
  const otherUser = session?.mentor || session?.mentee;
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-none shadow-2xl p-0 overflow-hidden font-plus-jakarta">
        <div className="signature-gradient p-8 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold font-manrope">Share Your Wisdom</DialogTitle>
          </DialogHeader>
          <p className="text-white/60 text-sm mt-1">Your reflection helps the sanctuary grow.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-white">
          {/* Session Info */}
          <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100/50">
            <h4 className="font-bold text-emerald-950 mb-1">
              {otherUser?.fullName}
            </h4>
            <p className="text-xs text-emerald-700/60 font-medium uppercase tracking-widest">{session?.topic}</p>
          </div>
          
          {/* Rating */}
          <div className="space-y-3">
            <Label className="text-xs font-bold text-emerald-900/40 uppercase tracking-widest">Experience Rating *</Label>
            <div className="flex items-center gap-4 bg-emerald-50/20 p-4 rounded-2xl border border-emerald-100/10">
              <StarRating 
                rating={rating} 
                onRatingChange={setRating}
                size={32}
              />
              {rating > 0 && (
                <span className="text-sm font-bold text-emerald-700">
                  {rating}.0
                </span>
              )}
            </div>
          </div>
          
          {/* Comment */}
          <div className="space-y-3">
            <Label htmlFor="comment" className="text-xs font-bold text-emerald-900/40 uppercase tracking-widest">Your Perspective *</Label>
            <Textarea
              id="comment"
              placeholder="How did this session guide your growth?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="rounded-2xl border-emerald-100/50 focus:ring-emerald-500/20 focus:border-emerald-500 min-h-[120px] text-sm font-medium"
              required
              maxLength={1000}
              disabled={loading}
            />
            <div className="flex justify-end">
               <p className="text-[10px] font-bold text-emerald-900/20 uppercase tracking-tighter">{comment.length}/1000 characters</p>
            </div>
          </div>
          
          <DialogFooter className="flex gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border-emerald-100 text-emerald-700 font-bold px-6"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="signature-gradient rounded-xl font-bold px-8 shadow-lg shadow-emerald-900/10 active:scale-95">
              {loading && <Loader className="animate-spin mr-2" size={16} />}
              {loading ? 'Syncing...' : 'Submit Review'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
