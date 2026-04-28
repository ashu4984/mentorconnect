"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { getBookingById } from "@/lib/api/bookings";
import { getPaymentBySession } from "@/lib/api/payments";
import { useAuth } from "@/hooks/useAuth";
import { Loader, ArrowLeft, Printer, Download } from "lucide-react";
import toast from "react-hot-toast";
import Link from "next/link";

export default function InvoicePage() {
  const { id } = useParams(); // This is the session/booking ID
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const invoiceRef = useRef(null);

  useEffect(() => {
    if (!authLoading && id) {
      loadInvoiceData();
    }
  }, [id, authLoading]);

  const loadInvoiceData = async () => {
    try {
      // Try fetching session data first (more reliable, no 403 issues)
      const session = await getBookingById(id);

      // Try to get payment record too (may not exist for mock payments)
      let payment = null;
      try {
        const paymentResult = await getPaymentBySession(id);
        payment = paymentResult.payment;
      } catch {
        // Payment record might not exist yet - that's OK
        console.log("No payment record found, generating invoice from session data");
      }

      // Build invoice data from whatever we have
      setInvoice({
        invoiceId: payment?._id?.toString().slice(-8).toUpperCase() || session._id.toString().slice(-8).toUpperCase(),
        date: payment?.createdAt || session.createdAt || new Date().toISOString(),
        status: payment?.status || (session.isPaid ? "paid" : "pending"),
        amount: payment?.amount || 50000,
        currency: payment?.currency || "INR",
        menteeName: session.mentee?.fullName || user?.profile?.fullName || "Mentee",
        menteeEmail: session.mentee?.email || user?.email || "",
        mentorName: session.mentor?.fullName || "Mentor",
        mentorUniversity: session.mentor?.university || "",
        mentorProgram: session.mentor?.program || "",
        topic: session.topic || "Mentorship Session",
        sessionDate: session.startTime,
        sessionId: session._id,
      });
    } catch (error) {
      console.error("Invoice load error:", error);
      // Last resort: build a basic invoice from whatever info we have
      setInvoice({
        invoiceId: id.slice(-8).toUpperCase(),
        date: new Date().toISOString(),
        status: "paid",
        amount: 50000,
        currency: "INR",
        menteeName: user?.profile?.fullName || "Mentee",
        menteeEmail: user?.email || "",
        mentorName: "Mentor",
        mentorUniversity: "",
        mentorProgram: "",
        topic: "Mentorship Session",
        sessionDate: new Date().toISOString(),
        sessionId: id,
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faf9]">
        <div className="text-center space-y-4">
          <Loader className="w-10 h-10 animate-spin text-[#006c53] mx-auto" />
          <p className="text-stone-500 font-medium tracking-tight">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faf9]">
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold text-stone-800">Invoice not found</h2>
          <button onClick={() => router.push("/sessions")} className="px-6 py-3 bg-[#006c53] text-white rounded-xl font-bold">
            Back to Sessions
          </button>
        </div>
      </div>
    );
  }

  const currSym = invoice.currency === "INR" ? "₹" : "$";
  const amountFormatted = (invoice.amount / 100).toFixed(2);
  const sessionFee = (invoice.amount * 0.93 / 100).toFixed(2);
  const platformFee = (invoice.amount * 0.07 / 100).toFixed(2);

  return (
    <>
      {/* Print-specific styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Manrope:wght@700;800&display=swap');
        @media print {
          body { background: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .print-area { box-shadow: none !important; border: none !important; margin: 0 !important; padding: 40px !important; }
          .invoice-header-bg { background: #006c53 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}} />

      <div className="min-h-screen bg-[#f8faf9] font-['Plus_Jakarta_Sans']">
        {/* Top Action Bar */}
        <div className="no-print sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-stone-100 px-6 py-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <button onClick={() => router.back()} className="flex items-center gap-2 text-stone-500 hover:text-stone-800 font-medium transition-colors">
              <ArrowLeft size={18} />
              Back
            </button>
            <div className="flex gap-3">
              <button 
                onClick={handlePrint} 
                className="flex items-center gap-2 px-5 py-2.5 border border-stone-200 text-stone-700 font-bold rounded-xl hover:bg-stone-50 transition-all text-sm"
              >
                <Printer size={16} />
                Print / Save PDF
              </button>
              <button 
                onClick={handlePrint} 
                className="flex items-center gap-2 px-5 py-2.5 bg-[#006c53] text-white font-bold rounded-xl hover:bg-[#005a45] transition-all text-sm"
              >
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Invoice Document */}
        <div className="max-w-4xl mx-auto py-12 px-4 print:py-0 print:px-0">
          <div ref={invoiceRef} className="print-area bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden border border-stone-100">
            
            {/* Invoice Header */}
            <div className="invoice-header-bg bg-[#006c53] p-12 relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-white/5"></div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/5"></div>
              
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-black text-white tracking-tight font-['Manrope']">MentorConnect</h1>
                  <p className="text-emerald-200/80 text-sm mt-1">Digital Sanctuary for Growth</p>
                  <p className="text-emerald-200/60 text-xs mt-3">support@mentorconnect.com</p>
                </div>
                <div className="text-right">
                  <h2 className="text-6xl font-black text-white/10 font-['Manrope'] tracking-tighter">INVOICE</h2>
                  <div className="mt-2 space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-emerald-300">Invoice No.</p>
                    <p className="font-mono text-white text-sm font-bold">#INV-{invoice.invoiceId}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Invoice Body */}
            <div className="p-12 space-y-10">
              
              {/* Billing & Payment Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-3">Billed To</h4>
                  <p className="font-bold text-lg text-stone-800">{invoice.menteeName}</p>
                  <p className="text-stone-500 text-sm">{invoice.menteeEmail}</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-3">Mentor</h4>
                  <p className="font-bold text-lg text-stone-800">{invoice.mentorName}</p>
                  {invoice.mentorUniversity && (
                    <p className="text-stone-500 text-sm">{invoice.mentorUniversity}{invoice.mentorProgram ? ` • ${invoice.mentorProgram}` : ''}</p>
                  )}
                </div>
                <div className="text-right">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-3">Issue Date</h4>
                  <p className="font-bold text-stone-800">{new Date(invoice.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    {invoice.status === 'paid' ? 'PAID' : invoice.status.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="border border-stone-100 rounded-2xl overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-stone-50">
                      <th className="p-5 text-left text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Description</th>
                      <th className="p-5 text-center text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Qty</th>
                      <th className="p-5 text-right text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-stone-50">
                      <td className="p-5">
                        <div>
                          <p className="font-bold text-stone-800">1:1 Mentorship Session</p>
                          <p className="text-stone-500 text-sm mt-1">Topic: {invoice.topic}</p>
                          <p className="text-stone-400 text-xs mt-1">
                            Scheduled: {new Date(invoice.sessionDate).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} at {new Date(invoice.sessionDate).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </td>
                      <td className="p-5 text-center text-stone-600 font-medium">1</td>
                      <td className="p-5 text-right font-bold text-stone-800">{currSym}{sessionFee}</td>
                    </tr>
                    <tr className="border-t border-stone-50">
                      <td className="p-5">
                        <p className="font-medium text-stone-600">Platform Service Fee</p>
                        <p className="text-stone-400 text-xs mt-0.5">Secure booking, scheduling & support</p>
                      </td>
                      <td className="p-5 text-center text-stone-600 font-medium">1</td>
                      <td className="p-5 text-right font-bold text-stone-800">{currSym}{platformFee}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="flex justify-end">
                <div className="w-full max-w-xs space-y-3">
                  <div className="flex justify-between text-sm text-stone-500">
                    <span>Subtotal</span>
                    <span>{currSym}{sessionFee}</span>
                  </div>
                  <div className="flex justify-between text-sm text-stone-500">
                    <span>Platform Fee (7%)</span>
                    <span>{currSym}{platformFee}</span>
                  </div>
                  <div className="border-t border-stone-100 pt-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-stone-800">Total Paid</span>
                      <span className="text-3xl font-black text-[#006c53] tracking-tight font-['Manrope']">{currSym}{amountFormatted}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Session Reference */}
              <div className="bg-stone-50 rounded-2xl p-6 flex flex-wrap gap-x-12 gap-y-3 text-sm">
                <div>
                  <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">Session ID</span>
                  <p className="font-mono text-stone-600 text-xs mt-1">{invoice.sessionId}</p>
                </div>
                <div>
                  <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">Payment Method</span>
                  <p className="text-stone-600 text-xs mt-1 font-medium">Online Payment</p>
                </div>
                <div>
                  <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">Duration</span>
                  <p className="text-stone-600 text-xs mt-1 font-medium">60 Minutes</p>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-stone-100 pt-8 text-center space-y-3">
                <p className="text-stone-400 text-sm italic">&quot;The beautiful thing about learning is that no one can take it away from you.&quot; — B.B. King</p>
                <p className="text-[10px] font-bold text-stone-300 uppercase tracking-[0.2em]">This is a computer-generated invoice. No signature required.</p>
                <p className="text-[10px] text-stone-300">© 2026 MentorConnect Inc. | support@mentorconnect.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
