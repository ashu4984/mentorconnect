import Razorpay from "razorpay";

let razorpayInstance = null;

export const getRazorpayInstance = () => {
  if (!razorpayInstance) {
    const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;

    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
      throw new Error(
        "Razorpay credentials not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env",
      );
    }

    razorpayInstance = new Razorpay({
      key_id: RAZORPAY_KEY_ID,
      key_secret: RAZORPAY_KEY_SECRET,
    });
  }

  return razorpayInstance;
};

/**
 * Create a Razorpay order
 * @param {Object} options - { amount (in paise), currency, receipt, notes }
 * @returns {Promise<Object>} Razorpay order object
 */
export const createRazorpayOrder = async ({
  amount,
  currency = "INR",
  receipt,
  notes = {},
}) => {
  const instance = getRazorpayInstance();

  const options = {
    amount: parseInt(amount), // amount in smallest currency unit (paise)
    currency,
    receipt,
    notes,
    payment_capture: 1, // Auto-capture payment
  };

  try {
    const order = await instance.orders.create(options);
    console.log("✅ Razorpay order created:", order.id);
    return order;
  } catch (error) {
    console.error("❌ Razorpay order creation failed:", error);
    throw new Error("Failed to create payment order");
  }
};

/**
 * Fetch a Razorpay payment by ID
 * @param {string} paymentId
 * @returns {Promise<Object>}
 */
export const fetchRazorpayPayment = async (paymentId) => {
  const instance = getRazorpayInstance();
  try {
    const payment = await instance.payments.fetch(paymentId);
    return payment;
  } catch (error) {
    console.error("❌ Failed to fetch Razorpay payment:", error);
    throw new Error("Failed to fetch payment details");
  }
};

/**
 * Initiate a refund
 * @param {string} paymentId
 * @param {number} amount - amount in paise (optional, full refund if omitted)
 * @returns {Promise<Object>}
 */
export const createRazorpayRefund = async (paymentId, amount) => {
  const instance = getRazorpayInstance();
  try {
    const refundOptions = {};
    if (amount) {
      refundOptions.amount = parseInt(amount);
    }
    const refund = await instance.payments.refund(paymentId, refundOptions);
    console.log("✅ Razorpay refund created:", refund.id);
    return refund;
  } catch (error) {
    console.error("❌ Razorpay refund failed:", error);
    throw new Error("Failed to process refund");
  }
};
