"use client";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

export default function ContactPage() {
  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body selection:bg-emerald-100 selection:text-emerald-900">
      <PublicNavbar />
      <main className="pt-32 pb-20 px-8 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-stone-900 tracking-tight mb-8">Contact Us</h1>
        <p className="text-stone-600 mb-8 max-w-lg mx-auto">For immediate support or business inquiries, our team is ready to assist you.</p>
        <div className="bg-white p-12 rounded-[2rem] border border-stone-100 shadow-xl max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Direct Communication</h2>
            <p className="text-emerald-700 font-bold mb-2">support@mentorconnect.dev</p>
            <p className="text-stone-500 text-sm">Response Time: Under 24h</p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
