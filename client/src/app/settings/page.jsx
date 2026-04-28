'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MenteeLayout } from '@/components/layout/mentee-layout';
import { MentorLayout } from '@/components/layout/mentor-layout';
import toast from 'react-hot-toast';
import { getInitials, getAvatarColor } from '@/lib/utils/helpers';
import api from '@/lib/api/axios'; // Adjust this import based on your real API helper
import Image from 'next/image';
import { User } from 'lucide-react';

export default function MentorSettingsPage() {
  const router = useRouter();
  const { user, updateProfile } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    headline: '',
    bio: '',
    hourlyRate: 0,
    currency: 'USD',
    linkedinUrl: '',
    githubUrl: '',
    expertise: []
  });

  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.profile?.fullName || user.email?.split('@')[0] || '',
        email: user.email || '',
        headline: user.profile?.title || user.profile?.headline || '',
        bio: user.profile?.bio || '',
        hourlyRate: user.profile?.hourlyRate || 0,
        currency: 'USD',
        linkedinUrl: user.profile?.socialLinks?.linkedin || '',
        githubUrl: user.profile?.socialLinks?.github || '',
        expertise: user.profile?.expertise || []
      });
    }
  }, [user]);

  const handleSave = async () => {
    setLoading(true);
    try {
      // Typically you'd have an API call here. Using updateProfile or an axios put.
      // await updateProfile({ ...formData });
      toast.success('Global settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpertise = () => {
    if (newSkill.trim() && !formData.expertise.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        expertise: [...formData.expertise, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveExpertise = (skillToRemove) => {
    setFormData({
      ...formData,
      expertise: formData.expertise.filter(skill => skill !== skillToRemove)
    });
  };

  const SettingsContent = (
    <div className="font-plus-jakarta">
      <header className="mb-12">
        <h1 className="text-5xl font-manrope font-black text-emerald-950 tracking-tight mb-3">Account Sanctuary</h1>
        <p className="text-emerald-700/60 text-lg font-medium">Manage your digital sanctuary. Adjust your identity, configure integrations, and keep your connection secure.</p>
      </header>

      <div className="space-y-16 pb-24">
        
        {/* Section 1: Profile Identity */}
        <section className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
          <div className="flex items-center gap-4 mb-10">
             <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <User size={24} />
             </div>
             <h2 className="text-2xl font-manrope font-black text-emerald-950 tracking-tight">Identity Foundation</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative group">
                <div className={`w-48 h-48 rounded-[3rem] shadow-2xl flex items-center justify-center text-6xl font-manrope font-black text-white overflow-hidden transition-transform duration-500 group-hover:scale-[1.02] ${!user?.profile?.photo ? 'signature-gradient' : 'bg-white'}`}>
                    {user?.profile?.photo ? (
                       <img src={user.profile.photo} className="w-full h-full object-cover" alt="" />
                    ) : (formData.fullName ? getInitials(formData.fullName) : 'U')}
                </div>
                <button className="absolute -bottom-4 -right-4 signature-gradient text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white hover:scale-110 active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-[24px]">add_a_photo</span>
                </button>
              </div>
              <div className="mt-8 space-y-2">
                <button className="w-full signature-gradient text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-950/20 hover:opacity-90 transition-all active:scale-95">
                  Update Essence
                </button>
                <button className="w-full text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-50 py-3 rounded-xl transition-all">
                  Remove Avatar
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Full Name</label>
                  <input 
                    className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-6 py-4 font-bold text-emerald-950 placeholder:text-emerald-900/20 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none" 
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div className="space-y-2 opacity-50">
                  <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Immutable Email</label>
                  <input 
                    disabled
                    className="w-full bg-emerald-100/20 border border-emerald-100/30 rounded-2xl px-6 py-4 font-bold text-emerald-950/40 cursor-not-allowed outline-none" 
                    type="email" 
                    value={formData.email}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Professional Headline</label>
                <input 
                  className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-6 py-4 font-bold text-emerald-950 placeholder:text-emerald-900/20 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none" 
                  type="text" 
                  placeholder="e.g. Senior Guide at Digital Sanctuary"
                  value={formData.headline}
                  onChange={(e) => setFormData({...formData, headline: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Journey Narrative (Bio)</label>
                <textarea 
                  className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-3xl px-6 py-6 font-bold text-emerald-950 placeholder:text-emerald-900/20 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none resize-none min-h-[160px] leading-relaxed" 
                  placeholder="Share the story of your growth..."
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Mentorship Profile */}
        {user?.role === 'mentor' && (
          <section className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
            <div className="flex items-center gap-4 mb-10">
               <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <span className="material-symbols-outlined">psychology</span>
               </div>
               <h2 className="text-2xl font-manrope font-black text-emerald-950 tracking-tight">Mentorship Settings</h2>
            </div>
          
            <div className="space-y-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Expertise Mastery Tags</label>
                <div className="flex flex-col gap-4 p-8 bg-emerald-50/30 rounded-[2.5rem] border border-emerald-100/20">
                  <div className="flex flex-wrap gap-3">
                    {formData.expertise.map((skill, index) => (
                      <span key={index} className="bg-white border border-emerald-100 text-emerald-700 px-5 py-2 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center gap-3 shadow-sm hover:border-emerald-300 transition-all">
                        {skill} 
                        <button 
                          className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-300 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-all" 
                          onClick={() => handleRemoveExpertise(skill)}
                        >
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </span>
                    ))}
                    {formData.expertise.length === 0 && (
                      <span className="text-sm text-emerald-900/20 font-bold italic">Share your unique mastery areas with the community.</span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 mt-4">
                    <input 
                      type="text" 
                      placeholder="e.g. AWS, Design Systems, DeepMind Architecture" 
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddExpertise()}
                      className="flex-1 bg-white border border-emerald-100/50 rounded-2xl px-6 py-4 font-bold text-emerald-950 focus:ring-4 focus:ring-emerald-500/5 outline-none" 
                    />
                    <button 
                      onClick={handleAddExpertise}
                      className="signature-gradient text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-2xl font-black">add</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Energy Exchange (Hourly Rate)</label>
                  <div className="relative group">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-emerald-300 font-black">$</span>
                    <input 
                      className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl pl-10 pr-6 py-4 font-black text-emerald-950 focus:ring-4 focus:ring-emerald-500/5 outline-none" 
                      type="number" 
                      value={formData.hourlyRate}
                      onChange={(e) => setFormData({...formData, hourlyRate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Preferred Currency</label>
                  <div className="relative">
                    <select 
                      className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-6 py-4 font-black text-emerald-950 focus:ring-4 focus:ring-emerald-500/5 outline-none appearance-none cursor-pointer"
                      value={formData.currency}
                      onChange={(e) => setFormData({...formData, currency: e.target.value})}
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="INR">INR (₹)</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-300">expand_more</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Social Sanctuary Connections</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center gap-4 bg-emerald-50/30 p-2 rounded-[1.5rem] border border-emerald-100/20 group focus-within:bg-white transition-all">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-emerald-100/50 flex items-center justify-center text-emerald-600">
                      <span className="material-symbols-outlined">link</span>
                    </div>
                    <input 
                      className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold text-emerald-950 placeholder:text-emerald-900/20" 
                      placeholder="LinkedIn Profile URL" 
                      type="text" 
                      value={formData.linkedinUrl}
                      onChange={(e) => setFormData({...formData, linkedinUrl: e.target.value})}
                    />
                  </div>
                  
                  <div className="flex items-center gap-4 bg-emerald-50/30 p-2 rounded-[1.5rem] border border-emerald-100/20 group focus-within:bg-white transition-all">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-emerald-100/50 flex items-center justify-center text-emerald-600">
                      <span className="material-symbols-outlined">code</span>
                    </div>
                    <input 
                      className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold text-emerald-950 placeholder:text-emerald-900/20" 
                      placeholder="GitHub / Portfolio URL" 
                      type="text" 
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({...formData, githubUrl: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section 3: Integrations */}
        <section className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
          <div className="flex items-center gap-4 mb-10">
             <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <span className="material-symbols-outlined">hub</span>
             </div>
             <h2 className="text-2xl font-manrope font-black text-emerald-950 tracking-tight">Sync & Flow</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 'meet', name: 'Google Meet', type: 'Video', icon: 'videocam', color: 'text-blue-500', connected: false },
              { id: 'cal', name: 'Google Calendar', type: 'Scheduling', icon: 'calendar_month', color: 'text-emerald-500', connected: true },
              { id: 'zoom', name: 'Zoom', type: 'Video', icon: 'video_call', color: 'text-blue-600', connected: false },
            ].map((tool) => (
              <div key={tool.id} className={`p-8 rounded-[2.5rem] border transition-all hover:shadow-xl ${tool.connected ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-emerald-50 hover:border-emerald-100'}`}>
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-emerald-100/50 flex items-center justify-center mb-6">
                  <span className={`material-symbols-outlined text-3xl ${tool.color}`}>{tool.icon}</span>
                </div>
                <h4 className="font-black text-emerald-950 mb-1 leading-none">{tool.name}</h4>
                <p className="text-[10px] text-emerald-700/40 font-black uppercase tracking-widest mb-6">{tool.type}</p>
                <button className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tool.connected ? 'bg-white text-emerald-700 hover:bg-emerald-100' : 'signature-gradient text-white hover:opacity-90'}`}>
                  {tool.connected ? 'Manage Sync' : 'Initiate Sync'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Security */}
        <section className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
          <div className="flex items-center gap-4 mb-10">
             <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <span className="material-symbols-outlined">security</span>
             </div>
             <h2 className="text-2xl font-manrope font-black text-emerald-950 tracking-tight">Access Sanctuary</h2>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">New Sanctuary Key (Password)</label>
                <input className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-6 py-4 font-bold text-emerald-950 outline-none" placeholder="••••••••" type="password" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Confirm Secret Key</label>
                <input className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-6 py-4 font-bold text-emerald-950 outline-none" placeholder="••••••••" type="password" />
              </div>
              <button className="md:col-span-2 signature-gradient text-white px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-950/20 active:scale-95 transition-all">
                Update Security Key
              </button>
            </div>

            {user?.role === 'mentor' && (
              <div className="p-10 bg-emerald-950 rounded-[2.5rem] border border-emerald-800 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-800/20 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-manrope font-black mb-2 leading-none">Financial Sanctuary</h3>
                  <p className="text-emerald-100/60 text-sm font-medium mb-10">Manage your earnings and payout frequency.</p>
                  <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-emerald-900/50 rounded-2xl border border-emerald-800 backdrop-blur-md gap-6">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-emerald-800 rounded-2xl flex items-center justify-center text-emerald-300">
                        <span className="material-symbols-outlined text-3xl">payments</span>
                      </div>
                      <div>
                        <p className="font-black text-lg leading-none mb-1">Stripe Connected</p>
                        <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest leading-none">Active & Verified</p>
                      </div>
                    </div>
                    <button className="px-8 py-3 bg-white text-emerald-950 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-emerald-50 transition-all active:scale-95">
                      Enter Dashboard
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 6: Danger Zone */}
        <section className="bg-red-50/30 p-10 rounded-[3rem] border border-red-100 shadow-sm">
           <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
             <div>
                <h2 className="text-2xl font-manrope font-black text-red-950 tracking-tight flex items-center gap-4 mb-2">
                  <span className="material-symbols-outlined text-red-500">warning</span> 
                  Irreversible Actions
                </h2>
                <p className="text-red-900/60 text-sm font-medium leading-relaxed max-w-xl">Actions within this zone will permanently disconnect you from the MentorConnect sanctuary. Please proceed with extreme caution.</p>
             </div>
             <button className="px-10 py-4 bg-red-500 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-xl shadow-red-500/20 hover:bg-red-600 transition-all active:scale-95">
               Leave Sanctuary Permanently
             </button>
           </div>
        </section>
      </div>

      {/* Global Actions Footer */}
      <footer className="fixed bottom-0 left-0 lg:left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-emerald-100/30 p-8 flex items-center justify-end gap-6 z-40">
        <button 
          className="px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest text-emerald-900/40 hover:bg-emerald-50 transition-all"
          onClick={() => router.back()}
        >
          Discard Changes
        </button>
        <button 
          className="signature-gradient px-12 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white shadow-2xl shadow-emerald-900/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Synchronizing...' : 'Commit Sanctuary Changes'}
        </button>
      </footer>
    </div>
  );

  const Layout = user?.role === 'mentor' ? MentorLayout : MenteeLayout;

  return (
    <Layout>
      {SettingsContent}
    </Layout>
  );
}
