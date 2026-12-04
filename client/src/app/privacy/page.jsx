"use client";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

export default function PrivacyPage() {
  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body selection:bg-emerald-100 selection:text-emerald-900">
      <PublicNavbar />
      <main className="pt-32 pb-20 px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-stone-900 tracking-tight mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-stone-600 leading-relaxed">
          <p>Effective Date: January 1, 2026</p>
          <section>
             <h2 className="text-2xl font-bold text-stone-900 mb-4">Information Collection</h2>
             <p>We collect essential information to facilitate mentorship, including your profile data, email, and session analytics. Payment data is securely handled by Stripe integrations.</p>
          </section>
          <section>
             <h2 className="text-2xl font-bold text-stone-900 mb-4">Data Security</h2>
             <p>Your data is encrypted safely. We never sell personal identifiers or session recordings to third parties.</p>
          </section>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
