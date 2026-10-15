# BeachWise — Prioritized Implementation Plan

**Project:** Interactive Beach Tourism and Safety Information Portal  
**Strategy:** Security-First, Phased Engineering  
**Version:** 1.0 (Post-Audit)  

---

## Roadmap Overview

```
Phase 1: Audit & Baseline (Completed)
   │
Phase 2: Critical Correctness & Security Fixes (P0 - Immediate)
   │
Phase 3: Existing Core Feature Completion (P1)
   │
Phase 4: Design System & UI/UX Polish Across All Pages (P1)
   │
Phase 5: High-Value New Features (P2 - Safety Score, AI Planner, Analytics)
   │
Phase 6: End-to-End Testing & Comprehensive Documentation (P2)
   │
Phase 7: Production Deployment Readiness (P3)
```

---

## Phase 2: Critical Correctness and Security (Priority 0)

### 2.1 Standardize Authentication & User Identity Contract
- **Objective:** Eliminate the `req.user.id` crashes and guarantee consistent identity availability across all controllers.
- **Backend Tasks:**
  1. Update [`backend/middleware/authMiddleware.js`](file:///d:/Beach_Tourism-FSD/backend/middleware/authMiddleware.js):
     - Safely verify JWT.
     - Standardize user payload: attach both `req.user.id` and `req.user._id`, along with `req.user.role`.
     - Optionally populate user object from DB to ensure validity of deactivated/deleted accounts.
  2. Database Data Migration / Normalization Script:
     - Scan existing `lostitems` and `complaints` collections for documents missing `user` field.
     - Associate unassigned legacy records with the admin user (`Sakthi K`, `6ac228b99326ac95aabb912c`) or mark as system-owned so `item.user.toString()` never throws `TypeError`.
  3. Update [`frontend/src/context/AuthContext.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/context/AuthContext.jsx) to ensure seamless token lifecycle and logout on 401.

### 2.2 Fix Lost & Found Submission Flow
- **Objective:** Robust report submission with comprehensive validation, error handling, and page refresh persistence.
- **Backend Tasks:**
  1. [`backend/controllers/lostItemController.js`](file:///d:/Beach_Tourism-FSD/backend/controllers/lostItemController.js):
     - Enforce input validation (title, description, category, beach/location, date, contact).
     - Save owner `user: req.user.id`.
     - Add coordinate support (`coordinates: { latitude, longitude }`) for map integration.
     - Return standardized `{ success: true, message, data }`.
- **Frontend Tasks:**
  1. [`frontend/src/pages/LostFound.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/LostFound.jsx):
     - Add a proper `catch` block to `handleSubmit` with inline feedback.
     - Prevent double submission by disabling the submit button while `submitting === true`.
     - Ensure newly created item prepends to local state and persists upon page refresh.
     - Integrate browser Geolocation API button in submission form to pinpoint exact beach coordinates.

### 2.3 Secure Claim Flow & Ownership Rules
- **Objective:** Eliminate unauthorized claiming, self-claiming, and accidental report deletion.
- **Backend Tasks:**
  1. Update [`backend/models/LostItem.js`](file:///d:/Beach_Tourism-FSD/backend/models/LostItem.js):
     - Add `claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }`.
     - Add `claimNotes: String`, `claimedAt: Date`.
  2. Update [`claimLostItem`](file:///d:/Beach_Tourism-FSD/backend/controllers/lostItemController.js#L98):
     - Require authentication.
     - Rule: Prevent the item owner from claiming their own item (`if (lostItem.user.toString() === req.user.id) return 400`).
     - Rule: Prevent claiming already claimed or resolved items.
     - Save `claimedBy: req.user.id` and update status to `'Claimed'`.
  3. Add `GET /api/lost-items/my` endpoint so users can retrieve their own reported items securely.
  4. Sanitize public `GET /api/lost-items`: Mask or protect sensitive contact numbers from unauthenticated users.

### 2.4 Secure Admin Routes & Dashboard Access
- **Frontend Tasks:**
  1. Enhance [`ProtectedRoute.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/components/ProtectedRoute.jsx) to support `adminOnly` prop.
  2. Route non-admin users away from `/admin` to prevent unauthorized dashboard rendering.

---

## Phase 3: Existing Core Feature Completion (Priority 1)

### 3.1 Beach Discovery & Details Optimization
1. Fix 404 image paths in [`frontend/src/data/beaches.js`](file:///d:/Beach_Tourism-FSD/frontend/src/data/beaches.js) by replacing broken `/beaches/default-beach.jpg` with `/beaches/default_beach.webp` or respective curated images.
2. In [`BeachDetails.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/BeachDetails.jsx):
   - Embed an interactive OpenStreetMap / Leaflet map directly on the page showing the beach marker.
   - Display nearby facilities (parking, restrooms, lifeguards, first aid).
   - Display reliable coordinates and direct route navigation.

### 3.2 Complaint Tracking System
1. In [`backend/routes/complaintRoutes.js`](file:///d:/Beach_Tourism-FSD/backend/routes/complaintRoutes.js), add a public/authenticated tracking endpoint `GET /api/complaints/track/:complaintId`.
2. In [`frontend/src/pages/Complaint.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Complaint.jsx):
   - Add a "Track Existing Complaint" tab where visitors can input their Complaint ID (e.g. `BW-...`) to view live status (`Pending`, `Under Review`, `Resolved`, `Rejected`) and timeline.

### 3.3 User Dashboard Dynamic Data Binding
1. Remove all client-side string comparisons (`item.contact === user.email`).
2. Connect `Dashboard.jsx` to:
   - `GET /api/complaints/my` (already exists).
   - `GET /api/lost-items/my` (new endpoint).
   - Show actual user-specific counts, submission timestamps, and claim status.

### 3.4 Events Management
1. Verify event creation, editing, status change (`Upcoming`, `Completed`, `Cancelled`), and deletion by admins.
2. Ensure regular users can view events and click registration links without API modification privileges.

---

## Phase 4: UI/UX Refinement (Priority 1)

1. **Design System & Coastal Theme:**
   - Establish consistent CSS variables for colors, typography, elevations, and radii.
   - Fix responsive navbar on mobile: Add a clean hamburger drawer menu.
2. **Page-by-Page Polish:**
   - `Home.jsx`: Refined hero typography, dynamic featured beach cards, live safety ticker.
   - `Beaches.jsx`: Sticky filter bar, card hover elevation, clear empty states.
   - `BeachDetails.jsx`: Hero banner with photo gallery, tabbed specs, interactive map.
   - `LostFound.jsx`: Modern card grid, category badges, location tags, responsive modal.
   - `Complaint.jsx`: Intuitive step-form with tracking tab and status badges.
   - `About.jsx`: Transform from raw unstyled text into an engaging project story & safety mission view.
   - `Dashboard.jsx` & `AdminDashboard.jsx`: Modern KPI metric cards, clear tables, and action buttons.

---

## Phase 5: New High-Value Features (Priority 2)

### 5.1 Dynamic Beach Safety Score (0–100 Scale)
- **Algorithm Design:**
  - Factors: Wind speed (0–25 pts), Wave height/swell (0–35 pts), Precipitation/Thunderstorm (0–20 pts), Official beach warnings/flags (0–20 pts).
  - High risk conditions (storm alert, red flag) override the score to < 30 ("High Risk").
  - Clear breakdown modal: Wind, Wave, Weather, Flag condition.
- **Backend API Integration:**
  - `GET /api/safety/score/:beachId` (fetches marine & weather data from Open-Meteo / OpenWeatherMap marine API with 30-minute caching to protect rate limits).
  - Graceful transparent fallback when live data is unavailable.

### 5.2 AI Beach Trip Planner
- **Overview:** Personalized itinerary generator based on user preferences.
- **Inputs:** Destination beach, travel date/duration, budget level, traveller group (Solo, Family, Friends), activity interests (Surfing, Relaxation, Sightseeing, Food), accessibility needs.
- **Backend Engine:**
  - `POST /api/ai/plan-trip`: Uses server-side AI model (or rule-based fallback if no external key configured) to generate day-wise schedules, safety advisories, and estimated budgets.
  - Returns structured JSON with time slots, activities, beach locations, and emergency contacts.
- **Frontend UI:**
  - Dedicated interactive planner view with form inputs, itinerary preview cards, and PDF/print download.

### 5.3 Smart Admin Analytics Dashboard
- **Backend Aggregation (`backend/controllers/adminController.js`):**
  - Registration growth over time (MongoDB `$group` by day/month).
  - Complaints breakdown by category and status.
  - Average complaint resolution duration (difference between `createdAt` and `updatedAt` for resolved items).
  - Lost & Found item recovery rate (Active vs Claimed vs Resolved).
- **Frontend UI (`frontend/src/pages/AdminDashboard.jsx`):**
  - Summary KPI cards.
  - Visual charts (CSS / lightweight SVG charts) for trends and category distribution.
  - Date range selector (Last 7 Days, Last 30 Days, All Time).

---

## Phase 6 & 7: Testing, Documentation & Deployment (Priority 2/3)

1. **Automated Backend & Frontend Testing:**
   - Auth unit tests (registration, login, invalid tokens, role guards).
   - Resource tests (Lost & Found creation, claim permission checks, complaints tracking).
   - E2E User Journey and Admin Journey verification.
2. **Project Documentation:**
   - Complete `README.md`, `docs/ARCHITECTURE.md`, `docs/API.md`, `docs/DATABASE_DESIGN.md`, `docs/TEST_PLAN.md`, `docs/DEPLOYMENT.md`.
3. **Deployment Readiness:**
   - Environment variables documentation.
   - CORS & security header hardening.
   - Vercel (Frontend) and Render (Backend) configuration files.
