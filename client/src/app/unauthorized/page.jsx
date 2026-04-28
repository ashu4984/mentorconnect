"use client";

import Link from "next/link";
import Image from "next/image";

export default function UnauthorizedPage() {
  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col overflow-x-hidden bg-soft-pattern">
      <style dangerouslySetInnerHTML={{__html: `
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .signature-gradient {
          background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%);
        }
        .bg-soft-pattern {
          background-color: #f6faf6;
          background-image: radial-gradient(#eff5f0 2px, transparent 2px);
          background-size: 40px 40px;
        }
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        h1, h2, h3, .font-headline { font-family: 'Manrope', sans-serif; }
      `}} />
      
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md shadow-[0_20px_40px_rgba(43,53,48,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link href="/" className="text-2xl font-bold text-emerald-900 dark:text-emerald-50 font-headline tracking-tight">
              MentorConnect
          </Link>
          <div className="hidden md:flex items-center gap-8 font-headline font-semibold tracking-tight">
            <Link className="text-stone-600 dark:text-stone-400 hover:text-emerald-800 hover:bg-emerald-50/50 transition-all duration-300 px-3 py-1 rounded-lg" href="/search">Find Mentors</Link>
            <Link className="text-stone-600 dark:text-stone-400 hover:text-emerald-800 hover:bg-emerald-50/50 transition-all duration-300 px-3 py-1 rounded-lg" href="/">How it Works</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="hidden md:block text-stone-600 dark:text-stone-400 hover:text-emerald-800 font-headline font-semibold">Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center px-6 pt-24 pb-12">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Visual Section (Asymmetric) */}
          <div className="relative order-2 md:order-1">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(43,53,48,0.06)] transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-xl">
                <Image fill alt="Unauthorized Access" className="object-cover" src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&q=80" />
              </div>
              <div className="space-y-2 text-center">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-tertiary-container text-on-tertiary-container rounded-full text-xs font-bold uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">lock</span> Restricted
                </span>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="space-y-8 order-1 md:order-2">
            <header className="space-y-4">
              <h1 className="font-headline text-5xl md:text-6xl font-extrabold text-on-surface leading-tight tracking-tighter">
                  This Sanctuary is <br/><span className="text-secondary">Private.</span>
              </h1>
              <p className="text-lg text-on-surface-variant font-body leading-relaxed max-w-md">
                  It looks like you&apos;ve reached a tranquil corner of MentorConnect that requires higher clearance. Even mentors need their quiet spaces!
              </p>
            </header>
            
            <div className="bg-surface-container-low p-6 rounded-2xl space-y-4 border-l-4 border-secondary">
              <div className="flex items-start gap-4">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <span className="material-symbols-outlined text-secondary">info</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-on-surface">Why am I seeing this?</h3>
                  <p className="text-sm text-on-surface-variant mt-1">You may need to upgrade your plan or sign in with an administrator account to view this specific session archive.</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link className="signature-gradient text-on-primary px-8 py-4 rounded-xl font-headline font-bold text-center shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2" href="/dashboard">
                  <span className="material-symbols-outlined text-lg">dashboard</span>
                  Return to Dashboard
              </Link>
              <Link className="bg-surface-container-highest/50 text-primary px-8 py-4 rounded-xl font-headline font-bold text-center hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2" href="/contact">
                  Contact Support
              </Link>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 mt-auto bg-stone-50 dark:bg-stone-950 no-border bg-stone-100/50 dark:bg-stone-900/20">
        <div className="flex flex-col items-center justify-center gap-6 px-4 text-center">
          <div className="flex flex-wrap justify-center gap-8 font-label text-xs tracking-wide uppercase">
            <Link className="text-stone-500 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors" href="/terms">Privacy Policy</Link>
            <Link className="text-stone-500 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors" href="/terms">Terms of Service</Link>
            <Link className="text-stone-500 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors" href="/contact">Contact Us</Link>
          </div>
          <p className="font-label text-xs tracking-wide uppercase text-stone-500 dark:text-stone-400">
              © 2026 MentorConnect. A Digital Sanctuary for Growth.
          </p>
        </div>
      </footer>
    </div>
  );
}
