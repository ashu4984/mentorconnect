"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="bg-surface font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen overflow-hidden flex flex-col">
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-emerald-950/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-extrabold text-emerald-900 dark:text-emerald-50 font-headline tracking-tight cursor-pointer" onClick={() => router.push("/")}>
            MentorConnect
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-emerald-900/60 dark:text-emerald-100/60 hover:text-emerald-700 transition-colors duration-300 font-bold tracking-tight">How it Works</Link>
            <Link href="/search" className="text-emerald-900/60 dark:text-emerald-100/60 hover:text-emerald-700 transition-colors duration-300 font-bold tracking-tight">Find Mentors</Link>
          </div>
        </div>
      </header>

      <main className="relative flex-grow flex items-center justify-center px-6">
        {/* Asymmetric Background Elements */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary-container/20 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-container/20 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-24">
          
          <div className="order-1 md:order-2 flex flex-col items-start gap-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold tracking-widest font-label uppercase">
                ERROR CODE 404
              </span>
              <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight">
                A quiet moment in <span className="text-primary italic">the wrong place.</span>
              </h1>
              <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-md leading-relaxed">
                Even the most purposeful journeys have unexpected turns. Let&apos;s guide you back to your sanctuary of growth.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/" className="signature-gradient px-10 py-5 rounded-xl text-on-primary font-bold text-center text-lg shadow-xl scale-[1.02] hover:shadow-2xl transition-all duration-300 transform">
                Go Home
              </Link>
              <Link href="/sessions" className="px-10 py-5 rounded-xl border border-outline-variant/20 text-primary font-bold text-center text-lg hover:bg-surface-container-low transition-colors duration-300">
                View Sessions
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <Link href="/search" className="text-sm font-medium text-outline flex items-center gap-2 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-lg">search</span>
                Search Mentors
              </Link>
            </div>
          </div>

          <div className="relative order-2 md:order-1 flex justify-center items-center">
            <div className="absolute -top-10 -right-4 w-20 h-20 bg-tertiary-container rounded-3xl rotate-12 transition-transform duration-700 hover:rotate-45"></div>
            <div className="absolute bottom-10 -left-10 w-32 h-32 bg-secondary-container rounded-full opacity-40"></div>
            
            <div className="relative z-10 p-4 bg-surface-container-lowest rounded-[2.5rem] shadow-[0_20px_40px_rgba(43,53,48,0.06)]">
              <Image width={600} height={400} alt="Lost in thought" className="w-full h-[400px] object-cover rounded-[2rem]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADSRMs4JCGmetJmKkVm5bSPTjomuFdfVvpt4cic5uJywoTLWO4lV-MJrZ7PCtH15IGw0xHMwY_93izu620HeHgvRgppHl3AikbYLQMmihtXd_AMTRzBpI0Fbh23W7siTqK4qABXJYOWvpzFIzN4rI8NO_xj4bP-RKM7L0nL8lIP8S60fwTkHHN0P_E9vBNIGvkZbfkfEwoaGr-_rz4fArxxpwNOJGCSGB4oLXayr86GsWCqTQjLf9TFNw5G5juy39KeUATPcU7_ZVI"/>
              
              <div className="absolute -bottom-6 -right-6 bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-white/20">
                <span className="material-symbols-outlined text-4xl text-primary">explore</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="w-full bg-white dark:bg-emerald-950 border-t border-emerald-100/20 z-10 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 py-8 gap-6 max-w-7xl mx-auto">
          <div className="font-plus-jakarta text-xs text-emerald-900/40 opacity-80">
            © 2026 MentorConnect. A Digital Sanctuary for Growth.
          </div>
          <div className="flex gap-8">
            <Link href="/" className="font-plus-jakarta text-xs text-emerald-900/40 hover:text-emerald-600 transition-colors">Privacy Policy</Link>
            <Link href="/" className="font-plus-jakarta text-xs text-emerald-900/40 hover:text-emerald-600 transition-colors">Terms of Service</Link>
            <Link href="/" className="font-plus-jakarta text-xs text-emerald-900/40 hover:text-emerald-600 transition-colors">Contact Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
