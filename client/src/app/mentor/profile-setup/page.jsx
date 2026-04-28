'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Loader, Upload, X, Plus, Calendar, BookOpen, 
  Award, Phone, FileText, CheckCircle 
} from 'lucide-react';
import { completeMentorProfile } from '@/lib/api/mentors';
import toast from 'react-hot-toast';

export default function ProfileSetupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    university: '',
    program: '',
    graduationYear: '',
    expertise: [],
    bio: '',
    phone: '',
    availability: [],
    studentIdProof: '',
  });
  const [expertiseInput, setExpertiseInput] = useState('');
  const [availabilityInput, setAvailabilityInput] = useState('');
  
  const totalSteps = 4;
  
  const handleAddExpertise = () => {
    if (expertiseInput.trim() && !formData.expertise.includes(expertiseInput.trim())) {
      if (formData.expertise.length >= 5) {
        toast.error("You can add up to 5 expertise tags");
        return;
      }
      setFormData({
        ...formData,
        expertise: [...formData.expertise, expertiseInput.trim()]
      });
      setExpertiseInput('');
    }
  };
  
  const handleRemoveExpertise = (item) => {
    setFormData({
      ...formData,
      expertise: formData.expertise.filter(e => e !== item)
    });
  };
  
  const handleAddAvailability = () => {
    if (availabilityInput) {
      const dateTime = new Date(availabilityInput).toISOString();
      if (!formData.availability.includes(dateTime)) {
        setFormData({
          ...formData,
          availability: [...formData.availability, dateTime].sort()
        });
        setAvailabilityInput('');
      }
    }
  };
  
  const handleRemoveAvailability = (slot) => {
    setFormData({
      ...formData,
      availability: formData.availability.filter(a => a !== slot)
    });
  };
  
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          studentIdProof: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };
  
  const validateStep = () => {
    switch (step) {
      case 1:
        if (!formData.university || !formData.program || !formData.graduationYear) {
          toast.error('Please fill all required fields');
          return false;
        }
        break;
      case 2:
        if (formData.expertise.length === 0 || !formData.bio) {
          toast.error('Please add at least one expertise and write a bio');
          return false;
        }
        break;
      case 3:
        if (!formData.phone || formData.availability.length === 0) {
          toast.error('Please add phone number and at least one availability slot');
          return false;
        }
        break;
      case 4:
        if (!formData.studentIdProof) {
          toast.error('Please upload your student ID proof');
          return false;
        }
        break;
    }
    return true;
  };
  
  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;
    
    setLoading(true);
    try {
      await completeMentorProfile(formData);
      toast.success('Profile submitted for approval!');
      router.push('/mentor/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to submit profile');
    } finally {
      setLoading(false);
    }
  };

  const stepsInfo = [
    { num: 1, title: 'University', desc: 'Education details' },
    { num: 2, title: 'Expertise', desc: 'Craft your mentor identity' },
    { num: 3, title: 'Availability', desc: 'Set your schedule' },
    { num: 4, title: 'Verification', desc: 'Upload ID proof' }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col antialiased">
      <style dangerouslySetInnerHTML={{__html: `
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .signature-gradient {
            background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%);
        }
        .glass-header {
            background: rgba(246, 250, 246, 0.8);
            backdrop-filter: blur(24px);
        }
        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: #f6faf6;
        }
        h1, h2, h3, h4 {
            font-family: 'Manrope', sans-serif;
        }
      `}} />

      {/* Top Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-header shadow-[0_20px_40px_rgba(43,53,48,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <span className="text-2xl font-bold text-emerald-900 tracking-tight cursor-pointer" onClick={() => router.push('/')}>MentorConnect</span>
          <div className="flex items-center gap-4">
            <span className="text-stone-500 font-label text-sm">Step {step} of {totalSteps}</span>
            <div className="w-32 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full signature-gradient transition-all duration-300" style={{ width: `${(step / totalSteps) * 100}%` }}></div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <header className="mb-12 text-center">
            <h1 className="text-4xl font-extrabold text-on-surface mb-3 tracking-tight">{stepsInfo[step-1].desc}</h1>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">Complete this step to build a compelling mentor profile that stands out to mentees.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Progress Sidebar */}
            <aside className="lg:col-span-3 space-y-8">
              <nav className="flex flex-col gap-6">
                {stepsInfo.map((s) => {
                  const isCompleted = step > s.num;
                  const isActive = step === s.num;
                  const isPending = step < s.num;
                  
                  return (
                    <div key={s.num} className={"flex items-center gap-4 group " + (isPending ? 'opacity-40' : '')}>
                      {isCompleted ? (
                        <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center text-primary font-bold">
                          <span className="material-symbols-outlined text-xl">check_circle</span>
                        </div>
                      ) : (
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${isActive ? 'bg-primary text-on-primary shadow-lg' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                          {s.num}
                        </div>
                      )}
                      <span className={`font-headline ${isActive ? 'font-bold text-on-surface' : (isCompleted ? 'font-semibold text-primary' : 'font-semibold text-on-surface-variant')}`}>
                        {s.title}
                      </span>
                    </div>
                  );
                })}
              </nav>
              <div className="p-6 bg-secondary-container rounded-xl mt-12 hidden lg:block">
                <span className="material-symbols-outlined text-secondary mb-3">lightbulb</span>
                <p className="text-on-secondary-container text-sm leading-relaxed">Mentors with a detailed profile receive <span className="font-bold">3x more</span> session requests.</p>
              </div>
            </aside>

            {/* Form Canvas */}
            <section className="lg:col-span-9">
              <div className="bg-surface-container-lowest rounded-[2rem] p-6 lg:p-10 shadow-[0_20px_40px_rgba(43,53,48,0.06)] relative overflow-hidden flex flex-col min-h-[500px]">
                <form className="space-y-10 flex-1 flex flex-col" onSubmit={step === totalSteps ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
                  
                  {/* Step 1: University */}
                  {step === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 flex-1">
                      <div className="space-y-4">
                        <label className="block text-xl font-bold text-on-surface font-headline mb-4">Educational Background</label>
                        <div>
                          <Label className="text-sm font-bold text-on-surface-variant">University *</Label>
                          <Input className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-4 focus:ring-primary-container transition-all outline-none mt-2 h-14" placeholder="e.g., Stanford University" value={formData.university} onChange={(e) => setFormData({ ...formData, university: e.target.value })} />
                        </div>
                        <div>
                          <Label className="text-sm font-bold text-on-surface-variant">Program/Major *</Label>
                          <Input className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-4 focus:ring-primary-container transition-all outline-none mt-2 h-14" placeholder="e.g., Computer Science" value={formData.program} onChange={(e) => setFormData({ ...formData, program: e.target.value })} />
                        </div>
                        <div>
                          <Label className="text-sm font-bold text-on-surface-variant">Expected Graduation Year *</Label>
                          <Input type="number" min="2024" max="2035" className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-4 focus:ring-primary-container transition-all outline-none mt-2 h-14" placeholder="e.g., 2026" value={formData.graduationYear} onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Expertise */}
                  {step === 2 && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500 flex-1">
                      <div className="space-y-4">
                        <label className="block text-xl font-bold text-on-surface font-headline">Professional Narrative</label>
                        <p className="text-sm text-on-surface-variant mb-4">Briefly describe your journey and how you can help others grow.</p>
                        <textarea className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-4 focus:ring-secondary-container transition-all outline-none resize-none text-on-surface" placeholder="I am a Senior Software Engineer with a passion for architectural design..." rows={5} value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} maxLength={1000} />
                        <p className="text-xs text-on-surface-variant mt-1 text-right">{formData.bio.length}/1000 characters</p>
                      </div>

                      <div className="space-y-6">
                        <div className="flex justify-between items-end">
                          <div>
                            <label className="block text-xl font-bold text-on-surface font-headline">Areas of Expertise</label>
                            <p className="text-sm text-on-surface-variant">Add up to 5 tags that define your mentorship strengths.</p>
                          </div>
                          <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary-container px-3 py-1 rounded-full">{formData.expertise.length}/5 Selected</span>
                        </div>
                        <div className="bg-surface-container-low p-6 rounded-2xl border-none">
                          <div className="flex gap-2 mb-6">
                            <Input id="expertise" className="bg-white border-none rounded-xl h-12 flex-1 outline-none px-4" placeholder="e.g., System Design, Essay Review" value={expertiseInput} onChange={(e) => setExpertiseInput(e.target.value)} onKeyDown={(e) => { if(e.key === 'Enter'){ e.preventDefault(); handleAddExpertise(); } }} />
                            <button type="button" onClick={handleAddExpertise} className="bg-white text-outline px-4 rounded-xl flex items-center justify-center hover:bg-surface-variant shadow-sm transition-colors border border-outline-variant/20">
                              <span className="material-symbols-outlined">add</span>
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {formData.expertise.map((item, index) => (
                              <div key={index} className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-full font-medium shadow-sm">
                                <span>{item}</span>
                                <span className="material-symbols-outlined text-sm cursor-pointer hover:bg-white/20 rounded-full" onClick={() => handleRemoveExpertise(item)}>close</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Availability & Contact */}
                  {step === 3 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 flex-1">
                      <div className="space-y-4">
                        <label className="block text-xl font-bold text-on-surface font-headline">Contact Information</label>
                        <div>
                          <Label className="text-sm font-bold text-on-surface-variant">Phone Number *</Label>
                          <Input type="tel" className="w-full bg-surface-container border-none rounded-xl p-4 focus:ring-4 focus:ring-primary-container transition-all outline-none mt-2 h-14" placeholder="+1234567890" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <label className="block text-xl font-bold text-on-surface font-headline">Available Time Slots</label>
                        <p className="text-sm text-on-surface-variant mb-4">Add your initial availability to get started. You can always update this from the dashboard.</p>
                        <div className="flex gap-2 mb-6">
                           <Input type="datetime-local" className="bg-surface-container border-none rounded-xl h-14 flex-1 outline-none px-4 text-on-surface" value={availabilityInput} onChange={(e) => setAvailabilityInput(e.target.value)} />
                           <button type="button" onClick={handleAddAvailability} className="bg-surface-container text-outline px-6 rounded-xl flex items-center justify-center hover:bg-surface-variant transition-colors border border-outline-variant/20">
                              <span className="material-symbols-outlined">add</span>
                           </button>
                        </div>
                        {formData.availability.length > 0 && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-2">
                            {formData.availability.map((slot, index) => (
                              <div key={index} className="flex flex-row items-center justify-between p-3 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10">
                                <span className="text-sm font-semibold text-on-surface-variant">
                                  {new Date(slot).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                                </span>
                                <button type="button" onClick={() => handleRemoveAvailability(slot)} className="text-error hover:text-error-dim bg-error-container/20 p-1 rounded-full">
                                  <span className="material-symbols-outlined text-sm">close</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Verification */}
                  {step === 4 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 flex-1">
                      <div className="space-y-4">
                        <label className="block text-xl font-bold text-on-surface font-headline mb-4">Institution Verification</label>
                        <div>
                          <Label className="text-sm font-bold text-on-surface-variant">Student ID Proof *</Label>
                          <div className="mt-4">
                            {!formData.studentIdProof ? (
                              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-outline-variant/40 bg-surface-container-low rounded-2xl cursor-pointer hover:border-primary hover:bg-primary-container/10 transition-colors group">
                                <div className="text-center flex flex-col items-center">
                                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                                    <span className="material-symbols-outlined text-primary text-3xl">upload_file</span>
                                  </div>
                                  <p className="text-sm font-bold text-on-surface mb-1">Click to upload or drag and drop</p>
                                  <p className="text-xs text-on-surface-variant">PNG, JPG, PDF up to 5MB</p>
                                </div>
                                <input type="file" accept="image/*,.pdf" onChange={handleFileUpload} className="hidden" />
                              </label>
                            ) : (
                              <div className="border-2 border-primary/20 rounded-2xl p-6 bg-primary-container/10 relative">
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                                    <span className="material-symbols-outlined text-white">check</span>
                                  </div>
                                  <div className="flex-1">
                                    <p className="text-md font-bold text-on-surface">File uploaded successfully</p>
                                    <p className="text-xs text-primary font-medium mt-1">Verification document ready for review</p>
                                  </div>
                                  <button type="button" onClick={() => setFormData({ ...formData, studentIdProof: '' })} className="absolute top-4 right-4 text-on-surface-variant hover:text-error bg-white rounded-full p-2 shadow-sm">
                                    <span className="material-symbols-outlined text-sm">delete</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                          <p className="text-xs text-on-surface-variant mt-4 leading-relaxed max-w-md">
                            This helps us verify you&apos;re a current student. Your ID will be kept strictly confidential in our digital sanctuary.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Form Navigation Controls */}
                  <div className="flex items-center justify-between pt-8 border-none mt-auto">
                    {step > 1 ? (
                      <button type="button" onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-stone-500 font-bold hover:text-on-surface transition-colors py-2 px-4 rounded-xl hover:bg-surface-variant">
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        Back
                      </button>
                    ) : <div></div>}
                    
                    {step < totalSteps ? (
                      <button type="button" onClick={handleNext} className="signature-gradient text-on-primary px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3">
                        Continue Step {step+1}
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    ) : (
                      <button type="submit" disabled={loading} className="signature-gradient text-on-primary px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3 disabled:opacity-70 disabled:hover:scale-100">
                        {loading ? <Loader className="animate-spin" size={20} /> : null}
                        {loading ? 'Submitting...' : 'Submit Profile target'}
                        {!loading && <span className="material-symbols-outlined text-sm">rocket_launch</span>}
                      </button>
                    )}
                  </div>

                </form>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 mt-auto bg-stone-100/50">
        <div className="flex flex-col items-center justify-center gap-6 px-4 text-center">
          <div className="flex gap-8">
            <span className="text-stone-500 hover:text-emerald-700 transition-colors font-label text-xs tracking-wide uppercase cursor-pointer">Privacy Policy</span>
            <span className="text-stone-500 hover:text-emerald-700 transition-colors font-label text-xs tracking-wide uppercase cursor-pointer">Terms of Service</span>
            <span className="text-stone-500 hover:text-emerald-700 transition-colors font-label text-xs tracking-wide uppercase cursor-pointer">Contact Us</span>
          </div>
          <p className="font-label text-xs tracking-wide uppercase text-stone-500">© 2026 SereneMentor. A Digital Sanctuary for Growth.</p>
        </div>
      </footer>
    </div>
  );
}
