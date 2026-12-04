"use client";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import Image from "next/image";

export default function TeamPage() {
  const team = [
    { name: "Sarah Jenkins", role: "CEO & Founder", image: "https://i.pravatar.cc/300?img=1" },
    { name: "Michael Chang", role: "CTO", image: "https://i.pravatar.cc/300?img=11" },
    { name: "Elena Rodriguez", role: "Head of Mentorship", image: "https://i.pravatar.cc/300?img=5" },
    { name: "David Kim", role: "Product Lead", image: "https://i.pravatar.cc/300?img=8" },
  ];

  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body">
      <PublicNavbar />
      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-stone-900 tracking-tight mb-4">Meet the Team</h1>
        <p className="text-stone-600 mb-16 max-w-2xl mx-auto text-lg">We are passionate educators, engineers, and designers dedicated to equalizing access to opportunity.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-xl transition-all">
               <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 relative shadow-md">
                 <Image fill src={member.image} alt={member.name} className="object-cover" />
               </div>
               <h3 className="text-xl font-bold text-stone-900">{member.name}</h3>
               <p className="text-emerald-600 font-medium text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
