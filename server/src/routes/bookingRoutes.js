import express from "express";
import {
  bookSession,
  getUserSessions,
  completeSession,
  confirmSession,
  rejectSession,
  cancelSession,
  getSessionById,
} from "../controllers/bookingController.js";
import { authorize, protect } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  bookSessionSchema,
  cancelSessionSchema,
  rejectSessionSchema,
} from "../validations/bookingValidation.js";

const bookingRoutes = express.Router();

bookingRoutes.use(protect);
bookingRoutes.post("/", authorize("mentee"), validate(bookSessionSchema), bookSession);
bookingRoutes.get("/my", getUserSessions);
bookingRoutes.get("/:bookingId", getSessionById);
bookingRoutes.post("/:sessionId/complete", completeSession);

// Mentor-only routes
bookingRoutes.post("/:sessionId/confirm", authorize("mentor"), confirmSession);
bookingRoutes.post("/:sessionId/reject", authorize("mentor"), validate(rejectSessionSchema), rejectSession);

// Cancel route (both mentor and mentee)
bookingRoutes.delete("/:sessionId/cancel", validate(cancelSessionSchema), cancelSession);

export default bookingRoutes;
