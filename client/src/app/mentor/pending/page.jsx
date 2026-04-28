"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function MentorPendingPage() {
  const router = useRouter();

  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen flex flex-col">
      <style dangerouslySetInnerHTML={{__html: `
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bg-signature-gradient {
            background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%);
        }
        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: #f6faf6;
        }
        h1, h2, h3, h4 {
            font-family: 'Manrope', sans-serif;
        }
      `}} />

      <main className="flex-1 flex flex-col items-center justify-center relative overflow-hidden px-6">
        {/* Subtle Ambient Background Accents */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl"></div>
        
        {/* Central Content Canvas */}
        <div className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-12 z-10 py-12">
          
          {/* Asymmetric Illustration Side */}
          <div className="relative w-full md:w-1/2 aspect-square group">
            <div className="absolute inset-0 bg-surface-container-low rounded-[3rem] rotate-3 transition-transform duration-500 group-hover:rotate-1"></div>
            <div className="absolute inset-0 overflow-hidden rounded-[3rem] -rotate-3 shadow-[0_20px_40px_rgba(43,53,48,0.06)] bg-white">
              <Image fill alt="Waiting" className="object-cover" src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80" />
              
              {/* Glassmorphism Overlay Element */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/70 backdrop-blur-md border-none flex items-center gap-4">
                <div className="w-12 h-12 bg-signature-gradient rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-white">hourglass_empty</span>
                </div>
                <div>
                  <p className="text-on-surface font-semibold text-sm">Reviewing Credentials</p>
                  <p className="text-on-surface-variant text-xs">Usually takes 24-48 hours</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content Side */}
          <div className="w-full md:w-1/2 flex flex-col gap-8">
            <header className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold tracking-wider uppercase">
                <span className="material-symbols-outlined text-sm">verified_user</span>
                Application Status
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
                Your application is <span className="text-primary">being reviewed</span>.
              </h1>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Thank you for your interest in joining <span className="font-bold text-on-surface">MentorConnect</span>. Our team is carefully reviewing your profile to maintain our sanctuary&apos;s quality.
              </p>
            </header>
            
            {/* Bento-style Info Grid */}
            <div className="grid grid-cols-1 gap-4">
              <div className="p-6 bg-surface-container-low rounded-xl flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary">mail</span>
                <div>
                  <h4 className="font-bold text-on-surface text-sm">Check your inbox</h4>
                  <p className="text-on-surface-variant text-sm">We&apos;ll send a notification to your registered email once the process is complete.</p>
                </div>
              </div>
              <div className="p-6 bg-surface-container-low rounded-xl flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">list_alt</span>
                <div>
                  <h4 className="font-bold text-on-surface text-sm">Profile visibility</h4>
                  <p className="text-on-surface-variant text-sm">While pending, your profile is hidden from the public mentor directory.</p>
                </div>
              </div>
            </div>
            
            {/* Action Cluster */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button onClick={() => window.location.reload()} className="px-8 py-4 bg-signature-gradient text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center gap-2">
                <span className="material-symbols-outlined">refresh</span>
                Refresh Status
              </button>
              <button onClick={() => router.push("/")} className="px-8 py-4 bg-surface-container-lowest text-primary font-bold rounded-xl shadow-sm hover:bg-surface-container-high transition-all duration-300 flex items-center gap-2 group">
                <span className="material-symbols-outlined">home</span>
                Return Home
              </button>
            </div>

            {/* Navigate to Pages */}
            <div className="pt-2">
              <p className="text-sm font-semibold text-on-surface-variant mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">explore</span>
                Explore while you wait
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => router.push("/mentor/dashboard")}
                  className="px-4 py-3 bg-surface-container-low text-on-surface font-semibold rounded-xl hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center gap-2 text-sm border border-outline-variant/10 hover:border-transparent hover:shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">dashboard</span>
                  Dashboard
                </button>
                <button
                  onClick={() => router.push("/mentor/sessions")}
                  className="px-4 py-3 bg-surface-container-low text-on-surface font-semibold rounded-xl hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center gap-2 text-sm border border-outline-variant/10 hover:border-transparent hover:shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">event_upcoming</span>
                  Sessions
                </button>
                <button
                  onClick={() => router.push("/mentor/profile")}
                  className="px-4 py-3 bg-surface-container-low text-on-surface font-semibold rounded-xl hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center gap-2 text-sm border border-outline-variant/10 hover:border-transparent hover:shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">person</span>
                  Profile
                </button>
                <button
                  onClick={() => router.push("/mentor/settings")}
                  className="px-4 py-3 bg-surface-container-low text-on-surface font-semibold rounded-xl hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center gap-2 text-sm border border-outline-variant/10 hover:border-transparent hover:shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">settings</span>
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="w-full py-8 bg-stone-100/50">
        <div className="flex flex-col items-center justify-center gap-4 px-4 text-center">
          <div className="flex gap-8">
            <Link href="/terms" className="text-xs uppercase text-stone-500 hover:text-emerald-700 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs uppercase text-stone-500 hover:text-emerald-700 transition-colors">Terms of Service</Link>
            <Link href="/contact" className="text-xs uppercase text-stone-500 hover:text-emerald-700 transition-colors">Contact Us</Link>
          </div>
          <p className="text-xs uppercase text-stone-500">© 2026 MentorConnect. A Digital Sanctuary for Growth.</p>
        </div>
      </footer>
    </div>
  );
}
