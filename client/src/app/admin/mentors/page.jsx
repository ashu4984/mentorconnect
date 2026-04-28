'use client';

import { useEffect, useState } from 'react';
import { getPendingMentors, approveMentor, rejectMentor, getAllUsers } from '@/lib/api/admin';
import { getInitials, getAvatarColor } from '@/lib/utils/helpers';
import toast from 'react-hot-toast';
import { Loader, X, Check, Eye, AlertCircle, FileText, Download, GraduationCap, Calendar, User, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const MentorDetailsModal = ({ mentor, onClose, onApprove, onReject, processing }) => {
  if (!mentor) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm font-plus-jakarta">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="signature-gradient p-8 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl font-bold border border-white/30">
               {getInitials(mentor.profile?.fullName)}
            </div>
            <div>
              <h2 className="text-2xl font-extrabold font-manrope">Verification Sanctuary</h2>
              <p className="text-white/70 text-sm font-medium">Reviewing {mentor.profile?.fullName}&apos;s application</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto p-8 bg-stone-50/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Academic Section */}
            <div className="space-y-6">
               <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200/50">
                  <div className="flex items-center gap-3 mb-4 text-emerald-600">
                    <GraduationCap size={20} />
                    <h3 className="font-bold font-manrope uppercase tracking-widest text-[10px]">Education Background</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-stone-400 tracking-tighter">University</p>
                      <p className="text-stone-900 font-bold">{mentor.profile?.university || 'Not Specified'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-stone-400 tracking-tighter">Program & Graduation</p>
                      <p className="text-stone-900 font-bold">{mentor.profile?.program} (Class of {mentor.profile?.graduationYear})</p>
                    </div>
                  </div>
               </div>

               <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200/50">
                  <div className="flex items-center gap-3 mb-4 text-emerald-600">
                    <User size={20} />
                    <h3 className="font-bold font-manrope uppercase tracking-widest text-[10px]">Contact & Identity</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-stone-400 tracking-tighter">Email Address</p>
                      <p className="text-stone-900 font-bold">{mentor.email}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-stone-400 tracking-tighter">Phone</p>
                      <p className="text-stone-900 font-bold">{mentor.profile?.phone || 'N/A'}</p>
                    </div>
                  </div>
               </div>
            </div>

            {/* Verification Section */}
            <div className="space-y-6">
               <div className="bg-emerald-950 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                    <ShieldCheck size={120} />
                  </div>
                  <h3 className="font-bold font-manrope uppercase tracking-widest text-[10px] text-emerald-400 mb-6 flex items-center gap-2">
                    <FileText size={16} /> Student ID Verification
                  </h3>
                  
                  {mentor.profile?.studentIdProof ? (
                    <div className="space-y-6 relative z-10">
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-sm text-white/60">
                        This mentor has provided a digital copy of their institutional identification. Verify that the University name and expiry date match the application.
                      </div>
                      <a 
                        href={mentor.profile.studentIdProof} 
                        target="_blank" 
                        rel="noreferrer"
                        className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
                      >
                        <Download size={20} /> View Credentials
                      </a>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-8 text-white/40">
                       <AlertCircle size={48} className="mb-4" />
                       <p className="text-sm font-bold">No ID Proof Uploaded</p>
                    </div>
                  )}
               </div>

               <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200/50">
                  <h3 className="font-bold font-manrope uppercase tracking-widest text-[10px] text-stone-400 mb-4">Areas of Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {mentor.profile?.expertise?.map((skill, i) => (
                      <span key={i} className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[11px] font-bold">
                        {skill}
                      </span>
                    ))}
                  </div>
               </div>
            </div>
          </div>
          
          <div className="mt-8 bg-white p-6 rounded-3xl border border-stone-200/50">
            <h3 className="font-bold font-manrope uppercase tracking-widest text-[10px] text-stone-400 mb-2">Personal Biography</h3>
            <p className="text-stone-600 text-sm leading-relaxed italic">{mentor.profile?.bio || 'No biography provided'}</p>
          </div>
        </div>

        <div className="p-8 bg-white border-t border-stone-100 flex justify-end gap-4 shrink-0">
          <button 
            disabled={processing === mentor._id}
            onClick={() => onReject(mentor._id)}
            className="px-8 py-3 bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold rounded-xl active:scale-95 transition-all"
          >
            Reject Application
          </button>
          <button 
            disabled={processing === mentor._id}
            onClick={() => onApprove(mentor._id)}
            className="px-12 py-3 signature-gradient text-white font-bold rounded-xl shadow-lg shadow-emerald-900/10 active:scale-95 transition-all flex items-center gap-2"
          >
            {processing === mentor._id ? <Loader className="animate-spin" size={20} /> : <><Check size={20} /> Verify & Approve</>}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default function MentorApprovalsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(null);
  const [mentors, setMentors] = useState([]);
  const [filter, setFilter] = useState('pending'); // 'pending' or 'all'
  const [selectedMentor, setSelectedMentor] = useState(null);
  
  useEffect(() => {
    loadData();
  }, [filter]);
  
  const loadData = async () => {
    setLoading(true);
    try {
      if (filter === 'pending') {
        const data = await getPendingMentors();
        setMentors(data);
      } else {
        const data = await getAllUsers({ role: 'mentor' });
        setMentors(data);
      }
    } catch (error) {
      toast.error('Failed to load mentor applications');
    } finally {
      setLoading(false);
    }
  };
  
  const handleApprove = async (mentorId) => {
    setProcessing(mentorId);
    try {
      await approveMentor(mentorId);
      toast.success('Sanctuary Verification Successful!');
      setSelectedMentor(null);
      loadData();
    } catch (error) {
      toast.error('Verification failed. System registry error.');
    } finally {
      setProcessing(null);
    }
  };
  
  const handleReject = async (mentorId) => {
    const reason = window.prompt("State strictly verified reason for denial (sent to candidate):");
    if (!reason || !reason.trim()) return;
    
    setProcessing(mentorId);
    try {
      await rejectMentor(mentorId, reason);
      toast.success('Candidate access denied.');
      setSelectedMentor(null);
      loadData();
    } catch (error) {
      toast.error('Rejection sync failed.');
    } finally {
      setProcessing(null);
    }
  };
  
  if (loading && mentors.length === 0) {
     return (
      <div className="flex items-center justify-center min-vh-100 bg-[#f6faf6]">
        <div className="text-center">
          <Loader className="animate-spin h-12 w-12 text-emerald-600 mx-auto mb-4" />
          <p className="text-emerald-900/40 font-bold uppercase tracking-widest text-[10px]">Syncing Application Registry</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f6faf6] text-stone-900 antialiased min-h-screen pb-20">
      <style dangerouslySetInnerHTML={{__html: `
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-headline, .font-manrope { font-family: 'Manrope', sans-serif; }
        .signature-gradient { background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%); }
        .glass-card { background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(20px); }
      `}} />

      {/* Sidebar - Consistent Design */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-white shadow-xl flex flex-col p-8 gap-4 z-40 hidden md:flex">
        <div className="mb-10">
          <h1 className="text-2xl font-extrabold font-manrope bg-emerald-900 bg-clip-text text-transparent">MentorConnect</h1>
          <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Admin Sanctuary</p>
        </div>
        
        <nav className="flex flex-col gap-2">
          {[
            { id: 'dashboard', icon: 'grid_view', label: 'Dashboard' },
            { id: 'mentors', icon: 'verified_user', label: 'Approvals', active: true },
            { id: 'sessions', icon: 'calendar_today', label: 'Sessions' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => router.push(`/admin/${item.id}`)}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold text-sm ${item.active ? 'signature-gradient text-white shadow-lg' : 'text-stone-400 hover:bg-emerald-50 hover:text-emerald-900'}`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="md:ml-64 p-8 md:p-12 transition-all duration-300">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-extrabold font-manrope tracking-tight text-emerald-950 mb-2">Mentor Access Registry</h1>
            <p className="text-stone-500 font-medium italic">Validate credentials and verify education background for candidate admission.</p>
          </div>
          <div className="bg-white p-1 rounded-2xl shadow-sm border border-stone-200/50 flex">
             <button 
              onClick={() => setFilter('pending')}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${filter === 'pending' ? 'signature-gradient text-white shadow-md' : 'text-stone-400 hover:text-stone-900'}`}
             >
                Action Required
             </button>
             <button 
              onClick={() => setFilter('all')}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${filter === 'all' ? 'signature-gradient text-white shadow-md' : 'text-stone-400 hover:text-stone-900'}`}
             >
                All Mentors
             </button>
          </div>
        </header>

        {/* Pending Table */}
        <div className="bg-white rounded-[2.5rem] shadow-ambient overflow-hidden border border-emerald-100/10">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50/50">
                <th className="px-8 py-6 text-[10px] font-bold text-stone-400 uppercase tracking-widest font-manrope">Candidate Node</th>
                <th className="px-8 py-6 text-[10px] font-bold text-stone-400 uppercase tracking-widest font-manrope">Education Hub</th>
                <th className="px-8 py-6 text-[10px] font-bold text-stone-400 uppercase tracking-widest font-manrope">Credential Status</th>
                <th className="px-8 py-6 text-[10px] font-bold text-stone-400 uppercase tracking-widest font-manrope text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {mentors.length > 0 ? (
                mentors.map((mentor) => (
                  <tr key={mentor._id} className="group hover:bg-[#fafdfa] transition-all">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-extrabold shadow-md ${getAvatarColor(mentor.profile?.fullName)}`}>
                          {getInitials(mentor.profile?.fullName || 'A')}
                        </div>
                        <div>
                          <p className="font-extrabold text-stone-900 font-manrope">{mentor.profile?.fullName || 'Candidate'}</p>
                          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-tight">{mentor.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-stone-600">{mentor.profile?.university}</p>
                        <div className="flex gap-2">
                           <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-lg border border-emerald-100/50">Class of {mentor.profile?.graduationYear}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                         {mentor.isApproved ? (
                            <span className="flex items-center gap-1.5 text-emerald-600 px-3 py-1 bg-emerald-50 rounded-full text-[10px] font-bold border border-emerald-100 uppercase tracking-widest">
                               <ShieldCheck size={14} /> Verified Access
                            </span>
                         ) : (
                            <span className="flex items-center gap-1.5 text-amber-600 px-3 py-1 bg-amber-50 rounded-full text-[10px] font-bold border border-amber-100 uppercase tracking-widest">
                               <AlertCircle size={14} /> Level 1 Sync Required
                            </span>
                         )}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <button 
                        onClick={() => setSelectedMentor(mentor)}
                        className="p-3 bg-stone-900 hover:bg-emerald-950 text-white rounded-xl active:scale-95 transition-all group-hover:shadow-lg lg:px-6 flex items-center gap-2 ml-auto"
                       >
                         <Eye size={16} /> <span className="hidden lg:block text-xs font-bold uppercase tracking-widest">Process</span>
                       </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center">
                    <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6">
                       <ShieldCheck size={32} className="text-stone-300" />
                    </div>
                    <h3 className="text-xl font-bold font-manrope text-stone-900 mb-1">Queue Clear</h3>
                    <p className="text-stone-400 text-sm">No pending mentorship applications require verification at this time.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      <AnimatePresence>
        {selectedMentor && (
          <MentorDetailsModal 
            mentor={selectedMentor} 
            onClose={() => setSelectedMentor(null)}
            onApprove={handleApprove}
            onReject={handleReject}
            processing={processing}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
