"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <PublicNavbar />

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-8 relative overflow-hidden bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-semibold mb-6">
              A Digital Sanctuary for Growth
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tight mb-8">
              Your Growth <br/>Journey <span className="text-primary italic">Starts Here</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-lg mb-10 leading-relaxed">
              Connect with industry leaders in a high-trust, low-friction environment. Experience mentorship that feels like a breath of fresh air.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => router.push("/search")} className="signature-gradient text-on-primary px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all">
                Find a Mentor
              </button>
              <button onClick={() => router.push("/programs")} className="bg-surface-container-highest/20 border border-outline-variant/20 text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-surface-container-low transition-colors">
                Explore Programs
              </button>
            </div>
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                <Image width={40} height={40} className="rounded-full border-2 border-surface object-cover" alt="close-up portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGj7tKlSnyi2MLL2oYPmCkZulart7riIEGuOt1rjrqwZDVk6Z4uN-g2iQChTrpRN5XH9aLY-_GcoyH4GENeqw6vktyWTggKXcctiCllyOHi6P7RMmTAsU_a7YD0tFTOePYivRcV6CPYsijHd3T4Cb8feAut8HQ3OABztSuh4sigYxWwmWvDh_uVd_KF0pabde_g6SvuCbCzb6gwSRfBioiMIR6SA7WKfPW_wsy4ILi9TFmYOOkVkaME_YgtWu_LI5WDhcD9pD6MIzb"/>
                <Image width={40} height={40} className="rounded-full border-2 border-surface object-cover" alt="portrait of young man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9nD87NCbsDWSEcaHqYUcgtTdilS-pRJ38cGT8H5DKSMeLEy0qLDTxmgj1EEYbv4K6crVOvxsa1Rkq207zVw9qrrMdiLuUe2Do4ZvhK5B786mfbe6_ZK2Q4kS8i6hiTRp_tLLypSXbHnE834z_ZwdHqSjYeXfn1UjkoHeTR8kd3UT_Y-IOXzDY9TEQ20mHh-ROxYE-Y7KN5nfa6as9Aru9iIWjsE1BY7S9RiM-z8gu8IGeRjvs9nOsOGYT3MFb11hp7Gb9Gwg_A3D_"/>
                <Image width={40} height={40} className="rounded-full border-2 border-surface object-cover" alt="professional female mentor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNCH_F7mfU7ocD18qhBd7klCZ3oBej9q96QOgmCkq-sHDUEK-guiQcVjZbhdDoRwg7i32Aw2ltiLQsuHBrpDUmdShbSjt4kba0i0xfIrW6ykbHhnaEjenq32wdG7ldFc5WqaNuyf_8N3RhxDHgMLIp2wYylxTtV2wDgNFVFGXoKut1di4ot6rGjqH_nKec8s09t8cIA_AhHwHlRs5sa2S4cjLNZZV2EE4-LTJpHcewLPlA3AQaYJK3OqUkfORbLhdCzYP6avl_sx36"/>
              </div>
              <p className="text-sm text-on-surface-variant font-medium">Joined by <span className="text-primary font-bold">2,400+</span> active mentors</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-container/30 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl"></div>
            <div className="relative rounded-[2.5rem] overflow-hidden soft-ambient-shadow aspect-[4/5] transform lg:rotate-2 hover:rotate-0 transition-transform duration-700">
              <Image fill className="object-cover" alt="group of professionals" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeU_lS_IyK-8PJDkNblXkKn--kgQGQUoJFmFPjkou0A-AwkCTjUB0LoukoohCOhOqUtLCwUIt63P8-Fxf1pZWRo2v6AoSpd9PtLbUHL8NTrbCe0B5RNgEd0HYJ5AzzCi_sN1tpH_zymGhIjU6ZRGWphfvr5vdMMDygd8gUuiKmP8EX2WDLa7ktdOQIuOIJ-eRoQCimTuJJFSB22wzxbIn_zmHNdWNi_8e8Qp3HjBUIlbTbIrvfpw4mPVhEpRhY7CPwkK9riYyqTCfH"/>
            </div>
            <div className="absolute -bottom-6 -left-12 bg-white/90 backdrop-blur-md p-6 rounded-2xl soft-ambient-shadow max-w-[200px] hidden md:block">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-secondary text-2xl">verified</span>
                <span className="text-sm font-bold text-on-surface">Vetted Network</span>
              </div>
              <p className="text-xs text-on-surface-variant">Top 1% of industry talent available for 1-on-1 sessions.</p>
            </div>
          </div>
        </div>
      </header>

      {/* Why MentorConnect Section */}
      <section className="py-24 px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-extrabold text-on-surface mb-4">Why MentorConnect</h2>
            <div className="w-12 h-1.5 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Designed for those who seek clarity without the noise.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-[2rem] soft-ambient-shadow hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-primary-container/50 flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-3xl">psychology</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-on-surface">Expert Matching</h3>
              <p className="text-on-surface-variant leading-relaxed">Our AI-assisted logic pairs you with mentors based on your specific career stage and psychological goals.</p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-[2rem] soft-ambient-shadow hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-secondary-container/50 flex items-center justify-center text-secondary mb-8">
                <span className="material-symbols-outlined text-3xl">auto_awesome</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-on-surface">Curated Programs</h3>
              <p className="text-on-surface-variant leading-relaxed">Structured learning paths designed by educators to ensure tangible progress in every weekly session.</p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-[2rem] soft-ambient-shadow hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-tertiary-container/50 flex items-center justify-center text-tertiary mb-8">
                <span className="material-symbols-outlined text-3xl">energy_savings_leaf</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-on-surface">Sustainable Growth</h3>
              <p className="text-on-surface-variant leading-relaxed">We focus on long-term career health rather than quick hacks, building a foundation that lasts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline text-4xl font-extrabold text-on-surface mb-12">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 min-h-[600px]">
            <div className="md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-[2.5rem] p-10 flex flex-col justify-between soft-ambient-shadow overflow-hidden relative">
              <div className="z-10">
                <span className="material-symbols-outlined text-6xl text-primary-container mb-6 opacity-50" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                <p className="text-2xl font-medium text-on-surface leading-snug mb-8">
                  &quot;Finding a mentor who actually understood my unique challenges in fintech was life-changing. I didn&apos;t just get a better job; I found my professional confidence.&quot;
                </p>
              </div>
              <div className="flex items-center gap-4 z-10">
                <Image width={48} height={48} className="rounded-full object-cover shadow-md" alt="professional woman in her 30s" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgZTNmceu7EKbXO3NMecMnoN9e9oszt_liQ_hL12b3aNNWl1hcH1wnM1E95bBfUQm2u5JIBsYp4RWgCoHAhNP6xipq0F9YHl-zUwZPXmuJcGIvDl06K2ZfoaildeVIuaq3APk-YY-OaHv3tnHwpI1uX_dyQLeDJgBz3sxVxKp5HY39abi_XH3vJYgEtiYBCrAl-qZnSzehKadmgiXOoSYPMaQFSkU94vPQIbTRq6RqLugoT4riIXlHGJ_nIPDrw1moT83y0KrI7Ynd"/>
                <div>
                  <p className="font-bold text-on-surface">Elena Rodriguez</p>
                  <p className="text-sm text-on-surface-variant">VP of Engineering @ NexaFlow</p>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary-container/10 rounded-full"></div>
            </div>
            
            <div className="md:col-span-2 bg-secondary-container/20 rounded-[2.5rem] p-8 flex items-center gap-8 soft-ambient-shadow">
              <Image width={96} height={96} className="rounded-2xl object-cover shadow-sm" alt="portrait of a male executive" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK85ObE4bZo2iVW5A7xFPl4WPnzojv4AUKsXBHYkhO9OLm_6SQLjP1_FyGVedpnf46Mrm4-NZpJEeYVLnCYbknqEbkb8bFF-IEk_95NxrFF5RrgJ3As7n-QauFksrZIOevPdYQI1dvv0RjmP70cjk3M641OEvf9uYVdpCkMECrCGmTV9NBsHRWKJEWnvBZ-3e1cLxTX8V08775NVq-7t9fWl1yradDYTucVFiwGISmsUyeMILO1ImkFVOStF5IaI0FrukZ3M89uj4P"/>
              <div>
                <p className="text-lg font-medium text-on-surface mb-2">&quot;The structured approach here made growth feel manageable for the first time.&quot;</p>
                <p className="text-sm font-bold text-secondary">Marcus Chen, Senior UX Lead</p>
              </div>
            </div>
            
            <div className="md:col-span-1 bg-tertiary-container/20 rounded-[2.5rem] p-8 flex flex-col justify-center text-center soft-ambient-shadow">
              <span className="text-4xl font-extrabold text-tertiary mb-2">94%</span>
              <p className="text-sm text-on-tertiary-container font-medium uppercase tracking-widest">Satisfaction</p>
            </div>
            
            <div className="md:col-span-1 bg-surface-container-high rounded-[2.5rem] p-8 flex flex-col justify-center text-center soft-ambient-shadow">
              <span className="text-4xl font-extrabold text-on-surface-variant mb-2">500+</span>
              <p className="text-sm text-on-surface-variant font-medium uppercase tracking-widest">Companies</p>
            </div>               
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
