import express from 'express';
import { submitReview, getMentorReviews, getMyReviews } from '../controllers/reviewController.js';
import { protect } from '../middlewares/auth.js';


const reviewRoutes = express.Router();

reviewRoutes.post('/', protect, submitReview);
reviewRoutes.get('/mentor/:mentorId', getMentorReviews);
reviewRoutes.get('/my', protect, getMyReviews);

export default reviewRoutes;