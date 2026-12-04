"use client";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

export default function TermsPage() {
  return (
    <div className="bg-[#fcfdfc] min-h-screen font-body selection:bg-emerald-100 selection:text-emerald-900">
      <PublicNavbar />
      <main className="pt-32 pb-20 px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-stone-900 tracking-tight mb-8">Terms of Service</h1>
        <div className="space-y-6 text-stone-600 leading-relaxed">
          <p>Effective Date: January 1, 2026</p>
          <section>
             <h2 className="text-2xl font-bold text-stone-900 mb-4">1. Acceptance of Terms</h2>
             <p>By accessing and using MentorConnect, you agree to be bound by these Terms. If you disagree, you should not access our digital sanctuary.</p>
          </section>
          <section>
             <h2 className="text-2xl font-bold text-stone-900 mb-4">2. User Conduct</h2>
             <p>Our platform enforces a code of conduct based on mutual respect, intellectual curiosity, and safety. Harassment of mentors or mentees will lead to immediate banishment.</p>
          </section>
          <section>
             <h2 className="text-2xl font-bold text-stone-900 mb-4">3. Bookings and Payments</h2>
             <p>All payments for sessions are processed securely. Cancellations within 24 hours of a session may not be fully refunded, subject to the mentor's policy.</p>
          </section>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
