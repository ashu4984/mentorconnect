"use client";

import { useState } from "react";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import Image from "next/image";
import toast from "react-hot-toast";

export default function AboutPage() {
  const [showSupport, setShowSupport] = useState(false);
  const [supportForm, setSupportForm] = useState({ name: "", email: "", message: "" });
  const [isDeploying, setIsDeploying] = useState(false);

  const handleSupportSubmit = async (e) => {
    e.preventDefault();
    setIsDeploying(true);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(supportForm)
      });
      if (res.ok) {
        toast.success("Message sent! Administrators will contact you shortly.");
        setShowSupport(false);
        setSupportForm({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred.");
    } finally {
      setIsDeploying(false);
    }
  };
  const values = [
    {
      title: "Radical Ambition",
      description: "We don't just aim for improvement; we aim for world-class transformation in every individual.",
      icon: "rocket",
      color: "text-rose-500 bg-rose-50"
    },
    {
      title: "The Sanctuary Effect",
      description: "Growth requires safety. We provide a digital sanctuary where curiosity is celebrated and failure is a learning step.",
      icon: "auto_awesome",
      color: "text-emerald-500 bg-emerald-50"
    },
    {
      title: "Shared Wisdom",
      description: "Wisdom shouldn't be gated. We create bridges between generations of talent to ensure knowledge flows freely.",
      icon: "diversity_3",
      color: "text-blue-500 bg-blue-50"
    }
  ];

  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body selection:bg-emerald-100 selection:text-emerald-900">
      <PublicNavbar />

      <main className="pt-32 pb-20">
        {/* Header Section */}
        <section className="px-8 max-w-7xl mx-auto mb-32 text-center md:text-left grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest border border-emerald-100/50">
                    <span className="material-symbols-outlined text-sm">sentiment_satisfied</span>
                    Our Reason for Being
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold font-headline text-stone-900 tracking-tight leading-tight">
                    Connecting the <br/><span className="text-emerald-700 underline decoration-emerald-200">World's Potential.</span>
                </h1>
                <p className="text-xl text-stone-500 leading-relaxed max-w-xl">
                    MentorConnect was born from a simple realization: the gap between ambition and achievement is often just a conversation away. 
                </p>
                <div className="flex gap-12 pt-4">
                    <div>
                        <p className="text-4xl font-extrabold text-stone-900">15k+</p>
                        <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mt-1">Global Mentors</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold text-stone-900">48h</p>
                        <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mt-1">Avg. Connection</p>
                    </div>
                </div>
            </div>
            <div className="relative group">
                <div className="absolute -inset-4 bg-emerald-100/50 rounded-[3rem] blur-2xl group-hover:bg-emerald-200/50 transition-all duration-700"></div>
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white rotate-2 group-hover:rotate-0 transition-transform duration-700 w-full h-[500px]">
                    <Image 
                      fill
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80" 
                      alt="Team collaboration" 
                      className="object-cover scale-110 group-hover:scale-100 transition-transform duration-700" 
                    />
                </div>
            </div>
        </section>

        {/* Vision Statement */}
        <section className="bg-stone-900 py-32 text-center text-white overflow-hidden relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px]"></div>
            <div className="relative z-10 max-w-4xl mx-auto px-8">
                <h2 className="text-lg font-bold text-emerald-400 uppercase tracking-[0.3em] mb-12">The Mission</h2>
                <blockquote className="text-3xl md:text-5xl font-extrabold font-headline leading-tight italic opacity-95">
                    "To democratize access to high-level guidance, ensuring that every student, regardless of background, has a seat at the table of innovation."
                </blockquote>
                <div className="flex justify-center mt-12 gap-2 text-emerald-400">
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                    <span className="material-symbols-outlined">star</span>
                </div>
            </div>
        </section>

        {/* Values grid */}
        <section className="px-8 max-w-7xl mx-auto py-32">
            <div className="text-center mb-20">
                <h2 className="text-4xl font-extrabold font-headline text-stone-900 mb-4">Values that drive us.</h2>
                <p className="text-stone-500">The pillars of our digital sanctuary.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {values.map((v, i) => (
                    <div key={i} className="p-10 rounded-[2.5rem] bg-white border border-stone-100 shadow-[0_20px_40px_rgba(43,53,48,0.03)] hover:shadow-[0_40px_80px_rgba(43,53,48,0.06)] transition-all duration-500 text-center flex flex-col items-center">
                        <div className={`w-16 h-16 rounded-2xl ${v.color} flex items-center justify-center mb-8 shadow-sm`}>
                            <span className="material-symbols-outlined text-3xl">{v.icon}</span>
                        </div>
                        <h3 className="text-2xl font-bold font-headline text-stone-900 mb-4">{v.title}</h3>
                        <p className="text-stone-500 leading-relaxed text-sm">{v.description}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* Team Section Placeholder */}
        <section className="px-8 max-w-7xl mx-auto py-32 bg-emerald-50/30 rounded-[4rem]">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                <div className="max-w-md">
                    <h2 className="text-4xl font-extrabold font-headline text-stone-900 mb-6 tracking-tight">Our story is just beginning.</h2>
                    <p className="text-stone-500 leading-relaxed mb-8 text-lg">
                        We're a team of educators, engineers, and designers passionate about the future of learning. Founded in 2024, MentorConnect has rapidly grown into a global community.
                    </p>
                    <button onClick={() => window.location.href='/team'} className="bg-stone-900 text-white px-8 py-4 rounded-full font-bold hover:bg-emerald-800 transition-all shadow-lg">Meet the Team</button>
                </div>
                <div className="grid grid-cols-2 gap-6 w-full md:w-auto">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-full aspect-square bg-stone-200 rounded-3xl overflow-hidden relative group">
                            <div className="absolute inset-0 bg-emerald-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                                <p className="text-white font-bold text-xs">Join Us</p>
                            </div>
                            <Image fill src={`https://i.pravatar.cc/300?u=mentor${i}`} className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Team member" />
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="px-8 max-w-5xl mx-auto py-32 text-center">
            <h2 className="text-4xl font-extrabold font-headline text-stone-900 mb-8 tracking-tight">Ready to start your chapter?</h2>
            <div className="flex flex-wrap justify-center gap-6">
                <button onClick={() => window.location.href='/auth/register'} className="signature-gradient text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all">Join the Community</button>
                <button onClick={() => setShowSupport(true)} className="bg-white border-2 border-stone-100 text-stone-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-stone-50 transition-all">Support Center</button>
            </div>
        </section>

        {showSupport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
            <div className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-300">
              <button 
                onClick={() => setShowSupport(false)} 
                className="absolute top-6 right-6 text-stone-400 hover:text-stone-900 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <h3 className="text-2xl font-bold font-headline text-stone-900 mb-2">Support Center</h3>
              <p className="text-stone-500 text-sm mb-6">Send a direct message to system administrators.</p>
              
              <form onSubmit={handleSupportSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Your Name</label>
                  <input required value={supportForm.name} onChange={(e) => setSupportForm({...supportForm, name: e.target.value})} type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Registered Email</label>
                  <input required value={supportForm.email} onChange={(e) => setSupportForm({...supportForm, email: e.target.value})} type="email" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Issue / Message</label>
                  <textarea required value={supportForm.message} onChange={(e) => setSupportForm({...supportForm, message: e.target.value})} rows="4" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 resize-none" placeholder="Describe your issue..."></textarea>
                </div>
                <button disabled={isDeploying} type="submit" className="w-full bg-emerald-600 text-white font-bold rounded-xl py-4 shadow-lg hover:bg-emerald-700 transition-all disabled:opacity-50">
                  {isDeploying ? "Sending Details..." : "Secure Submit"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
