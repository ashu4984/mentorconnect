"use client";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import { useState } from "react";
import toast from "react-hot-toast";

export default function SubmitResourcePage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Resource submitted for review! Thank you.");
      e.target.reset();
    }, 1500);
  };

  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body">
      <PublicNavbar />
      <main className="pt-32 pb-20 px-8 max-w-3xl mx-auto">
        <div className="text-center mb-12">
           <h1 className="text-4xl font-extrabold font-headline text-stone-900 tracking-tight mb-4">Submit a Resource</h1>
           <p className="text-stone-600">Share your guides, templates, or insights with the global community.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-stone-100 space-y-6">
           <div>
             <label className="block text-sm font-bold text-stone-700 mb-2">Resource Title</label>
             <input required className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="e.g. System Design Interview Guide" />
           </div>
           <div>
             <label className="block text-sm font-bold text-stone-700 mb-2">Resource URL or File Link</label>
             <input required type="url" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="https://..." />
           </div>
           <div>
             <label className="block text-sm font-bold text-stone-700 mb-2">Category</label>
             <select required className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 appearance-none">
               <option value="">Select Category</option>
               <option value="technology">Technology & Engineering</option>
               <option value="admissions">College Admissions</option>
               <option value="business">Business & Product</option>
               <option value="design">Design</option>
             </select>
           </div>
           <button disabled={loading} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-md disabled:opacity-50">
             {loading ? 'Submitting...' : 'Contribute Content'}
           </button>
        </form>
      </main>
      <PublicFooter />
    </div>
  );
}
