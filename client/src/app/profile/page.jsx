"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import { getCurrentUser } from "@/lib/api/auth";
import { updateMentorProfile, getMyMentorProfile } from "@/lib/api/mentors";
import { updateUser } from "@/store/userSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import apiClient from "@/lib/api/axios";
import { Loader, User } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getInitials, getAvatarColor } from "@/lib/utils/helpers";
import { MenteeLayout } from "@/components/layout/mentee-layout";
import { MentorLayout } from "@/components/layout/mentor-layout";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const dispatch = useDispatch();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    bio: "",
    photo: "",
    university: "",
    program: "",
    graduationYear: "",
    expertise: "",
    targetUniversities: "",
    desiredProgram: "",
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/login");
    } else if (isAuthenticated) {
      loadProfile();
    }
  }, [authLoading, isAuthenticated, router]);

  const loadProfile = async () => {
    try {
      const userData = await getCurrentUser();

      let mentorData = null;
      if (userData.user.role === "mentor") {
        try {
          mentorData = await getMyMentorProfile();
        } catch (e) {
          console.log("Mentor profile not complete");
        }
      }

      const profile = userData.user.profile || {};

      setFormData({
        fullName: profile.fullName || "",
        email: userData.user.email || "",
        phone: profile.phone || "",
        bio: profile.bio || "",
        photo: profile.photo || "",
        university: profile.university || "",
        program: profile.program || "",
        graduationYear: profile.graduationYear || "",
        expertise: Array.isArray(profile.expertise) ? profile.expertise.join(", ") : "",
        targetUniversities: Array.isArray(profile.targetUniversities) ? profile.targetUniversities.join(", ") : "",
        desiredProgram: profile.desiredProgram || "",
      });
    } catch (error) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    setUploadingPhoto(true);

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64Image = reader.result;
        setFormData({ ...formData, photo: base64Image });
        toast.success("Photo loaded locally");
      } catch (error) {
        toast.error("Failed to process photo");
      } finally {
        setUploadingPhoto(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const profileUpdateData = {
        fullName: formData.fullName,
        phone: formData.phone,
        bio: formData.bio,
        photo: formData.photo,
      };

      if (user?.role === "mentor") {
        profileUpdateData.expertise = formData.expertise.split(",").map((e) => e.trim()).filter(Boolean);
        await updateMentorProfile(profileUpdateData);
      } else if (user?.role === "mentee") {
        profileUpdateData.targetUniversities = formData.targetUniversities.split(",").map((u) => u.trim()).filter(Boolean);
        profileUpdateData.desiredProgram = formData.desiredProgram;
        await apiClient.put("/auth/profile", profileUpdateData);
      } else {
        await apiClient.put("/auth/profile", profileUpdateData);
      }

      dispatch(updateUser({ profile: profileUpdateData }));
      toast.success("Profile updated successfully!");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-surface">
        <Loader className="animate-spin h-12 w-12 text-primary" />
      </div>
    );
  }

  // Dashboard router dest based on role
  const dashboardLink = user?.role === "admin" ? "/admin/dashboard" : user?.role === "mentor" ? "/mentor/dashboard" : "/dashboard";

  const ProfileContent = (
    <div className="font-plus-jakarta">
      <header className="mb-12 text-left">
        <h1 className="text-5xl font-manrope font-black text-emerald-950 tracking-tight mb-3">Your Digital Identity</h1>
        <p className="text-emerald-700/60 text-lg font-medium">Curate your professional presence within the Sanctuary.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-12">
        
        {/* Identity Core */}
        <section className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <User size={24} />
            </div>
            <h3 className="text-2xl font-manrope font-black text-emerald-950">Core Identity</h3>
          </div>

          <div className="flex flex-col md:flex-row gap-10 mb-12 items-center md:items-start p-8 bg-emerald-50/30 rounded-[2.5rem] border border-emerald-100/20">
            <div className="relative shrink-0">
              <div className={`w-40 h-40 rounded-[2.5rem] flex items-center justify-center text-5xl font-manrope font-black text-white shadow-2xl overflow-hidden ${!formData.photo ? 'signature-gradient' : ''}`}>
                {formData.photo ? (
                  <img src={formData.photo} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  formData.fullName ? getInitials(formData.fullName) : "U"
                )}
              </div>
              {uploadingPhoto && (
                <div className="absolute inset-0 bg-emerald-950/40 rounded-[2.5rem] flex items-center justify-center backdrop-blur-sm">
                  <Loader className="animate-spin text-white" size={32} />
                </div>
              )}
              <label className="absolute -bottom-4 -right-4 signature-gradient text-white w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer shadow-2xl hover:scale-110 active:scale-95 transition-all border-4 border-white">
                <span className="material-symbols-outlined text-[24px]">add_a_photo</span>
                <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} disabled={uploadingPhoto} />
              </label>
            </div>
            <div className="flex-1 space-y-3 text-center md:text-left">
              <p className="font-black text-emerald-950 text-xl font-manrope">Profile Avatar</p>
              <p className="text-sm text-emerald-700/60 leading-relaxed font-medium">A professional headshot builds trust. Upload a clear, friendly picture of yourself to help fellow members recognize you in the Sanctuary.</p>
              <div className="flex flex-wrap gap-2 pt-2">
                 <span className="px-4 py-1.5 bg-white border border-emerald-100 rounded-full text-[10px] font-black text-emerald-700 uppercase tracking-widest">JPG / PNG</span>
                 <span className="px-4 py-1.5 bg-white border border-emerald-100 rounded-full text-[10px] font-black text-emerald-700 uppercase tracking-widest">Max 5MB</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Full Name</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors">
                  <User size={20} />
                </div>
                <input 
                  value={formData.fullName} 
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
                  className="w-full pl-14 bg-emerald-50/50 border border-emerald-100/50 rounded-2xl py-4 font-bold text-emerald-950 placeholder:text-emerald-900/20 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none" 
                  placeholder="e.g. Alex Sanctuary"
                  required 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Email (Immutable)</label>
              <div className="relative opacity-50 cursor-not-allowed">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300">
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                </div>
                <input 
                  value={formData.email} 
                  className="w-full pl-14 bg-emerald-100/20 border border-emerald-100/30 rounded-2xl py-4 font-bold text-emerald-950/40 outline-none" 
                  disabled 
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Phone Connection</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors">
                   <span className="material-symbols-outlined text-[20px]">call</span>
                </div>
                <input 
                  type="tel"
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  className="w-full pl-14 bg-emerald-50/50 border border-emerald-100/50 rounded-2xl py-4 font-bold text-emerald-950 placeholder:text-emerald-900/20 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none" 
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Legacy Biography</label>
              <div className="relative group">
                <textarea 
                  value={formData.bio} 
                  onChange={(e) => setFormData({...formData, bio: e.target.value})} 
                  className="w-full bg-emerald-50/50 border border-emerald-100/50 rounded-3xl p-6 font-bold text-emerald-950 placeholder:text-emerald-900/20 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none min-h-[160px] resize-none leading-relaxed" 
                  placeholder="Share your journey, your philosophy, and the wisdom you seek or offer..."
                  maxLength={500}
                />
                <div className="absolute bottom-4 right-6 text-[10px] font-black text-emerald-900/20 uppercase tracking-widest">{formData.bio.length} / 500</div>
              </div>
            </div>
          </div>
        </section>

        {/* Role-Specific Content */}
        {user?.role === "mentor" && (
          <section className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <span className="material-symbols-outlined">school</span>
              </div>
              <h3 className="text-2xl font-manrope font-black text-emerald-950">Academic Credentials</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2 opacity-50">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">University (Verified)</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300">account_balance</span>
                  <input value={formData.university} className="w-full pl-14 bg-emerald-50/50 border border-emerald-100/30 rounded-2xl py-4 font-bold text-emerald-950 outline-none" disabled />
                </div>
              </div>

              <div className="space-y-2 opacity-50">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Program (Verified)</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300">workspace_premium</span>
                  <input value={formData.program} className="w-full pl-14 bg-emerald-50/50 border border-emerald-100/30 rounded-2xl py-4 font-bold text-emerald-950 outline-none" disabled />
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Mastery Areas</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-5 top-6 text-emerald-300 group-focus-within:text-emerald-600 transition-colors">local_fire_department</span>
                  <textarea 
                    value={formData.expertise} 
                    onChange={(e) => setFormData({...formData, expertise: e.target.value})} 
                    className="w-full pl-14 bg-emerald-50/50 border border-emerald-100/50 rounded-3xl p-6 font-bold text-emerald-950 placeholder:text-emerald-900/20 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none min-h-[100px] resize-none" 
                    placeholder="e.g. System Design, Product Management, React (Comma separated)"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {user?.role === "mentee" && (
          <section className="bg-white p-10 rounded-[3rem] shadow-ambient border border-emerald-100/10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <span className="material-symbols-outlined">explore</span>
              </div>
              <h3 className="text-2xl font-manrope font-black text-emerald-950">Mentorship Ambitions</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Target Sanctuaries</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors">flag</span>
                  <input 
                    value={formData.targetUniversities} 
                    onChange={(e) => setFormData({...formData, targetUniversities: e.target.value})}
                    className="w-full pl-14 bg-emerald-50/50 border border-emerald-100/50 rounded-2xl py-4 font-bold text-emerald-950 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none" 
                    placeholder="e.g. Stanford, MIT, Harvard (Comma separated)"
                  />
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black text-emerald-900/30 uppercase tracking-[0.2em] pl-1">Desired Path</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors">book</span>
                  <input 
                    value={formData.desiredProgram} 
                    onChange={(e) => setFormData({...formData, desiredProgram: e.target.value})}
                    className="w-full pl-14 bg-emerald-50/50 border border-emerald-100/50 rounded-2xl py-4 font-bold text-emerald-950 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all outline-none" 
                    placeholder="e.g. Computer Science, Public Policy"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Action Footer */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-end gap-4 mt-12 pt-8 border-t border-emerald-100/30">
          <button 
            type="button" 
            onClick={() => router.back()} 
            className="w-full md:w-auto px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-emerald-900/40 hover:bg-emerald-50 transition-all"
          >
            Stay Unchanged
          </button>
          <button 
            type="submit" 
            disabled={saving} 
            className="w-full md:w-auto signature-gradient px-12 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white shadow-2xl shadow-emerald-900/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {saving ? <Loader className="animate-spin" size={20} /> : <span className="material-symbols-outlined text-[20px]">save</span>}
            {saving ? "Synchronizing..." : "Seal Identity"}
          </button>
        </div>

      </form>
    </div>
  );

  const Layout = user?.role === 'mentor' ? MentorLayout : MenteeLayout;

  return (
    <Layout>
      {ProfileContent}
    </Layout>
  );
}
