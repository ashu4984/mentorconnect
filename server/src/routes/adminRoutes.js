import express from 'express';
import {
  getPendingMentors,
  approveMentor,
  rejectMentor,
  getAnalytics,
  getAnalyticsReport,
  getAllUsers,
  getAllSessions,
  updateUserStatus,
} from '../controllers/adminController.js';
import { authorize, protect } from '../middlewares/auth.js';


const adminRoutes = express.Router();

adminRoutes.use(protect, authorize('admin'));
adminRoutes.get('/mentors/pending', getPendingMentors);
adminRoutes.post('/mentors/:id/approve', approveMentor);
adminRoutes.post('/mentors/:id/reject', rejectMentor);
adminRoutes.get('/analytics', getAnalytics);
adminRoutes.get('/analytics/report', getAnalyticsReport);
adminRoutes.get('/users', getAllUsers);
adminRoutes.get('/sessions', getAllSessions);
adminRoutes.put('/users/:id/status', updateUserStatus);

export default adminRoutes;