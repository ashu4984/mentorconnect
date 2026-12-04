import Link from "next/link";

export default function RevenuePage() {
  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-surface-container-lowest p-12 rounded-[2rem] shadow-[0_20px_40px_rgba(43,53,48,0.04)] border border-outline-variant/10 text-center relative overflow-hidden soft-ambient-shadow">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-tertiary-container/30 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="w-24 h-24 mx-auto bg-tertiary-container/30 text-tertiary rounded-full flex items-center justify-center mb-8 shadow-sm">
            <span className="material-symbols-outlined text-5xl">payments</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-on-surface mb-4 tracking-tight">
            Revenue Dashboard
          </h1>
          
          <p className="text-lg text-on-surface-variant max-w-md mx-auto mb-10 leading-relaxed">
            We are finalizing the Stripe Integration. Your earnings and analytics dashboard will be unlocking here very soon!
          </p>
          
          <Link href="/dashboard" className="inline-flex items-center gap-2 bg-surface-container-high hover:bg-outline-variant/20 text-on-surface font-bold px-8 py-4 rounded-xl transition-all shadow-sm">
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
