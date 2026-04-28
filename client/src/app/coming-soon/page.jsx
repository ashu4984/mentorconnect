import Link from "next/link";

export default function ComingSoonPage() {
  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-surface-container-lowest p-12 rounded-[2rem] shadow-[0_20px_40px_rgba(43,53,48,0.04)] border border-outline-variant/10 text-center relative overflow-hidden soft-ambient-shadow">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-container/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="w-24 h-24 mx-auto bg-primary-container/30 text-primary rounded-full flex items-center justify-center mb-8 shadow-sm">
            <span className="material-symbols-outlined text-5xl">construction</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-on-surface mb-4 tracking-tight">
            Under Construction
          </h1>
          
          <p className="text-lg text-on-surface-variant max-w-md mx-auto mb-10 leading-relaxed">
            This module is currently being built in the sanctuary. We&apos;re polishing the final details to give you the best experience possible.
          </p>
          
          <Link href="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold px-8 py-4 rounded-xl shadow-xl hover:scale-105 transition-all">
            <span className="material-symbols-outlined">arrow_back</span>
            Return to Sanctuary Core
          </Link>
        </div>
      </div>
    </div>
  );
}
