"use client";

import { useState } from "react";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

export default function ResourcesPage() {
  const resources = [
    {
      title: "Ivy League Admission Secrets",
      type: "E-Book",
      author: "Dr. Sarah Chen",
      reads: "12k",
      icon: "menu_book",
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "The Ultimate Resume Template",
      type: "Template",
      author: "John Doe",
      reads: "45k",
      icon: "description",
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Breaking into Fintech 2026",
      type: "Video Course",
      author: "Alex Rivera",
      reads: "8k",
      icon: "play_circle",
      color: "bg-rose-50 text-rose-600"
    },
    {
      title: "Sat Prep Mastery Guide",
      type: "Guide",
      author: "Harvard Alumni Collective",
      reads: "32k",
      icon: "auto_stories",
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Mastering the Technical Interview",
      type: "Articles",
      author: "Silicon Valley Mentors",
      reads: "15k",
      icon: "laptop_mac",
      color: "bg-purple-50 text-purple-600"
    },
    {
      title: "Networking 101 for Students",
      type: "Podcast",
      author: "The Career Corner",
      reads: "6k",
      icon: "headset",
      color: "bg-cyan-50 text-cyan-600"
    }
  ];

  const [activeFilter, setActiveFilter] = useState("Featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [displayedCount, setDisplayedCount] = useState(6);

  const filteredResources = resources.filter((r) => {
    if (activeFilter === "Latest") {
      return r.reads.includes("k"); // Mock latest logic
    }
    return true; // Featured/All
  }).filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.type.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body selection:bg-emerald-100 selection:text-emerald-900">
      <PublicNavbar />

      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <header className="mb-24 relative p-12 md:p-20 bg-stone-900 rounded-[3rem] text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest border border-emerald-500/30">
                    <span className="material-symbols-outlined text-sm">local_library</span>
                    Curated Knowledge Vault
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-white tracking-tight leading-tight">
                    Tools to fuel your <br/><span className="text-emerald-400">Next Breakthrough.</span>
                </h1>
                <div className="relative max-w-2xl mx-auto mt-12 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/10 flex items-center shadow-2xl">
                    <span className="material-symbols-outlined text-white/50 px-4">search</span>
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search for guides, templates, or articles..." 
                      className="bg-transparent border-none focus:ring-0 text-white placeholder:text-white/40 w-full text-lg py-3 outline-none"
                    />
                    <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95">Search</button>
                </div>
                <p className="text-white/60 text-sm italic">Popular: Ivy League Essays, Resume Builder, SAT Strategies</p>
            </div>
        </header>

        {/* Resources Grid */}
        <section className="mb-32">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold font-headline text-stone-900 mb-2">Editor's Picks</h2>
                    <p className="text-stone-500">Hand-selected resources from our top mentors.</p>
                </div>
                <div className="hidden md:flex gap-4">
                    <button onClick={() => setActiveFilter('Featured')} className={`px-6 py-2 rounded-full font-bold text-sm transition-all hover:shadow-lg ${activeFilter === 'Featured' ? 'bg-stone-900 text-white' : 'border border-stone-200 text-stone-600 hover:bg-stone-50'}`}>Featured</button>
                    <button onClick={() => setActiveFilter('Latest')} className={`px-6 py-2 rounded-full font-bold text-sm transition-all hover:shadow-lg ${activeFilter === 'Latest' ? 'bg-stone-900 text-white' : 'border border-stone-200 text-stone-600 hover:bg-stone-50'}`}>Latest</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.slice(0, displayedCount).map((r, i) => (
                    <div key={i} className="group cursor-pointer bg-white rounded-[2.5rem] p-8 border border-stone-100 shadow-[0_20px_40px_rgba(43,53,48,0.03)] hover:shadow-[0_40px_80px_rgba(43,53,48,0.06)] hover:-translate-y-2 transition-all duration-500 overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <span className="material-symbols-outlined text-[100px]">{r.icon}</span>
                        </div>
                        
                        <div className="relative z-10">
                            <div className={`w-14 h-14 rounded-2xl ${r.color} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                                <span className="material-symbols-outlined text-3xl">{r.icon}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="px-3 py-1 rounded-full bg-stone-50 text-stone-400 text-[10px] font-bold uppercase tracking-wider">{r.type}</span>
                                <span className="text-stone-300">•</span>
                                <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wider">{r.reads} Enthusiasts</span>
                            </div>
                            <h3 className="text-2xl font-bold font-headline text-stone-900 mb-2 group-hover:text-emerald-800 transition-colors">{r.title}</h3>
                            <p className="text-stone-500 text-sm mb-8 italic">By {r.author}</p>
                            
                            <button onClick={() => window.location.href='/coming-soon'} className="flex items-center gap-2 text-stone-900 font-bold group-hover:text-emerald-700 transition-colors">
                                Access Resource
                                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-16 text-center">
                {displayedCount < filteredResources.length && (
                    <button onClick={() => setDisplayedCount(prev => prev + 6)} className="bg-white border-2 border-stone-900 text-stone-900 px-10 py-4 rounded-full font-bold hover:bg-stone-900 hover:text-white transition-all duration-300 shadow-sm">Load More Resources</button>
                )}
            </div>
        </section>

        {/* Categories Section */}
        <section className="bg-emerald-50/50 rounded-[4rem] p-12 md:p-20">
            <h2 className="text-3xl font-bold font-headline text-stone-900 text-center mb-16">Browse by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                    {name: "Admissions", count: "124", icon: "school"},
                    {name: "Core Tech", count: "342", icon: "code"},
                    {name: "Visual Design", count: "89", icon: "palette"},
                    {name: "Public Speaking", count: "56", icon: "mic"},
                    {name: "Startup 101", count: "128", icon: "rocket_launch"},
                    {name: "Career Strategy", count: "215", icon: "work"},
                    {name: "Test Prep", count: "78", icon: "edit_document"},
                    {name: "Financial Literacy", count: "42", icon: "savings"}
                ].map((cat, i) => (
                    <div key={i} className="bg-white p-8 rounded-3xl text-center hover:shadow-xl transition-all hover:scale-105 cursor-pointer group">
                        <span className="material-symbols-outlined text-stone-300 group-hover:text-emerald-500 text-4xl mb-4 transition-colors">{cat.icon}</span>
                        <h4 className="font-bold text-stone-800 mb-1">{cat.name}</h4>
                        <p className="text-sm text-stone-400 font-medium">{cat.count} Items</p>
                    </div>
                ))}
            </div>
        </section>

        {/* Newsletter / Contribution CTA */}
        <section className="mt-32 border-2 border-dashed border-stone-200 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
            <div className="flex-1">
                <h2 className="text-4xl font-extrabold font-headline text-stone-900 mb-4 tracking-tight">Contribute your wisdom.</h2>
                <p className="text-stone-500 text-lg leading-relaxed max-w-md">
                    Have a template or guide that helped you succeed? Share it with the community and help fellow high-achievers.
                </p>
            </div>
            <div className="flex flex-wrap gap-6">
                <button onClick={() => window.location.href='/resources/submit'} className="bg-stone-900 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-emerald-800 transition-all">Submit Resource</button>
                <div className="w-full md:w-auto h-2 md:h-12 border-l border-stone-200 hidden md:block"></div>
                <button onClick={() => window.location.href='/contact'} className="flex items-center gap-3 text-stone-900 font-bold hover:text-emerald-700 transition-colors">
                    Join Newsletter
                    <span className="material-symbols-outlined">mail</span>
                </button>
            </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
