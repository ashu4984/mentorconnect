"use client";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

export default function HelpPage() {
  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body selection:bg-emerald-100 selection:text-emerald-900">
      <PublicNavbar />
      <main className="pt-32 pb-20 px-8 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-stone-900 tracking-tight mb-8">Help Center</h1>
        <p className="text-stone-600 mb-8 max-w-lg mx-auto">Having trouble with your sanctuary experience? Browse our FAQs or reach out directly.</p>
        
        <div className="text-left space-y-4 max-w-2xl mx-auto mt-12 w-full">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
               <h3 className="font-bold text-lg text-stone-900 mb-2">How do I book a mentor?</h3>
               <p className="text-stone-600">Navigate to the Search page, find a verified mentor matching your goals, and click 'Book Session'. Follow the checkout process to secure your time.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
               <h3 className="font-bold text-lg text-stone-900 mb-2">Are payments secure?</h3>
               <p className="text-stone-600">Yes, all payments are encrypted and processed through our verified gateway partners. We do not store your raw credit card strings.</p>
            </div>
            <button onClick={() => window.location.href='/contact'} className="mt-8 bg-emerald-600 text-white font-bold px-8 py-3 rounded-full hover:bg-emerald-700 mx-auto block">Contact Support</button>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
