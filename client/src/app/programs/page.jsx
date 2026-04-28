"use client";

import { useState } from "react";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import Link from "next/link";

export default function ProgramsPage() {
  const programs = [
    {
      id: 1,
      title: "Ivy League FastTrack",
      category: "Admissions",
      description: "Personalized roadmap for top-tier university admissions with alumni mentors.",
      duration: "12 Weeks",
      impact: "94% Admit Rate",
      icon: "school",
      color: "bg-blue-50 text-blue-600"
    },
    {
      id: 2,
      title: "Software Mastery",
      category: "Technology",
      description: "Master full-stack development with engineers from Big Tech companies.",
      duration: "8 Weeks",
      impact: "FAANG Ready",
      icon: "code",
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      id: 3,
      title: "Venture Builder",
      category: "Entrepreneurship",
      description: "From idea to MVP. Validate your business concept with serial founders.",
      duration: "10 Weeks",
      impact: "Seed Investable",
      icon: "rocket_launch",
      color: "bg-amber-50 text-amber-600"
    },
    {
      id: 4,
      title: "Design Leadership",
      category: "Crative Arts",
      description: "Build a world-class portfolio and learn design systems at scale.",
      duration: "6 Weeks",
      impact: "Portfolio Ready",
      icon: "palette",
      color: "bg-purple-50 text-purple-600"
    },
    {
      id: 5,
      title: "Fintech Frontier",
      category: "Finance",
      description: "Deep dive into blockchain, trading algorithms, and digital banking.",
      duration: "8 Weeks",
      impact: "Industry Cert",
      icon: "account_balance",
      color: "bg-rose-50 text-rose-600"
    },
    {
      id: 6,
      title: "Public Speaking Pro",
      category: "Soft Skills",
      description: "Master the art of persuasion and communication for leaders.",
      duration: "4 Weeks",
      impact: "Stage Confident",
      icon: "mic",
      color: "bg-cyan-50 text-cyan-600"
    }
  ];

  const [activeFilter, setActiveFilter] = useState("All Programs");
  const filteredPrograms = programs.filter(p => {
    if (activeFilter === "Trending") {
      return parseInt(p.impact) > 90 || p.impact.includes("FAANG");
    }
    return true;
  });

  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body selection:bg-emerald-100 selection:text-emerald-900">
      <PublicNavbar />

      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <header className="mb-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-100/50">
            <span className="material-symbols-outlined text-sm">auto_awesome</span>
            Specialized Learning Paths
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold font-headline text-stone-900 mb-6 tracking-tight">
            Programs built for <br/><span className="text-emerald-700">Exceptional Growth.</span>
          </h1>
          <p className="text-xl text-stone-500 max-w-2xl leading-relaxed">
            Move beyond generic advice. Join structured mentorship programs designed by experts to take you from where you are to where you want to be.
          </p>
        </header>

        {/* Categories Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
             <h2 className="text-3xl font-bold font-headline text-stone-900 mb-2">Explore Tracks</h2>
             <p className="text-stone-500">Find the perfect sanctuary for your skill development.</p>
          </div>
          <div className="flex gap-2">
             <button onClick={() => setActiveFilter('All Programs')} className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeFilter === 'All Programs' ? 'bg-emerald-50 text-emerald-700' : 'border border-stone-200 text-stone-600 hover:bg-stone-50'}`}>All Programs</button>
             <button onClick={() => setActiveFilter('Trending')} className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeFilter === 'Trending' ? 'bg-emerald-50 text-emerald-700' : 'border border-stone-200 text-stone-600 hover:bg-stone-50'}`}>Trending</button>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((p) => (
            <div key={p.id} className="bg-white rounded-3xl p-8 border border-stone-100 shadow-[0_20px_50px_rgba(43,53,48,0.03)] hover:shadow-[0_40px_80px_rgba(43,53,48,0.06)] hover:-translate-y-2 transition-all duration-500 group">
              <div className={`w-14 h-14 rounded-2xl ${p.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                <span className="material-symbols-outlined text-3xl font-light">{p.icon}</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                 <span className="text-xs font-bold text-stone-400 uppercase tracking-widest leading-none">{p.category}</span>
                 <span className="px-3 py-1 rounded-full bg-stone-50 text-stone-500 text-[10px] font-bold uppercase tracking-wider">{p.duration}</span>
              </div>
              <h3 className="text-2xl font-bold font-headline text-stone-900 mb-3 group-hover:text-emerald-800 transition-colors">{p.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-8">
                {p.description}
              </p>
              
              <div className="flex items-center justify-between pt-6 border-t border-stone-50">
                <div>
                   <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Impact</p>
                   <p className="text-sm font-bold text-emerald-700">{p.impact}</p>
                </div>
                <Link href={`/programs/${p.id}`} className="w-12 h-12 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-emerald-700 transition-all duration-300">
                   <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <section className="mt-32 p-12 md:p-20 rounded-[3rem] signature-gradient relative overflow-hidden text-center text-white">
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubic-maze.png')] opacity-10"></div>
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-extrabold font-headline mb-6 tracking-tight">Can't find a program that fits?</h2>
              <p className="text-xl opacity-90 mb-10 leading-relaxed font-light">Work with a mentor to build a custom learning path tailored specifically to your unique goals and schedule.</p>
              <div className="flex flex-wrap justify-center gap-6">
                 <button onClick={() => window.location.href='/search'} className="bg-white text-emerald-900 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all">Build Custom Path</button>
                 <button onClick={() => window.location.href='/auth/register'} className="bg-emerald-800/30 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-800/50 transition-all">Host a Program</button>
              </div>
           </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
