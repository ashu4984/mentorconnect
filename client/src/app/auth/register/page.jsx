"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/api/auth";
import { completeMentorProfile } from "@/lib/api/mentors";
import { selectLoading, selectError, setError, setLoading, setUser } from "@/store/userSlice";
import toast from "react-hot-toast";
import Link from "next/link";
import { Loader } from "lucide-react";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "mentee",
    university: "",
    program: "",
    graduationYear: new Date().getFullYear() + 4,
    expertise: "",
    bio: "",
    phone: "",
    studentIdProof: "",
  });

  const dispatch = useDispatch();
  const router = useRouter();
  const { user, isAuthenticated, loading, error } = useSelector((state) => state.user);

  useEffect(() => {
    if (isAuthenticated && user && !loading) {
      console.log("Registration Success - Checking Redirect", { role: user.role, step });
      
      // Prevent premature redirect for mentors during setup steps
      if (user.role === "mentor" && step < 3) {
        return;
      }

      const { role, isApproved } = user;
      
      if (role === "admin") {
        window.location.href = "/admin/dashboard";
      } else if (role === "mentor") {
        if (isApproved === false) {
          window.location.href = "/mentor/pending";
        } else {
          window.location.href = "/mentor/dashboard";
        }
      } else {
        window.location.href = "/dashboard";
      }
    }
  }, [isAuthenticated, user, loading, step]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, studentIdProof: reader.result });
      toast.success("Document attached");
    };
    reader.readAsDataURL(file);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleFinalSubmit = async (e) => {
    e?.preventDefault();
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const registerResponse = await registerUser({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      if (registerResponse.success) {
        dispatch(setUser({ user: registerResponse.user, token: registerResponse.token }));

        if (formData.role === "mentor") {
          try {
            await completeMentorProfile({
              university: formData.university,
              program: formData.program,
              graduationYear: parseInt(formData.graduationYear),
              expertise: formData.expertise.split(",").map((e) => e.trim()).filter(Boolean),
              bio: formData.bio,
              phone: formData.phone,
              studentIdProof: formData.studentIdProof,
              availability: [],
            });
            toast.success("Profile submitted for admin approval!");
          } catch (profileError) {
            toast.error("Registration successful, but profile completion failed.");
            router.push("/mentor/profile-setup");
          }
        } else {
          toast.success(`Welcome, ${formData.fullName}!`);
        }
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Registration failed";
      dispatch(setError(errorMsg));
      toast.error(errorMsg);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col">
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md">
        <div className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
          <div className="text-2xl font-extrabold text-primary font-headline tracking-tight">MentorConnect</div>
          <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors duration-300 font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-xl">close</span>
            <span>Exit</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow pt-32 pb-20 px-6 flex flex-col items-center">
        <div className="w-full max-w-xl mb-12">
          <div className="flex justify-between items-center mb-4 px-2">
            <span className="text-xs font-bold font-headline uppercase tracking-widest text-primary">
              Step {step}: {step === 1 ? "Role Selection" : step === 2 ? "Basic Details" : "Verification"}
            </span>
            <span className="text-xs font-medium text-on-surface-variant">Step {step} of {formData.role === 'mentor' ? 3 : 2}</span>
          </div>
          <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
            <div className={`h-full bg-primary rounded-full transition-all duration-500`} style={{ width: `${(step / (formData.role === 'mentor' ? 3 : 2)) * 100}%` }}></div>
          </div>
        </div>

        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-40">
            <h1 className="text-4xl font-headline font-extrabold text-on-surface leading-tight mb-6">Begin your growth journey.</h1>
            <p className="text-on-surface-variant leading-relaxed mb-8">Choose your path within our digital sanctuary. Whether you&apos;re here to guide or to grow, we&apos;ve crafted a space just for you.</p>
            <div className="bg-surface-container-low p-6 rounded-xl space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary-container p-2 rounded-lg">
                  <span className="material-symbols-outlined text-primary">verified_user</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-on-surface">Secure & Private</p>
                  <p className="text-xs text-on-surface-variant">Your data is encrypted and handled with care.</p>
                </div>
              </div>
            </div>
            {error && (
              <div className="mt-6 p-4 bg-error-container/20 border border-error text-error rounded-xl text-sm font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined">error</span>
                {error}
              </div>
            )}
            <p className="mt-8 text-sm text-on-surface-variant">
              Already a member? <Link href="/auth/login" className="text-primary font-bold hover:underline">Log in</Link>
            </p>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <form onSubmit={(e) => { e.preventDefault(); if (step === (formData.role === 'mentor' ? 3 : 2)) handleFinalSubmit(); else nextStep(); }}>
              
              {/* STEP 1 */}
              {step === 1 && (
                <section className="space-y-6 animate-in slide-in-from-right fade-in">
                  <h2 className="text-xl font-headline font-bold text-on-surface">How would you like to participate?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div onClick={() => setFormData({...formData, role: 'mentee'})} className={`group cursor-pointer p-6 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] transition-all duration-300 ${formData.role === 'mentee' ? 'bg-surface-container-lowest scale-[1.02] ring-2 ring-primary' : 'bg-surface-container-lowest ring-2 ring-transparent hover:ring-primary/20 hover:scale-[1.02]'}`}>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${formData.role === 'mentee' ? 'signature-gradient text-on-primary' : 'bg-secondary-container text-secondary'}`}>
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: formData.role === 'mentee' ? "'FILL' 1" : "'FILL' 0" }}>school</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2">Mentee</h3>
                      <p className="text-sm text-on-surface-variant mb-6">I want to find a mentor and accelerate my learning.</p>
                      <div className="flex items-center text-primary font-bold text-sm">
                        {formData.role === 'mentee' ? <><span className="material-symbols-outlined mr-2">check_circle</span><span>Selected</span></> : <><span>Select path</span><span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span></>}
                      </div>
                    </div>
                    <div onClick={() => setFormData({...formData, role: 'mentor'})} className={`group cursor-pointer p-6 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] transition-all duration-300 ${formData.role === 'mentor' ? 'bg-surface-container-lowest scale-[1.02] ring-2 ring-primary' : 'bg-surface-container-lowest ring-2 ring-transparent hover:ring-primary/20 hover:scale-[1.02]'}`}>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${formData.role === 'mentor' ? 'signature-gradient text-on-primary' : 'bg-primary-container text-primary'}`}>
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: formData.role === 'mentor' ? "'FILL' 1" : "'FILL' 0" }}>psychology</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2">Mentor</h3>
                      <p className="text-sm text-on-surface-variant mb-6">I want to share my expertise and guide others.</p>
                      <div className="flex items-center text-primary font-bold text-sm">
                        {formData.role === 'mentor' ? <><span className="material-symbols-outlined mr-2">check_circle</span><span>Selected</span></> : <><span>Select path</span><span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span></>}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <section className="space-y-6 animate-in slide-in-from-right fade-in bg-surface-container-low p-8 rounded-2xl">
                  <h2 className="text-xl font-headline font-bold text-on-surface">Account Credentials</h2>
                  <div className="space-y-4">
                    <input type="text" placeholder="Full Name *" required className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                    <input type="email" placeholder="Email Address *" required className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value.toLowerCase()})} />
                    <input type="password" placeholder="Password (min 6 chars) *" minLength={6} required className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                  </div>
                </section>
              )}

              {/* STEP 3 (Mentor Only) */}
              {step === 3 && formData.role === 'mentor' && (
                <section className="space-y-8 animate-in slide-in-from-right fade-in bg-surface-container-low p-8 rounded-2xl">
                  <div>
                    <h2 className="text-xl font-headline font-bold text-on-surface mb-4">Mentor Details & Verification</h2>
                    <div className="space-y-4">
                      <input type="text" placeholder="University *" required className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={formData.university} onChange={e => setFormData({...formData, university: e.target.value})} />
                      <input type="text" placeholder="Program / Major *" required className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={formData.program} onChange={e => setFormData({...formData, program: e.target.value})} />
                      <input type="tel" placeholder="Phone Number *" required className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                      <input type="text" placeholder="Expertise (comma separated)" className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={formData.expertise} onChange={e => setFormData({...formData, expertise: e.target.value})} />
                      <textarea placeholder="Your bio (min 50 chars) *" required minLength={50} className="w-full px-4 py-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest h-32 resize-none" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-on-surface mb-2">Verification Document *</h3>
                    <div className="border-2 border-dashed border-outline-variant/30 bg-surface-container-lowest rounded-2xl p-8 flex flex-col items-center justify-center text-center group hover:border-primary/50 transition-colors relative">
                      <div className="w-16 h-16 rounded-full bg-primary-container/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-primary text-3xl">cloud_upload</span>
                      </div>
                      <p className="text-on-surface font-semibold mb-1">{formData.studentIdProof ? "Document Ready" : "Upload Document"}</p>
                      <input type="file" required onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*,.pdf" />
                      <span className="px-6 py-2 rounded-full border border-outline-variant/50 text-primary font-bold text-xs mt-2">{formData.studentIdProof ? "Replace File" : "Browse Files"}</span>
                    </div>
                  </div>
                </section>
              )}

              <div className="flex items-center justify-between pt-8">
                {step > 1 ? (
                  <button type="button" onClick={prevStep} className="flex items-center gap-2 px-8 py-4 rounded-full text-on-surface-variant font-bold hover:bg-surface-container-high transition-all">
                    <span className="material-symbols-outlined">west</span>
                    <span>Back</span>
                  </button>
                ) : <div></div>}
                <button type="submit" disabled={loading || (step === 3 && formData.role === 'mentor' && !formData.studentIdProof)} className="signature-gradient px-10 py-4 rounded-full text-on-primary font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center gap-2 disabled:opacity-50">
                  {loading && <Loader className="animate-spin" size={18} />}
                  <span>{step === (formData.role === 'mentor' ? 3 : 2) ? "Complete Registration" : "Continue"}</span>
                  <span className="material-symbols-outlined">east</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-surface-container-high bg-white py-12 mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 gap-6 max-w-7xl mx-auto">
          <p className="font-body text-xs text-on-surface-variant">© 2026 MentorConnect. A Digital Sanctuary for Growth.</p>
          <div className="flex gap-8">
            <Link href="/" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/" className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
