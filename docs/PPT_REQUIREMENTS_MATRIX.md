# BeachWise — Zeroth Review Requirements Traceability Matrix

**Document Reference:** Zeroth Review PPT (`docs/ZEROTH_REVIEW.pptx` / Presentation Slides)  
**Student:** Sakthi Kothandam K (310624104286) — Full Stack Development (2311CSC503R)  
**Status Key:**
- **Implemented and verified:** Code exists, functions end-to-end, tested against DB/API.
- **Implemented but not verified:** Code exists in frontend/backend but lacks test proof or data integration.
- **Partially implemented:** Code exists as UI mockup, static data, or incomplete API flow.
- **Missing:** Not present in codebase.
- **Broken:** Feature exists in code but fails to execute or crashes due to bugs/mismatches.

---

## Requirements Verification Matrix

| # | PPT Requirement | Presentation Scope | Current Implementation Status | Relevant Code Location | Verification Evidence & Technical Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Centralized Beach Information** | Core Objective | **Partially implemented** | [`frontend/src/data/beaches.js`](file:///d:/Beach_Tourism-FSD/frontend/src/data/beaches.js)<br>[`frontend/src/pages/Beaches.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Beaches.jsx) | Over 1,000 beach records exist in a static JS file, but are not backed by a MongoDB collection or dynamic API. |
| **2** | **Beach Discovery, Attractions & Activities** | Core Module | **Implemented but not verified** | [`frontend/src/pages/Beaches.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Beaches.jsx)<br>[`frontend/src/pages/BeachDetails.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/BeachDetails.jsx) | Search by name/location and filters for activity (Surfing, Swimming, etc.) work on client-side state. Image fallbacks fail over from invalid `/beaches/default-beach.jpg`. |
| **3** | **Weather & Sea Conditions** | Core Module | **Partially implemented** | [`frontend/src/pages/Safety.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Safety.jsx)<br>[`frontend/src/pages/BeachDetails.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/BeachDetails.jsx) | Static informational text and tips exist. No live weather API (e.g. OpenWeatherMap/Open-Meteo) or marine wave data is integrated. |
| **4** | **Safety Guidelines, Alerts & Advisories** | Core Module | **Partially implemented** | [`frontend/src/pages/Safety.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Safety.jsx) | General safety tips, color-coded flag definitions (Green, Yellow, Red), and swimming rules are rendered as static text. No dynamic admin alert broadcasts. |
| **5** | **Interactive Maps & Location Markers** | Core Module | **Partially implemented** | [`frontend/src/pages/BeachDetails.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/BeachDetails.jsx#L120-L188) | Browser Geolocation API is used to generate a Google Maps driving directions URL. No embedded interactive map (Leaflet / Mapbox / OpenStreetMap) showing nearby facilities. |
| **6** | **Emergency Service Access** | Core Module | **Implemented but not verified** | [`frontend/src/pages/BeachDetails.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/BeachDetails.jsx#L590)<br>[`frontend/src/pages/Safety.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Safety.jsx#L85) | Click-to-call links for National Emergency numbers (112, 100, 108, 101) are present and clickable. Local beach-specific lifeguard post contacts are not yet cataloged. |
| **7** | **Personalized Recommendations** | Future Scope / Brief Req | **Missing** | N/A | No user preference engine exists yet. Required as part of the new AI Beach Trip Planner module. |
| **8** | **Visitor Support & Travel Guidance** | Core Module | **Partially implemented** | [`frontend/src/pages/About.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/About.jsx)<br>[`frontend/src/pages/Events.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Events.jsx) | `About.jsx` is an unstyled placeholder. Events page shows community events, cleanups, and marathons from `/api/events`. |
| **9** | **User Login & Preference Handling** | System Workflow | **Implemented and verified** | [`backend/controllers/authController.js`](file:///d:/Beach_Tourism-FSD/backend/controllers/authController.js)<br>[`frontend/src/context/AuthContext.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/context/AuthContext.jsx) | Registration, bcrypt hashing, JWT issuance (7-day expiry), login, and `/api/auth/me` verified against MongoDB. Preferences model is not yet added. |
| **10** | **Alerts & Information Updates** | System Workflow | **Missing** | N/A | No push notification, socket broadcast, or dynamic banner system implemented. |
| **11A** | **Lost & Found Reporting System** | System Workflow | **Broken** | [`backend/controllers/lostItemController.js`](file:///d:/Beach_Tourism-FSD/backend/controllers/lostItemController.js)<br>[`frontend/src/pages/LostFound.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/LostFound.jsx) | `POST /api/lost-items` crashes when `req.user` identity is inconsistent or legacy unowned records are fetched. `handleSubmit` in frontend lacks catch handling. |
| **11B** | **Lost & Found Claim & Ownership** | System Workflow | **Broken** | [`backend/controllers/lostItemController.js`](file:///d:/Beach_Tourism-FSD/backend/controllers/lostItemController.js#L98)<br>[`frontend/src/pages/LostFound.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/LostFound.jsx#L290) | Claim operation does not record claimant ID (`claimedBy`), allows self-claiming, lacks authorization verification, and leaks contact details in public GET. |
| **11C** | **Complaint Reporting & Tracking** | System Workflow | **Partially implemented** | [`backend/controllers/complaintController.js`](file:///d:/Beach_Tourism-FSD/backend/controllers/complaintController.js)<br>[`frontend/src/pages/Complaint.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/Complaint.jsx) | Submission persists in MongoDB with generated `BW-...` ID. Admin can update status via API. However, frontend lacks a complaint tracking lookup view. |
| **12** | **MERN Architecture & Deployment** | Tech Stack | **Implemented but not verified** | [`backend/server.js`](file:///d:/Beach_Tourism-FSD/backend/server.js)<br>[`frontend/vite.config.js`](file:///d:/Beach_Tourism-FSD/frontend/vite.config.js) | Full-stack MERN is operational locally with Atlas MongoDB. Production deployment to Render and Vercel is not yet configured. |
| **13** | **AI-Powered Recommendations (Trip Planner)** | Future Scope / New Req | **Missing** | N/A | No AI integration or server-side prompt orchestrator currently implemented. |
| **14** | **Third-Party Integrations** | Future Scope | **Partially implemented** | Browser Geolocation API | HTML5 Geolocation integrated for Google Maps routing; external government and travel APIs not yet integrated. |
| **15** | **IoT Sensor Integration** | Future Scope | **Not applicable for web release** | N/A | Strictly defined as future research scope in PPT slide 9/11. |
| **16** | **Enhanced Hazard Detection / Live Safety Score** | Future Scope / New Req | **Missing** | N/A | Dynamic 0–100 Beach Safety Score algorithm with environmental factor weights is not yet implemented. |
| **17** | **Mobile Application & Notifications** | Future Scope | **Not applicable for web release** | N/A | Native Android/iOS application is designated for future scope. Web responsive layouts are implemented. |
| **18** | **Wider Beach Coverage & Multilingual** | Future Scope | **Partially implemented** | [`frontend/src/data/beaches.js`](file:///d:/Beach_Tourism-FSD/frontend/src/data/beaches.js) | Over 1,000 Indian coastal beaches are cataloged in dataset; multilingual i18n support is not yet added. |
| **19** | **Smart Admin Analytics** | Future Scope / New Req | **Partially implemented** | [`backend/controllers/adminController.js`](file:///d:/Beach_Tourism-FSD/backend/controllers/adminController.js)<br>[`frontend/src/pages/AdminDashboard.jsx`](file:///d:/Beach_Tourism-FSD/frontend/src/pages/AdminDashboard.jsx) | Basic counters exist (`complaints`, `lostItems`). Advanced trends, resolution duration, category breakdowns, and date filtering are missing. |
| **20** | **Sustainable Tourism & Carbon Footprint** | Future Scope | **Missing** | N/A | Educational principles mentioned in PPT slide 5/11; carbon calculator or eco-badge is not yet implemented. |

---

## Summary of Feature Counts

- **Implemented and verified:** 1 (Core Authentication)
- **Implemented but not verified:** 3 (Beach Discovery, Emergency numbers, MERN architecture)
- **Partially implemented:** 8 (Centralized data, Weather/Safety, Maps, Visitor support, Complaints, Third-party geo, Wide coverage, Basic admin stats)
- **Broken:** 2 (Lost & Found Submission, Lost & Found Claim & Ownership)
- **Missing:** 4 (Live Safety Score, AI Trip Planner, Advanced Analytics, Alert Broadcasts)
- **Future Scope / Excluded from Web Release:** 2 (IoT sensors, Native mobile app)
