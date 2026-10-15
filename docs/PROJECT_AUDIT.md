# BeachWise — Project Audit Report

**Project Name:** BeachWise — Interactive Beach Tourism and Safety Information Portal  
**Academic Reference:** Zeroth Review (2311CSC503R) — Sakthi Kothandam K (310624104286)  
**Date of Audit:** October 2026  
**Auditor:** Lead AI Full-Stack Engineer & Security Auditor  

---

## 1. Executive Summary

BeachWise is a full-stack MERN application (MongoDB, Express.js, React 19, Node.js) developed to centralize coastal tourism information and promote beach safety. The project has progressed beyond its initial prototype phase:
- A multi-route React frontend (`react-router-dom` v7) is present with custom CSS styling.
- An Express backend with Mongoose ODM connects to a remote MongoDB Atlas database (`beachwise.172dbpk.mongodb.net`).
- Five RESTful resource domains are implemented: Authentication, Beaches, Lost & Found, Complaints, and Events, along with an Admin aggregation endpoint.
- Existing records are stored in MongoDB (Users, Complaints, Events, Lost Items).

However, our audit revealed **critical defects, architectural anti-patterns, missing security controls, and gaps between the Zeroth Review presentation and actual code**. Most notably:
1. Ownership and identity handling in Lost & Found and Complaints has edge cases where missing/malformed `req.user` causes crashes (`Cannot read properties of undefined (reading 'id')`), and older database records lack `user` owner references.
2. The Lost & Found claim flow does not authenticate claimant identity or persist `claimedBy`, allowing anyone to claim without verification.
3. Public endpoints leak user contact information.
4. The user dashboard calculates metrics client-side using loose string comparisons (`item.contact === user.email`) instead of backend queries scoped to the authenticated user.
5. The Zeroth Review requirements for live safety scores, real-time weather/marine conditions, interactive map coordinates, AI trip planning, and smart admin analytics are either static mockups or missing.

---

## 2. System Architecture & Component Inventory

### 2.1 Backend Architecture (`/backend`)
- **Runtime:** Node.js CommonJS with Express 5.2.1, Mongoose 9.10.4, bcryptjs 3.0.3, jsonwebtoken 9.0.3, cors 2.8.6, dotenv 18.0.5, multer 2.4.0 (installed but unused).
- **Entry Point:** [`server.js`](file:///d:/Beach_Tourism-FSD/backend/server.js) mounts CORS, JSON body parser (10MB limit), and URL-encoded parser.
- **Database Connection:** [`config/db.js`](file:///d:/Beach_Tourism-FSD/backend/config/db.js) connects using `MONGO_URI`. Connected successfully to MongoDB Atlas.
- **Security Configuration:** Hardcoded credentials in [`config/.env`](file:///d:/Beach_Tourism-FSD/backend/config/.env).

#### Mongoose Schemas & Data Models:
1. **`User`** ([`models/User.js`](file:///d:/Beach_Tourism-FSD/backend/models/User.js)):
   - Fields: `name` (String), `email` (String, unique, lowercase), `password` (String, bcrypt hash), `role` (enum: `['user', 'admin']`, default: `'user'`).
2. **`LostItem`** ([`models/LostItem.js`](file:///d:/Beach_Tourism-FSD/backend/models/LostItem.js)):
   - Fields: `user` (ObjectId ref User, required), `title`, `description`, `type` (`['Lost', 'Found']`), `category`, `location`, `date`, `time`, `image`, `contact`, `status` (`['Active', 'Claimed', 'Resolved']`, default `'Active'`).
   - Missing fields: `claimedBy` (ObjectId ref User), `claimNotes`, `coordinates`, `resolvedAt`.
3. **`Complaint`** ([`models/Complaint.js`](file:///d:/Beach_Tourism-FSD/backend/models/Complaint.js)):
   - Fields: `user` (ObjectId ref User, required), `complaintId` (String, unique, e.g., `BW-timestamp-rand`), `beach`, `category`, `title`, `description`, `location`, `contact`, `image`, `status` (`['Pending', 'Under Review', 'Resolved', 'Rejected']`).
4. **`Event`** ([`models/Event.js`](file:///d:/Beach_Tourism-FSD/backend/models/Event.js)):
   - Fields: `title`, `description`, `beach`, `category`, `date`, `time`, `location`, `organizer`, `contact`, `image`, `registrationLink`, `status` (`['Upcoming', 'Completed', 'Cancelled']`).

#### API Routes & Middleware:
- **`authMiddleware.js`** ([`middleware/authMiddleware.js`](file:///d:/Beach_Tourism-FSD/backend/middleware/authMiddleware.js)): Extracts Bearer token, verifies JWT, sets `req.user = decoded` (where decoded is `{ id, role }`). Note: Does not set `req.user._id`, nor does it fetch fresh user record from DB.
- **`adminMiddleware.js`** ([`middleware/adminMiddleware.js`](file:///d:/Beach_Tourism-FSD/backend/middleware/adminMiddleware.js)): Checks `req.user?.role === 'admin'`.
- **Routes & Access Control:**
  - `POST /api/auth/register` (Public)
  - `POST /api/auth/login` (Public)
  - `GET /api/auth/me` (Protected - `protect`)
  - `GET /api/lost-items` (Public - returns all items including contact numbers)
  - `POST /api/lost-items` (Protected - `protect`)
  - `GET /api/lost-items/:id` (Public)
  - `PATCH /api/lost-items/:id/claim` (Protected - `protect`, but lacks authorization check)
  - `DELETE /api/lost-items/:id` (Protected - owner or admin, requires `status === 'Claimed'`)
  - `POST /api/complaints` (Protected - `protect`)
  - `GET /api/complaints/my` (Protected - returns complaints for `req.user.id`)
  - `GET /api/complaints` (Admin - `protect`, `admin`)
  - `GET /api/complaints/:id` (Protected - owner or admin)
  - `PATCH /api/complaints/:id/status` (Admin - `protect`, `admin`)
  - `GET /api/events` (Public)
  - `GET /api/events/:id` (Public)
  - `POST /api/events` (Admin - `protect`, `admin`)
  - `PATCH /api/events/:id` (Admin - `protect`, `admin`)
  - `DELETE /api/events/:id` (Admin - `protect`, `admin`)
  - `GET /api/admin/stats` (Admin - `protect`, `admin`)
  - `GET /api/admin/complaints` (Admin - `protect`, `admin`)
  - `GET /api/admin/lost-items` (Admin - `protect`, `admin`)

---

### 2.2 Frontend Architecture (`/frontend`)
- **Runtime:** React 19.2.8, React DOM, Vite 8.3.0, React Router v7.18.4.
- **Routing:** Configured in [`src/App.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/App.jsx) inside `<BrowserRouter>` wrapped with `<AuthProvider>`.
- **State Management:** [`context/AuthContext.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/context/AuthContext.jsx) manages `user`, `token`, `isAuthenticated`, checking `/api/auth/me` on mount.
- **Data Source for Beaches:** Static file [`src/data/beaches.js`](file:///d:/Beach_Tourism-FSD/frontend/src/data/beaches.js) containing over 11,500 lines of JSON/JS objects (derived from OpenStreetMap GeoJSON in `beach dataset.geojson`).
- **Pages:**
  - `Home.jsx` (`/`): Hero banner, featured beaches, safety preview.
  - `Beaches.jsx` (`/beaches`): Filterable beach cards (search text, activity, safety level).
  - `BeachDetails.jsx` (`/beach/:id`): Beach details, activities, emergency numbers, geolocation directions trigger.
  - `LostFound.jsx` (`/lost-found`): Searchable lost & found cards, submission modal, claim trigger.
  - `Complaint.jsx` (`/complaints`): Form to report issues.
  - `Events.jsx` (`/events`): Public events list with beach/category filter.
  - `Safety.jsx` (`/safety`): Static safety advice, warning flags, emergency numbers.
  - `Dashboard.jsx` (`/dashboard`): User dashboard displaying counts and recent complaints.
  - `AdminDashboard.jsx` (`/admin`): Admin console for stats, complaint status management, event creation.
  - `Login.jsx` (`/login`) & `Register.jsx` (`/register`): Authentication views.
  - `About.jsx` (`/about`): Incomplete unstyled placeholder.

---

## 3. Critical Bugs and Identified Deficiencies

### Bug 1: Missing / Inconsistent `req.user.id` Contract
- **Symptom:** Submitting Lost & Found reports fails or throws `req.user.id` is undefined.
- **Root Causes:**
  1. In [`authMiddleware.js`](file:///d:/Beach_Tourism-FSD/backend/middleware/authMiddleware.js), `req.user = decoded` sets only `{ id, role }`. Standard conventions often expect `req.user._id` or a Mongoose model instance.
  2. Legacy database records for `lostitems` in MongoDB lack the `user` field completely. Any controller logic referencing `lostItem.user.toString()` (e.g. `deleteLostItem`) crashes with `TypeError: Cannot read properties of undefined (reading 'toString')`.
  3. In `LostFound.jsx`, `handleSubmit` lacks an error `catch` block (only `try` and `finally`), causing silent or uncaught Promise rejections when authentication tokens are missing or invalid.

### Bug 2: Insecure Lost & Found Claim Flow
- **Issue:** `PATCH /api/lost-items/:id/claim` allows anyone with a token to flip an item's status to `"Claimed"`.
- **Vulnerabilities:**
  - No recording of who claimed the item (`claimedBy` is not stored).
  - No check preventing the creator from claiming their own item.
  - No claim notes, verification procedure, or dispute resolution.
  - A claimed item can be deleted only by the original reporter or admin, but if an unauthorized user claims it, the original reporter cannot unclaim it.

### Bug 3: Data Leakage in Lost & Found Public API
- `GET /api/lost-items` returns complete contact numbers and emails to unauthenticated callers.
- A public beach visitor should see item details, beach, category, date, and description, with contact info protected or intermediated.

### Bug 4: User Dashboard Client-Side Metric Corruption
- In [`Dashboard.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Dashboard.jsx#L50-L58):
  ```javascript
  const myLostItems = lostItems.filter(
    (item) => item.contact === user?.email || item.contact === user?.phone
  );
  const claimedItems = lostItems.filter(
    (item) => item.status === "Claimed"
  );
  ```
  - `user.phone` does not exist on the `User` schema.
  - `item.contact` is freeform text (phone or email).
  - `claimedItems` counts ALL claimed items on the platform, misrepresenting them as the user's claimed items.
  - There is no `GET /api/lost-items/my` endpoint on the backend.

### Bug 5: Client Route Authorization Bypass on Admin Route
- In [`App.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/App.jsx#L88-L94), `/admin` is wrapped only with `<ProtectedRoute>`, which checks `isAuthenticated`, not `user?.role === 'admin'`. Any registered standard user can navigate to `/admin`.

### Bug 6: Image Reference 404s
- [`beaches.js`](file:///d:/Beach_Tourism-FSD/frontend/src/data/beaches.js) references `/beaches/default-beach.jpg` thousands of times, but the actual file in `frontend/public/beaches/` is `default_beach.webp`. Every beach card triggers a 404 image load before failing over.

### Bug 7: Legacy DB Records with Null Owner in Complaints
- The complaint collection in MongoDB contains records where `user` is undefined (e.g. `BW-06748225`), causing `getComplaintById` to crash when calling `complaint.user.toString()`.

---

## 4. Security Audit & Vulnerabilities

| Vulnerability | Severity | Location | Impact |
| :--- | :--- | :--- | :--- |
| **Credential & Secret Exposure** | High | `backend/config/.env` | Production MongoDB Atlas credentials with raw password committed in repository. |
| **Missing Rate Limiting** | Medium | `backend/server.js` | No rate limiting on login, registration, or submission endpoints. |
| **Cross-User Lost Item Claiming** | High | `lostItemController.js` | Unrestricted claim endpoint without claimant validation. |
| **Client-Side Admin Route Guard** | Medium | `ProtectedRoute.jsx` | Non-admin users can access Admin UI (though backend calls 403). |
| **Missing Input Sanitization & Schema Validation** | Medium | All controllers | Manual `if (!title)` checks without Joi/Zod or strict sanitization against XSS. |
| **Private PII Exposure** | Medium | `lostItemController.js` | Full phone numbers returned in public `/api/lost-items` list. |
| **Unbounded Payload & Error Stacks** | Low | `server.js`, Controllers | Express 5 default error handlers leak raw `error.message`. |

---

## 5. Architectural Gap Analysis Against College Review (Zeroth Review)

1. **Centralized Beach Information:** Partially implemented with local static data (`beaches.js`), not backed by database or dynamic CMS.
2. **Interactive Map & Nearby Facilities:** Leaflet/Mapbox is completely missing; only an external Google Maps directions link exists.
3. **Live Weather & Sea Conditions:** Missing. Safety cards and beach safety levels are hardcoded strings.
4. **Emergency Services:** Static hardcoded Indian hotline numbers (112, 100, 108, 101); lacks location-specific beach patrol/lifeguard desk contacts.
5. **Dynamic Safety Score:** Completely missing (static labels: "Safe", "Moderate").
6. **AI Beach Trip Planner:** Completely missing.
7. **Smart Admin Analytics:** Elementary counts (`Complaint.countDocuments()`); lacks timeseries, resolution times, categories, and date filtering.
8. **Complaint Tracking:** Users cannot track progress or view administrator updates on `Complaint.jsx`.

---

## 6. Audit Conclusion & Next Actions

The codebase provides a solid prototype foundation, but requires immediate structural remediation in authentication/authorization contracts, database schema consistency, and core feature completion before advancing to new features (Safety Score, AI Planner, Smart Analytics).
