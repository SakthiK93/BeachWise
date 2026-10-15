# BeachWise — Interactive Beach Tourism and Safety Information Portal

[![MERN Stack](https://img.shields.io/badge/Stack-MERN-00ed64.svg)](https://mongodb.com)
[![Node.js](https://img.shields.io/badge/Node.js-v24-339933.svg)](https://nodejs.org)
[![Express.js](https://img.shields.io/badge/Express-v5-000000.svg)](https://expressjs.com)
[![React](https://img.shields.io/badge/React-v19-61dafb.svg)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-v8-646cff.svg)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **Course:** Full Stack Development (2311CSC503R)  
> **Student:** Sakthi Kothandam K  
> **Register Number:** 310624104286  
> **Review:** Zeroth Review to Final Review Implementation  

---

## 🌊 1. Project Overview

**BeachWise** is a comprehensive, production-ready Full Stack Web Application engineered to revolutionize coastal tourism and beachgoer safety across India. The portal aggregates over 500+ Indian beaches, provides real-time marine wave and weather safety scoring, an AI-driven personalized coastal itinerary planner, an auditable community Lost & Found recovery pipeline, a public complaint grievance tracking system, and an intelligent administration analytics dashboard.

---

## 🌟 2. Key Highlights & New High-Value Features

### 🟢 1. Dynamic Live Beach Safety Score (0–100 Scale)
- **Live Telemetry:** Connects seamlessly to Open-Meteo Marine & Forecast API (no paid API key required).
- **Comprehensive Physics Algorithm:** Evaluates Wave Height (up to 35 pts penalty), Wind Velocity (up to 25 pts), Precipitation/Thunderstorms (up to 20 pts), and Warning Flags (up to 20 pts).
- **Dynamic Risk Categorization:**
  - `80 – 100`: **Safe to Swim** (Green Flag) — Calm swell, favorable breezes.
  - `55 – 79`: **Caution Advised** (Yellow Flag) — Moderate chop, supervise children.
  - `0 – 54`: **High Risk / Danger** (Red Flag) — Strong rip currents; swimming prohibited.
- **In-Memory Caching:** 30-minute server cache prevents third-party rate limits.
- **Resilient Fallback:** Offline deterministic coastal model ensures 100% demo uptime.

### 🤖 2. AI Beach Trip Planner
- **Personalized Itineraries:** Inputs destination, duration (1–4 days), budget tier (Budget Backpacking, Comfort, Luxury), travel group (Solo, Couple, Family, Friends), and activity preferences.
- **Day-by-Day Schedules:** Morning, Afternoon, Sunset, and Evening slots with real cataloged beaches, estimated costs in ₹, safety advisories, and local pro-tips.
- **Budget Breakdown:** Itemized estimates for accommodation, dining, water sports, and local transit.
- **Print / PDF Ready:** Clean browser print stylesheet for travelers on the go.

### 📊 3. Smart Admin Analytics Dashboard
- **MongoDB Aggregation Pipelines:** Real-time data grouping and computation.
- **Resolution Velocity:** Calculates the average duration from complaint submission to resolution in hours.
- **Recovery Funnel:** Tracks Lost & Found lifecycle: `Reported` ➔ `Claimed` ➔ `Resolved`.
- **Category & Status Breakdowns:** Interactive progress meters and status pipelines.
- **Date Range Filters:** Filter analytics across All Time, Last 30 Days, or Last 7 Days.

---

## 🏗️ 3. Technology Stack

| Layer | Technologies Used |
|---|---|
| **Frontend** | React 19, Vite 8, React Router DOM 7, Modern CSS3 with Variables |
| **Backend** | Node.js (v24), Express.js 5, JSON Web Tokens (JWT), Bcrypt.js |
| **Database** | MongoDB Atlas, Mongoose 9 ODM |
| **External APIs** | Open-Meteo Marine API, Open-Meteo Weather Forecast, OpenStreetMap |
| **Security** | Role-Based Access Control (RBAC), JWT authentication, Bcrypt password hashing |

---

## 🚀 4. Getting Started & Installation

### Prerequisites
- Node.js (v18.x or v20+ recommended)
- MongoDB Atlas URI or local MongoDB instance

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-repo/Beach_Tourism-FSD.git
cd Beach_Tourism-FSD
```

### Step 2: Backend Setup
```bash
cd backend
npm install
```

Create `backend/config/.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

Start backend:
```bash
# Production mode
npm start

# Development mode (nodemon)
npm run dev
```

### Step 3: Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🧪 5. Testing & Verification

BeachWise includes automated end-to-end integration test runners:

```bash
# Run comprehensive 7-point integration test suite
node backend/tests/runAllTests.js

# Run frontend ESLint check (0 errors, 0 warnings guaranteed)
cd frontend
npm run lint

# Run production Vite build
npm run build
```

---

## 🛡️ 6. Security & Authorization Contract

- **User Identity Normalization:** `authMiddleware` attaches both `req.user.id` and `req.user._id`, safely rejecting corrupted tokens (`"null"`, `"undefined"`).
- **Self-Claim Prevention:** Owners cannot claim their own lost items (`400 Bad Request`).
- **Owner & Admin Authorization:** Only item owners or administrators can resolve or delete records.
- **Protected Admin Routes:** Client-side `<ProtectedRoute adminOnly={true}>` and server-side `adminMiddleware` reject unauthorized viewers.
- **Public Complaint Tracking:** Anyone with a valid Complaint ID (`BW-...`) can inspect status without exposing other users' private details.

---

## 📚 7. Project Documentation Index

- [`docs/PROJECT_AUDIT.md`](docs/PROJECT_AUDIT.md) — Comprehensive architectural and vulnerability audit.
- [`docs/PPT_REQUIREMENTS_MATRIX.md`](docs/PPT_REQUIREMENTS_MATRIX.md) — 20-point mapping to Zeroth Review presentation.
- [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) — Phased development roadmap.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Architectural diagrams, data flow, and layers.
- [`docs/API.md`](docs/API.md) — RESTful API endpoint specifications.
- [`docs/DATABASE_DESIGN.md`](docs/DATABASE_DESIGN.md) — MongoDB schemas, models, and indexing.
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — Production deployment instructions (Vercel + Render).
