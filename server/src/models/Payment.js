import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
    },
    payer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Razorpay fields
    razorpayOrderId: {
      type: String,
      required: true,
      unique: true, // This already creates an index
    },
    razorpayPaymentId: {
      type: String,
      default: null,
    },
    razorpaySignature: {
      type: String,
      default: null,
    },

    // Payment details
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "INR",
    },
    status: {
      type: String,
      enum: ["created", "paid", "failed", "refunded", "partially_refunded"],
      default: "created",
    },

    // Refund info
    refundId: { type: String, default: null },
    refundAmount: { type: Number, default: 0 },
    refundReason: { type: String, default: null },

    // Metadata
    receipt: { type: String },
    description: { type: String },
    notes: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

// Only keep indexes that aren't already created by "unique: true"
paymentSchema.index({ razorpayPaymentId: 1 });
paymentSchema.index({ session: 1 });
paymentSchema.index({ payer: 1 });

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
