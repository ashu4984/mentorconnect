"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CreditCard, Loader, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import {
  createPaymentOrder,
  verifyPayment,
  loadRazorpayScript,
  openRazorpayCheckout,
} from "@/lib/api/payments";

export const PaymentButton = ({
  sessionId,
  amount,
  mentorName,
  topic,
  onSuccess,
  onError,
  disabled = false,
  className = "",
}) => {
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    try {
      // Step 1: Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error("Failed to load payment gateway. Please try again.");
        setLoading(false);
        return;
      }

      // Step 2: Create order on backend
      const orderData = await createPaymentOrder(sessionId);

      if (!orderData.success) {
        toast.error("Failed to create payment order");
        setLoading(false);
        return;
      }

      // Step 3: Open Razorpay checkout
      const amountInRupees = (orderData.order.amount / 100).toFixed(2);

      const checkoutOptions = {
        key: orderData.key,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "MentorConnect",
        description: `Session: ${topic || "Mentorship Session"}`,
        order_id: orderData.order.id,
        prefill: {
          name: "", // Will be auto-filled by Razorpay
          email: "",
          contact: "",
        },
        notes: {
          sessionId,
          mentorName: mentorName || "",
        },
        theme: {
          color: "#7C3AED", // Purple to match your brand
        },
      };

      const paymentResponse = await openRazorpayCheckout(checkoutOptions);

      // Step 4: Verify payment on backend
      const verificationData = await verifyPayment({
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
        sessionId,
      });

      if (verificationData.success) {
        setPaid(true);
        toast.success(`Payment of ₹${amountInRupees} successful! 🎉`);
        onSuccess?.(verificationData);
      } else {
        toast.error("Payment verification failed");
        onError?.("Verification failed");
      }
    } catch (error) {
      const errorMessage = error.message || "Payment failed. Please try again.";

      if (errorMessage === "Payment cancelled by user") {
        toast("Payment cancelled", { icon: "ℹ️" });
      } else {
        toast.error(errorMessage);
        onError?.(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <Button
        disabled
        className={`bg-green-500 hover:bg-green-500 ${className}`}
      >
        <CheckCircle size={16} className="mr-2" />
        Paid ✓
      </Button>
    );
  }

  return (
    <Button
      onClick={handlePayment}
      disabled={loading || disabled}
      className={`bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 ${className}`}
    >
      {loading ? (
        <>
          <Loader className="animate-spin mr-2" size={16} />
          Processing...
        </>
      ) : (
        <>
          <CreditCard size={16} className="mr-2" />
          Pay ₹{amount ? (amount / 100).toFixed(0) : "500"}
        </>
      )}
    </Button>
  );
};
