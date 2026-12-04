import express from "express";
import {
  completeMentorProfile,
  searchMentors,
  getMentorProfile,
  getMyMentorProfile,
  updateMentorProfile,
  updateAvailability,
  toggleFollowMentor,
} from "../controllers/mentorController.js";
import { authorize, protect } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  completeMentorProfileSchema,
  updateMentorProfileSchema,
  updateAvailabilitySchema,
} from "../validations/mentorValidation.js";

const mentorRoutes = express.Router();

// Protected mentor routes
mentorRoutes.get(
  "/profile/me",
  protect,
  authorize("mentor"),
  getMyMentorProfile
);

// Public routes
mentorRoutes.get("/search", searchMentors);
mentorRoutes.get("/:id", getMentorProfile);

// Protected mentor routes
mentorRoutes.post(
  "/profile",
  protect,
  authorize("mentor"),
  validate(completeMentorProfileSchema),
  completeMentorProfile
);
mentorRoutes.put("/profile", protect, authorize("mentor"), validate(updateMentorProfileSchema), updateMentorProfile);
mentorRoutes.put(
  "/availability",
  protect,
  authorize("mentor"),
  validate(updateAvailabilitySchema),
  updateAvailability
);

mentorRoutes.post("/:id/follow", protect, authorize("mentee"), toggleFollowMentor);

export default mentorRoutes;
