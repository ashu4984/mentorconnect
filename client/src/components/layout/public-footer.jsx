"use client";

import Link from "next/link";

export const PublicFooter = () => {
  return (
    <footer className="bg-stone-50 dark:bg-stone-950 w-full py-12 px-8 border-t border-stone-200/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="text-xl font-bold text-emerald-900 dark:text-emerald-500 mb-2 font-headline">MentorConnect</div>
          <p className="text-stone-500 dark:text-stone-400 text-sm tracking-wide">© 2026 MentorConnect. A Digital Sanctuary for Growth.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <Link className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 transition-colors text-sm font-semibold tracking-tight" href="/privacy">Privacy Policy</Link>
          <Link className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 transition-colors text-sm font-semibold tracking-tight" href="/terms">Terms of Service</Link>
          <Link className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 transition-colors text-sm font-semibold tracking-tight" href="/contact">Contact Us</Link>
          <Link className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 transition-colors text-sm font-semibold tracking-tight" href="/guidelines">Community Guidelines</Link>
        </div>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors border border-stone-200">
            <span className="material-symbols-outlined text-stone-500">share</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors border border-stone-200">
            <span className="material-symbols-outlined text-stone-500">public</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
