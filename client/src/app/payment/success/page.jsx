"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  ArrowRight,
  Calendar,
  CreditCard,
  Clock,
  Home,
  FileText,
} from "lucide-react";
import Link from "next/link";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const paymentId = searchParams.get("payment");
  const amount = searchParams.get("amount");
  const [countdown, setCountdown] = useState(10);

  // Auto-redirect to dashboard after 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  // Optional: Simple confetti effect using CSS animation
  useEffect(() => {
    // Trigger a simple celebration effect
    const createConfetti = () => {
      if (typeof window === "undefined") return;

      const colors = ["#7C3AED", "#EC4899", "#10B981", "#F59E0B", "#3B82F6"];
      const container = document.getElementById("confetti-container");
      if (!container) return;

      for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti-piece";
        confetti.style.cssText = `
          position: absolute;
          width: ${Math.random() * 10 + 5}px;
          height: ${Math.random() * 10 + 5}px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          left: ${Math.random() * 100}%;
          top: -10px;
          border-radius: ${Math.random() > 0.5 ? "50%" : "0"};
          animation: confetti-fall ${Math.random() * 3 + 2}s ease-out forwards;
          animation-delay: ${Math.random() * 0.5}s;
          opacity: ${Math.random() * 0.8 + 0.2};
        `;
        container.appendChild(confetti);
      }

      // Cleanup after animation
      setTimeout(() => {
        if (container) {
          container.innerHTML = "";
        }
      }, 5000);
    };

    createConfetti();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Confetti Container */}
      <div
        id="confetti-container"
        className="absolute inset-0 pointer-events-none z-10"
      />

      {/* CSS Animation */}
      <style jsx global>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg) scale(0);
            opacity: 0;
          }
        }

        @keyframes bounce-in {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes slide-up {
          0% {
            transform: translateY(30px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-bounce-in {
          animation: bounce-in 0.8s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }
      `}</style>

      <Card className="max-w-lg w-full shadow-2xl border-0 relative z-20">
        <CardContent className="p-8 md:p-10">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-in">
              <CheckCircle size={56} className="text-green-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-3 animate-slide-up">
              Payment Successful! 🎉
            </h1>

            <p
              className="text-gray-600 text-lg animate-slide-up"
              style={{ animationDelay: "0.1s" }}
            >
              Your mentorship session has been booked and paid.
            </p>
          </div>

          {/* Payment Details Card */}
          <div
            className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mb-6 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <h3 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
              <CreditCard size={18} />
              Payment Confirmation
            </h3>

            <div className="space-y-3">
              {amount && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Amount Paid</span>
                  <span className="text-xl font-bold text-green-700">
                    ₹
                    {parseInt(amount) > 100
                      ? (parseInt(amount) / 100).toFixed(0)
                      : amount}
                  </span>
                </div>
              )}

              {paymentId && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Payment ID</span>
                  <span className="text-xs font-mono text-gray-500 bg-white px-2 py-1 rounded">
                    {paymentId}
                  </span>
                </div>
              )}

              {sessionId && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Session ID</span>
                  <span className="text-xs font-mono text-gray-500 bg-white px-2 py-1 rounded">
                    {sessionId.substring(0, 12)}...
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full">
                  <CheckCircle size={14} />
                  Confirmed
                </span>
              </div>
            </div>
          </div>

          {/* What's Next Section */}
          <div
            className="bg-gray-50 rounded-xl p-6 mb-6 animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            <h3 className="font-semibold text-gray-900 mb-4">
              What happens next?
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle size={16} className="text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    Payment Confirmed
                  </p>
                  <p className="text-xs text-gray-500">
                    Your payment has been processed successfully
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock size={16} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    Waiting for Mentor Confirmation
                  </p>
                  <p className="text-xs text-gray-500">
                    The mentor will review and confirm your session request
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Calendar size={16} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    Receive Zoom Link
                  </p>
                  <p className="text-xs text-gray-500">
                    Once confirmed, you&apos;ll get a Zoom meeting link via email
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileText size={16} className="text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    Attend & Review
                  </p>
                  <p className="text-xs text-gray-500">
                    Join the session and leave a review afterward
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Refund Policy Note */}
          <div
            className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6 animate-slide-up"
            style={{ animationDelay: "0.35s" }}
          >
            <p className="text-xs text-blue-700">
              <strong>💡 Refund Policy:</strong> If the mentor rejects your
              session request or the session is cancelled, a full refund will be
              initiated automatically. Refunds are processed within 5-7 business
              days.
            </p>
          </div>

          {/* Action Buttons */}
          <div
            className="space-y-3 animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Link href="/dashboard" className="block">
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3">
                <Home size={18} className="mr-2" />
                Go to Dashboard
              </Button>
            </Link>

            <div className="grid grid-cols-2 gap-3">
              <Link href="/sessions">
                <Button variant="outline" className="w-full">
                  <Calendar size={16} className="mr-2" />
                  My Sessions
                </Button>
              </Link>

              <Link href="/payment">
                <Button variant="outline" className="w-full">
                  <CreditCard size={16} className="mr-2" />
                  Payment History
                </Button>
              </Link>
            </div>
          </div>

          {/* Auto-redirect notice */}
          <p className="text-center text-xs text-gray-400 mt-6">
            Redirecting to dashboard in{" "}
            <span className="font-semibold text-purple-500">{countdown}s</span>
            ...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
