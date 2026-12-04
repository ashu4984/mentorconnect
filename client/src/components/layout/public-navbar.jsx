"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export const PublicNavbar = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();

  const dashboardLink = user?.role === "admin" ? "/admin/dashboard" : user?.role === "mentor" ? "/mentor/dashboard" : "/dashboard";

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm dark:shadow-none bg-white/70 backdrop-blur-xl border-b border-surface-container-high/50">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <Link href="/" className="text-2xl font-bold tracking-tight text-emerald-900 dark:text-emerald-500 font-headline">
          MentorConnect
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link 
            className="text-stone-600 dark:text-stone-400 hover:text-emerald-800 transition-opacity duration-300 font-semibold text-sm" 
            href="/search"
          >
            Find Mentor
          </Link>
          <Link 
            className="text-stone-600 dark:text-stone-400 hover:text-emerald-800 transition-opacity duration-300 font-semibold text-sm" 
            href="/programs"
          >
            Programs
          </Link>
          <Link 
            className="text-stone-600 dark:text-stone-400 hover:text-emerald-800 transition-opacity duration-300 font-semibold text-sm" 
            href="/resources"
          >
            Resources
          </Link>
          <Link 
            className="text-stone-600 dark:text-stone-400 hover:text-emerald-800 transition-opacity duration-300 font-semibold text-sm" 
            href="/about"
          >
            About
          </Link>
        </div>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <button 
              onClick={() => router.push(dashboardLink)} 
              className="signature-gradient text-on-primary px-6 py-2.5 rounded-full font-semibold scale-102-hover transition-transform hover:opacity-90 shadow-md text-white"
            >
              Dashboard
            </button>
          ) : (
            <button 
              onClick={() => router.push("/auth/login")} 
              className="signature-gradient text-on-primary px-6 py-2.5 rounded-full font-semibold scale-102-hover transition-transform hover:opacity-90 shadow-md text-white"
            >
              Join Sanctuary
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
