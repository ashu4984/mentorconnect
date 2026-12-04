import crypto from "crypto";
import Payment from "../models/Payment.js";
import Session from "../models/Session.js";
import User from "../models/User.js";
import { sendEmail } from "../utils/sendEmail.js";
import {
  createRazorpayOrder,
  fetchRazorpayPayment,
  createRazorpayRefund,
} from "../utils/razorpay.js";

/**
 * MOCK: Simulate a successful payment without Razorpay (for development)
 * POST /api/payments/mock-success
 */
export const simulatePayment = async (req, res) => {
  const { sessionId } = req.body;
  const userId = req.user._id;

  try {
    const session = await Session.findById(sessionId)
      .populate("mentee", "email profile.fullName fullName")
      .populate("mentor", "email profile.fullName fullName");

    if (!session) return res.status(404).json({ message: "Session not found" });

    // Create a mock payment record
    const amount = session.paymentAmount || (parseInt(process.env.SESSION_PRICE) || 50000);
    const mockOrderId = `mock_order_${Date.now()}`;
    const mockPaymentId = `mock_pay_${Date.now()}`;

    const payment = await Payment.create({
      session: session._id,
      payer: userId,
      mentor: session.mentor._id,
      razorpayOrderId: mockOrderId,
      razorpayPaymentId: mockPaymentId,
      amount,
      status: "paid",
      description: `MOCK MentorConnect session: ${session.topic}`,
    });

    session.isPaid = true;
    session.paymentId = payment._id;
    session.paymentStatus = "paid";
    await session.save();

    // Send the invoice email
    await sendInvoiceEmail(payment, session);

    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Helper to send a detailed invoice email
 */
const sendInvoiceEmail = async (payment, session) => {
  const mentorName = session.mentor.profile?.fullName || session.mentor.fullName || "Mentor";
  const menteeName = session.mentee.profile?.fullName || session.mentee.fullName || "Mentee";
  const amountFormatted = (payment.amount / 100).toFixed(2);
  const currency = payment.currency === 'INR' ? '₹' : '$';

  const invoiceHtml = `
    <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #eee; padding: 40px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.05);">
        <table style="width: 100%; border-collapse: collapse;">
            <tr>
                <td style="padding-bottom: 20px;">
                    <h1 style="color: #006c53; margin: 0; font-size: 24px;">MentorConnect</h1>
                    <p style="color: #666; margin: 5px 0;">Digital Sanctuary for Growth</p>
                </td>
                <td style="text-align: right; padding-bottom: 20px;">
                    <h2 style="margin: 0; color: #333; font-size: 20px;">INVOICE</h2>
                    <p style="color: #666; margin: 5px 0;">#INV-${payment._id.toString().slice(-6).toUpperCase()}</p>
                </td>
            </tr>
        </table>
        
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        
        <table style="width: 100%; margin-bottom: 40px;">
            <tr>
                <td>
                    <strong style="color: #666; font-size: 12px; text-transform: uppercase;">Billed To:</strong><br />
                    <span style="font-size: 16px;">${menteeName}</span><br />
                    <span style="color: #666; font-size: 14px;">${session.mentee.email}</span>
                </td>
                <td style="text-align: right;">
                    <strong style="color: #666; font-size: 12px; text-transform: uppercase;">Payment Date:</strong><br />
                    <span style="font-size: 16px;">${new Date(payment.createdAt).toLocaleDateString()}</span>
                </td>
            </tr>
        </table>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 40px;">
            <thead>
                <tr style="background: #f9f9f9;">
                    <th style="padding: 12px; text-align: left; border-bottom: 2px solid #eee;">Description</th>
                    <th style="padding: 12px; text-align: right; border-bottom: 2px solid #eee;">Amount</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="padding: 12px; border-bottom: 1px solid #eee;">
                        <strong>Mentorship Session</strong><br />
                        <span style="color: #666; font-size: 13px;">Topic: ${session.topic}</span><br />
                        <span style="color: #666; font-size: 13px;">Mentor: ${mentorName}</span>
                    </td>
                    <td style="padding: 12px; text-align: right; border-bottom: 1px solid #eee;">${currency}${amountFormatted}</td>
                </tr>
            </tbody>
            <tfoot>
                <tr>
                    <td style="padding: 12px; text-align: right;"><strong>Total</strong></td>
                    <td style="padding: 12px; text-align: right; color: #006c53; font-size: 20px;"><strong>${currency}${amountFormatted}</strong></td>
                </tr>
            </tfoot>
        </table>
        
        <div style="background: #e6f4f1; border-radius: 8px; padding: 20px; text-align: center;">
            <p style="margin: 0; color: #006c53; font-weight: bold;">Status: PAID</p>
        </div>
        
        <div style="margin-top: 40px; text-align: center; color: #999; font-size: 12px;">
            <p>Thank you for choosing MentorConnect. This is a computer-generated invoice.</p>
            <p>© 2026 MentorConnect Inc. | support@mentorconnect.com</p>
        </div>
    </div>
  `;

  await sendEmail({
    to: session.mentee.email,
    subject: `📄 Invoice for your session: ${session.topic}`,
    html: invoiceHtml,
  });
};

/**
 * Create a Razorpay order for a session booking
 * POST /api/payments/create-order
 */
export const createOrder = async (req, res) => {
  const { sessionId } = req.body;
  const user = req.user;
  const userId = user._id;

  try {
    // Validate session
    const session = await Session.findById(sessionId)
      .populate("mentee", "email profile.fullName fullName")
      .populate("mentor", "email profile.fullName fullName");

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    // Role check - allow admins or the owner mentee
    if (session.mentee._id.toString() !== userId.toString() && user.role !== 'admin') {
      return res
        .status(403)
        .json({ message: `Access denied. You are logged in as ${user.role} (ID: ${userId}), but this session belongs to mentee ID ${session.mentee._id}` });
    }

    if (session.isPaid) {
      return res.status(400).json({ message: "Session is already paid for" });
    }

    // Check if there's already a pending order
    const existingPayment = await Payment.findOne({
      session: sessionId,
      status: "created",
    });

    if (existingPayment) {
      // Return existing order
      return res.json({
        success: true,
        order: {
          id: existingPayment.razorpayOrderId,
          amount: existingPayment.amount,
          currency: existingPayment.currency,
        },
        payment: existingPayment,
        key: process.env.RAZORPAY_KEY_ID,
      });
    }

    // Create Razorpay order
    const amount = parseInt(process.env.SESSION_PRICE) || 50000; // ₹500 default
    const currency = process.env.SESSION_CURRENCY || "INR";
    const receipt = `mc_${Date.now()}`;

    const mentorName =
      session.mentor.profile?.fullName || session.mentor.fullName || "Mentor";
    const menteeName =
      session.mentee.profile?.fullName || session.mentee.fullName || "Mentee";

    const order = await createRazorpayOrder({
      amount,
      currency,
      receipt,
      notes: {
        sessionId: session._id.toString(),
        menteeId: userId,
        mentorId: session.mentor._id.toString(),
        topic: session.topic,
      },
    });

    // Save payment record
    const payment = await Payment.create({
      session: session._id,
      payer: userId,
      mentor: session.mentor._id,
      razorpayOrderId: order.id,
      amount,
      currency,
      receipt,
      description: `MentorConnect session: ${session.topic}`,
      notes: {
        mentorName,
        menteeName,
        sessionTopic: session.topic,
        sessionDate: session.startTime.toISOString(),
      },
    });

    console.log("✅ Payment order created:", payment._id, "Order:", order.id);

    res.json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      payment: {
        id: payment._id,
        amount: payment.amount,
        currency: payment.currency,
      },
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("❌ Create order error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Verify Razorpay payment signature and update records
 * POST /api/payments/verify
 */
export const verifyPayment = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    sessionId,
  } = req.body;
  const userId = req.user._id;

  try {
    // Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      console.error("❌ Payment signature mismatch");

      // Update payment as failed
      await Payment.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        {
          status: "failed",
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
        },
      );

      return res.status(400).json({
        success: false,
        message: "Payment verification failed - signature mismatch",
      });
    }

    // Update payment record
    const payment = await Payment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: "paid",
      },
      { new: true },
    );

    if (!payment) {
      return res.status(404).json({ message: "Payment record not found" });
    }

    // Update session payment status
    const session = await Session.findByIdAndUpdate(
      payment.session,
      {
        isPaid: true,
        paymentId: payment._id,
        paymentAmount: payment.amount,
        paymentStatus: "paid",
      },
      { new: true },
    )
      .populate("mentee", "email profile.fullName fullName")
      .populate("mentor", "email profile.fullName fullName");

    // Send payment confirmation emails
    await sendInvoiceEmail(payment, session);

    // Also send a notification to the mentor (simple version)
    const mentorName = session.mentor.profile?.fullName || session.mentor.fullName;
    const menteeName = session.mentee.profile?.fullName || session.mentee.fullName;
    const amountInRupees = (payment.amount / 100).toFixed(2);

    await sendEmail({
      to: session.mentor.email,
      subject: "💰 New Paid Session Request - MentorConnect",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #7C3AED;">💰 New Paid Session Request</h2>
          <p>Hi ${mentorName},</p>
          <p>A mentee has booked and paid for a session with you.</p>
          
          <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Mentee:</strong> ${menteeName}</p>
            <p style="margin: 5px 0;"><strong>Topic:</strong> ${session.topic}</p>
            <p style="margin: 5px 0;"><strong>Date:</strong> ${session.startTime.toLocaleString()}</p>
            <p style="margin: 5px 0;"><strong>Amount:</strong> ₹${amountInRupees} (Confirmed)</p>
          </div>

          <p>Please log in to confirm or manage this session.</p>
        </div>
      `,
    });

    console.log(
      "✅ Payment verified and session updated:",
      payment._id,
      session._id,
    );

    res.json({
      success: true,
      message: "Payment verified successfully",
      payment: {
        id: payment._id,
        status: payment.status,
        amount: payment.amount,
        razorpayPaymentId: payment.razorpayPaymentId,
      },
      session: {
        id: session._id,
        isPaid: session.isPaid,
        status: session.status,
      },
    });
  } catch (error) {
    console.error("❌ Verify payment error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get payment details for a session
 * GET /api/payments/session/:sessionId
 */
export const getPaymentBySession = async (req, res) => {
  const { sessionId } = req.params;
  const userId = req.user._id;

  try {
    const payment = await Payment.findOne({ session: sessionId })
      .populate("session", "topic startTime status")
      .populate("payer", "email profile.fullName")
      .populate("mentor", "email profile.fullName");

    if (!payment) {
      return res
        .status(404)
        .json({ message: "No payment found for this session" });
    }

    // Only payer, mentor, or admin can view
    const user = req.user;
    const userIdStr = userId.toString();
    if (
      payment.payer._id.toString() !== userIdStr &&
      payment.mentor._id.toString() !== userIdStr &&
      user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json({ success: true, payment });
  } catch (error) {
    console.error("❌ Get payment error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get all payments for current user
 * GET /api/payments/my
 */
export const getMyPayments = async (req, res) => {
  const userId = req.user._id;

  try {
    const payments = await Payment.find({
      $or: [{ payer: userId }, { mentor: userId }],
    })
      .populate("session", "topic startTime endTime status")
      .populate("payer", "email profile.fullName")
      .populate("mentor", "email profile.fullName")
      .sort({ createdAt: -1 });

    res.json({ success: true, payments });
  } catch (error) {
    console.error("❌ Get my payments error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Process refund for a cancelled session
 * POST /api/payments/refund
 */
export const processRefund = async (req, res) => {
  const { sessionId, reason } = req.body;
  const userId = req.user._id;

  try {
    const payment = await Payment.findOne({
      session: sessionId,
      status: "paid",
    });

    if (!payment) {
      return res
        .status(404)
        .json({ message: "No paid payment found for this session" });
    }

    // Only admin or the mentor can initiate refund
    const user = req.user;
    if (user.role !== "admin" && payment.mentor.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to process refund" });
    }

    // Process refund via Razorpay
    const refund = await createRazorpayRefund(
      payment.razorpayPaymentId,
      payment.amount,
    );

    // Update payment
    payment.status = "refunded";
    payment.refundId = refund.id;
    payment.refundAmount = payment.amount;
    payment.refundReason = reason || "Session cancelled";
    await payment.save();

    // Update session
    await Session.findByIdAndUpdate(sessionId, {
      paymentStatus: "refunded",
    });

    // Notify mentee
    const session = await Session.findById(sessionId).populate(
      "mentee",
      "email profile.fullName fullName",
    );

    const menteeName =
      session.mentee.profile?.fullName || session.mentee.fullName;
    const amountInRupees = (payment.amount / 100).toFixed(2);

    await sendEmail({
      to: session.mentee.email,
      subject: "💸 Refund Processed - MentorConnect",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #10B981;">💸 Refund Processed</h2>
          <p>Hi ${menteeName},</p>
          <p>A refund of <strong>₹${amountInRupees}</strong> has been initiated for your cancelled session.</p>
          
          <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Refund Amount:</strong> ₹${amountInRupees}</p>
            <p style="margin: 5px 0;"><strong>Reason:</strong> ${reason || "Session cancelled"}</p>
            <p style="margin: 5px 0;"><strong>Refund ID:</strong> ${refund.id}</p>
          </div>

          <p>The refund will be credited to your original payment method within 5-7 business days.</p>
        </div>
      `,
    });

    console.log("✅ Refund processed:", refund.id);

    res.json({
      success: true,
      message: "Refund processed successfully",
      refund: {
        id: refund.id,
        amount: payment.amount,
        status: "refunded",
      },
    });
  } catch (error) {
    console.error("❌ Refund error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Razorpay Webhook handler (optional, for production)
 * POST /api/payments/webhook
 */
export const handleWebhook = async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  // If webhook secret is configured, verify it
  if (secret) {
    const shasum = crypto.createHmac("sha256", secret);
    shasum.update(JSON.stringify(req.body));
    const digest = shasum.digest("hex");

    if (digest !== req.headers["x-razorpay-signature"]) {
      console.error("❌ Webhook signature verification failed");
      return res.status(400).json({ message: "Invalid webhook signature" });
    }
  }

  const event = req.body.event;
  const payload = req.body.payload;

  console.log("📩 Razorpay Webhook:", event);

  try {
    switch (event) {
      case "payment.captured": {
        const paymentEntity = payload.payment.entity;
        const orderId = paymentEntity.order_id;

        await Payment.findOneAndUpdate(
          { razorpayOrderId: orderId },
          {
            razorpayPaymentId: paymentEntity.id,
            status: "paid",
          },
        );
        console.log("✅ Webhook: Payment captured for order", orderId);
        break;
      }

      case "payment.failed": {
        const paymentEntity = payload.payment.entity;
        const orderId = paymentEntity.order_id;

        await Payment.findOneAndUpdate(
          { razorpayOrderId: orderId },
          {
            razorpayPaymentId: paymentEntity.id,
            status: "failed",
          },
        );
        console.log("❌ Webhook: Payment failed for order", orderId);
        break;
      }

      case "refund.created": {
        const refundEntity = payload.refund.entity;
        const paymentId = refundEntity.payment_id;

        await Payment.findOneAndUpdate(
          { razorpayPaymentId: paymentId },
          {
            refundId: refundEntity.id,
            refundAmount: refundEntity.amount,
            status: "refunded",
          },
        );
        console.log("✅ Webhook: Refund created for payment", paymentId);
        break;
      }

      default:
        console.log("ℹ️ Unhandled webhook event:", event);
    }

    res.json({ status: "ok" });
  } catch (error) {
    console.error("❌ Webhook handler error:", error);
    res.status(500).json({ message: "Webhook processing failed" });
  }
};
