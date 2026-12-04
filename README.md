# MentorConnect — Development & Audit Guide

Welcome to the modernized version of MentorConnect. This project has undergone a full security audit and UI overhaul to the **"SereneMentor"** design system.

## 🚀 Quick Start

### 1. Backend Setup
1. `cd server`
2. `npm install`
3. Update `.env` with your dedicated MongoDB URI if different.
4. `npm run dev`

### 2. Frontend Setup
1. `cd client`
2. `npm install`
3. Check `client/src/lib/api/axios.js` to ensure `baseURL` points to `http://localhost:5000/api`.
4. `npm run dev`

---

## 🧪 Testing Credentials

To test the full flow of the application, use the following pre-configured roles:

### 👤 Mentee (Student)
- **Email:** `mentee@test.com`
- **Password:** `password123`
- **Actions:** Browse mentors, request sessions, view dashboard.

### 🎓 Mentor (Verified)
- **Email:** `mentor@test.com`
- **Password:** `password123`
- **Actions:** Manage availability, confirm/reject sessions, update profile, join Zoom calls.

### 🛡️ Admin (Management)
- **Security Update:** Direct registration for "Admin" is now restricted for security. 
- **Setup:** To create an admin, register as a `mentee` and manually update the `role` field to `admin` in your MongoDB collection.
- **Actions:** Verify mentors, view platform analytics, manage user statuses.

---

## 🔧 Critical Audit & Fixes Applied

We performed a deep-dive audit and implemented the following improvements:

### 🔒 Security Hardening
- **JWT Protection:** Strengthened `JWT_SECRET` to a 64-character random key to prevent token forgery.
- **Admin Lockdown:** Blocked `POST /register` from accepting `role: "admin"` directly. Admin accounts must now be elevated by existing admins or DB access.
- **Data Leak Prevention:** Search results now strictly filter for `isApproved: true`, ensuring unverified mentors don't appear in the marketplace.

### 🛠️ API & Routing Fixes
- **Parity Sync:** Added 8+ missing server endpoints that the client was calling (Review history, Admin session management, etc.).
- **Route Conflicts:** Fixed mentor profile route ordering where dynamic IDs were catching static profile requests.
- **Path Cleanup:** Corrected `cancelBooking` API path to point to the authorized `/cancel` endpoint.

### 💎 UI Modernization (SereneMentor)
- **Glassmorphic Design:** Standardized all pages on a premium, high-fidelity aesthetic using pastel gradients, frosted glass cards, and Bento grid layouts.
- **Feedback Loops:** Created beautiful placeholder modules for "Revenue" and "Messaging" to replace broken dead links.
- **Global Fallback:** All non-functional "Resources" or "Terms" links now route to a professional `Coming Soon` page rather than reloading the app.

## 📁 Technical Schema Updates
- **`hourlyRate`**: Added to the User schema to support the upcoming Payment integration.
- **`isApproved`**: Now strictly enforced across all marketplace query logic.

---

**Happy Mentoring!**  
*The Sanctuary is now secure and optimized.*
