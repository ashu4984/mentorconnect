"use client";

import { useEffect, useState } from "react";
import { getMyPayments } from "@/lib/api/payments";
import { formatDate } from "@/lib/utils/date";
import toast from "react-hot-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PaymentHistoryPage() {
  const router = useRouter();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate transaction delay
    await new Promise(r => setTimeout(r, 2000));
    
    // Simulate invoice generation and email dispatch
    toast.success("Payment successful! Invoice has been generated and sent to your registered email.");
    
    setTimeout(() => {
      router.push('/dashboard');
    }, 2000);
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const data = await getMyPayments();
      setPayments(data.payments || []);
    } catch (error) {
      toast.error("Failed to load payment history");
    } finally {
      setLoading(false);
    }
  };

  const getStatusString = (status) => {
    const config = {
      created: "Pending",
      paid: "Paid",
      failed: "Failed",
      refunded: "Refunded"
    };
    return config[status] || "Pending";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] bg-surface">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-on-surface-variant font-body">Loading checkout gateway...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      <style dangerouslySetInnerHTML={{__html: `
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .signature-gradient {
            background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%);
        }
        .glass-header {
            background-color: rgba(246, 250, 246, 0.8);
            backdrop-filter: blur(24px);
        }
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        h1, h2, h3, .font-headline { font-family: 'Manrope', sans-serif; }
      `}} />

      <header className="fixed top-0 w-full z-50 glass-header shadow-[0_20px_40px_rgba(43,53,48,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-50 font-headline tracking-tight cursor-pointer" onClick={() => router.push('/')}>MentorConnect</div>
          <div className="flex items-center gap-4">
            <button onClick={() => router.push('/dashboard')} className="text-stone-500 hover:text-emerald-800 transition-all duration-300 flex items-center gap-2 font-medium">
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24 px-6 max-w-6xl mx-auto flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start flex-1">
          {/* Payment Section */}
          <div className="lg:col-span-7 space-y-8">
            <section>
              <h1 className="text-4xl font-extrabold font-headline text-on-surface mb-2 tracking-tight">Secure Payment</h1>
              <p className="text-on-surface-variant mb-10">Complete your booking with a trusted payment method. Your data is encrypted and secure.</p>
              
              <div className="space-y-6">
                <div className="flex gap-4 mb-8">
                  <button onClick={() => window.location.href='/coming-soon'} className="flex-1 py-4 px-6 rounded-xl bg-surface-container-lowest border-2 border-primary flex items-center justify-center gap-3 shadow-sm">
                    <span className="material-symbols-outlined text-primary">credit_card</span>
                    <span className="font-semibold text-primary">Credit Card</span>
                  </button>
                  <button onClick={() => window.location.href='/coming-soon'} className="flex-1 py-4 px-6 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors flex items-center justify-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant">account_balance_wallet</span>
                    <span className="font-semibold text-on-surface-variant">Digital Wallet</span>
                  </button>
                </div>

                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_20px_40px_rgba(43,53,48,0.06)] space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider ml-1">Cardholder Name</label>
                    <input className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-4 focus:ring-secondary-container transition-all outline-none" placeholder="John Doe" type="text" />
                  </div>
                  <div className="space-y-2 relative">
                    <label className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider ml-1">Card Number</label>
                    <div className="relative">
                      <input className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-4 focus:ring-secondary-container transition-all outline-none pl-14" placeholder="0000 0000 0000 0000" type="text" />
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">payments</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider ml-1">Expiry Date</label>
                      <input className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-4 focus:ring-secondary-container transition-all outline-none" placeholder="MM / YY" type="text" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider ml-1">CVC / CVV</label>
                      <input className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-4 focus:ring-secondary-container transition-all outline-none" placeholder="•••" type="password" />
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-2">
                    <input className="mt-1 rounded text-primary focus:ring-primary h-5 w-5 border-outline-variant bg-surface-container-high" id="save-card" type="checkbox" />
                    <label className="text-sm text-on-surface-variant leading-relaxed" htmlFor="save-card">Save this card for future mentorship sessions for faster checkout.</label>
                  </div>
                </div>

                <button disabled={isProcessing} onClick={handlePayment} className="w-full signature-gradient text-white py-5 rounded-xl font-bold text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2">
                  {isProcessing ? (
                     <>
                        <span className="material-symbols-outlined animate-spin" style={{fontVariationSettings: "'FILL' 0"}}>refresh</span>
                        Processing & Generating Invoice...
                     </>
                  ) : (
                     "Pay $150.00 Now"
                  )}
                </button>
                <p className="text-center text-xs text-on-surface-variant uppercase tracking-widest font-semibold flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>lock</span> Encrypted 256-bit SSL Connection
                </p>
              </div>
            </section>
          </div>

          {/* Order Summary Section */}
          <div className="lg:col-span-5 sticky top-32">
            <div className="bg-surface-container-low rounded-xl p-8 space-y-8">
              <h2 className="text-2xl font-bold font-headline">Order Summary</h2>
              
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex items-center gap-6">
                <div className="w-20 h-20 bg-primary/20 rounded-xl flex items-center justify-center text-primary font-bold text-2xl">
                  M
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-emerald-900">Mentorship Session</h3>
                  <p className="text-secondary font-medium text-sm">Professional Growth</p>
                  <div className="flex items-center gap-1 text-on-tertiary-container bg-tertiary-container px-2 py-0.5 rounded-full text-xs w-fit mt-2">
                    <span className="material-symbols-outlined text-xs" style={{fontVariationSettings: "'FILL' 1"}}>star</span> 5.0 (Top Rated)
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">schedule</span>
                    <span className="text-on-surface-variant font-medium">Session Duration</span>
                  </div>
                  <span className="font-bold">60 Minutes</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">calendar_today</span>
                    <span className="text-on-surface-variant font-medium">Date & Time</span>
                  </div>
                  <span className="font-bold">TBD</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">videocam</span>
                    <span className="text-on-surface-variant font-medium">Platform</span>
                  </div>
                  <span className="font-bold">MentorConnect Video</span>
                </div>
              </div>

              <div className="pt-6 border-t border-outline-variant/10 space-y-3">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Mentorship Fee</span>
                  <span>$140.00</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Service Charge</span>
                  <span>$10.00</span>
                </div>
                <div className="flex justify-between text-xl font-extrabold text-emerald-900 pt-2">
                  <span>Total</span>
                  <span>$150.00</span>
                </div>
              </div>

              <div className="flex gap-2">
                <input className="flex-1 bg-surface-container-high border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Discount Code" type="text" />
                <button onClick={() => window.location.href='/coming-soon'} className="bg-surface-container-highest px-6 rounded-lg text-sm font-bold hover:bg-outline-variant/20 transition-all">Apply</button>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-xl border-2 border-dashed border-outline-variant/20 flex gap-4 items-center">
              <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-emerald-600">verified_user</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">Growth Guarantee</h4>
                <p className="text-xs text-on-surface-variant">Not satisfied with your session? Get a full refund or a free rescheduling within 24 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 mt-auto bg-stone-50 no-border bg-stone-100/50">
        <div className="flex flex-col items-center justify-center gap-6 px-4 text-center">
          <div className="flex gap-8">
            <Link className="font-manrope text-xs tracking-wide uppercase text-stone-500 hover:text-emerald-700 transition-colors" href="/terms">Privacy Policy</Link>
            <Link className="font-manrope text-xs tracking-wide uppercase text-stone-500 hover:text-emerald-700 transition-colors" href="/terms">Terms of Service</Link>
            <Link className="font-manrope text-xs tracking-wide uppercase text-stone-500 hover:text-emerald-700 transition-colors" href="/contact">Contact Us</Link>
          </div>
          <p className="font-manrope text-xs tracking-wide uppercase text-stone-500">© 2026 MentorConnect. A Digital Sanctuary for Growth.</p>
        </div>
      </footer>
    </div>
  );
}
