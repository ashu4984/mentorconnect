import apiClient from "./axios";

/**
 * Create a Razorpay order for session payment
 * @param {string} sessionId
 * @returns {Promise<{success, order, payment, key}>}
 */
export const createPaymentOrder = async (sessionId) => {
  const response = await apiClient.post("/payments/create-order", {
    sessionId,
  });
  return response.data;
};

/**
 * Verify payment after Razorpay checkout
 * @param {Object} paymentData - {razorpay_order_id, razorpay_payment_id, razorpay_signature, sessionId}
 * @returns {Promise<{success, message, payment, session}>}
 */
export const verifyPayment = async (paymentData) => {
  const response = await apiClient.post("/payments/verify", paymentData);
  return response.data;
};

/**
 * MOCK: Simulate payment success
 * @param {string} sessionId 
 */
export const mockPaymentSuccess = async (sessionId) => {
  const response = await apiClient.post("/payments/mock-success", { sessionId });
  return response.data;
};

/**
 * Get payment for a session
 * @param {string} sessionId
 * @returns {Promise<{success, payment}>}
 */
export const getPaymentBySession = async (sessionId) => {
  const response = await apiClient.get(`/payments/session/${sessionId}`);
  return response.data;
};

/**
 * Get all payments for current user
 * @returns {Promise<{success, payments[]}>}
 */
export const getMyPayments = async () => {
  const response = await apiClient.get("/payments/my");
  return response.data;
};

/**
 * Request refund for a session
 * @param {string} sessionId
 * @param {string} reason
 * @returns {Promise<{success, message, refund}>}
 */
export const requestRefund = async (sessionId, reason) => {
  const response = await apiClient.post("/payments/refund", {
    sessionId,
    reason,
  });
  return response.data;
};

/**
 * Load Razorpay checkout script dynamically
 * @returns {Promise<boolean>}
 */
export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    // Already loaded
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

/**
 * Open Razorpay checkout
 * @param {Object} options
 * @returns {Promise<{razorpay_payment_id, razorpay_order_id, razorpay_signature}>}
 */
export const openRazorpayCheckout = (options) => {
  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      ...options,
      handler: (response) => {
        resolve(response);
      },
      modal: {
        ondismiss: () => {
          reject(new Error("Payment cancelled by user"));
        },
      },
    });

    rzp.on("payment.failed", (response) => {
      reject(new Error(response.error.description || "Payment failed"));
    });

    rzp.open();
  });
};
