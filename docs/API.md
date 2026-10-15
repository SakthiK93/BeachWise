# BeachWise — RESTful API Documentation

**Base URL:** `http://localhost:5000/api`

---

## 1. Authentication Endpoints (`/api/auth`)

### 1.1 Register User
- **Method:** `POST`
- **Route:** `/api/auth/register`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "secretpassword"
  }
  ```
- **Response (201 Created):**
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "user": {
      "id": "6ac...",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "user"
    }
  }
  ```

### 1.2 Login User
- **Method:** `POST`
- **Route:** `/api/auth/login`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "email": "jane@example.com",
    "password": "secretpassword"
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "user": {
      "id": "6ac...",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "user"
    }
  }
  ```

---

## 2. Dynamic Live Safety Score Endpoints (`/api/safety`)

### 2.1 Get Beach Safety Score
- **Method:** `GET`
- **Route:** `/api/safety/score/:beachId` (or `/api/safety/score?lat=...&lon=...`)
- **Access:** Public
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "beachId": 1,
      "beachName": "Perumpally",
      "score": 86,
      "rating": "Safe",
      "color": "#10b981",
      "flag": "Green Flag",
      "advisory": "Ocean conditions are calm and favorable...",
      "metrics": {
        "waveHeight": 0.8,
        "wavePeriod": 8,
        "windSpeed": 14.0,
        "temperature": 29.5,
        "weatherText": "Clear Sky"
      },
      "breakdown": [
        { "factor": "Wave Swell", "penalty": 2 },
        { "factor": "Wind Velocity", "penalty": 7 }
      ],
      "dataSource": "Live Open-Meteo Marine API"
    }
  }
  ```

### 2.2 Get National Coastal Safety Overview
- **Method:** `GET`
- **Route:** `/api/safety/overview`
- **Access:** Public
- **Response (200 OK):** Array of safety metrics for prominent coastal monitoring hubs across India.

---

## 3. AI Beach Trip Planner Endpoints (`/api/ai`)

### 3.1 Plan Custom Coastal Trip
- **Method:** `POST`
- **Route:** `/api/ai/plan-trip`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "destination": "Goa",
    "duration": "2 Days",
    "budget": "Moderate / Comfort",
    "travelGroup": "Friends",
    "interests": ["Surfing & Watersports", "Relaxation & Sunsets"],
    "season": "Winter Peak Season"
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "message": "AI Coastal Itinerary generated successfully",
    "data": {
      "destination": "Goa Coastline",
      "duration": "2 Days",
      "estimatedBudget": {
        "totalRange": "₹4,230 – ₹5,405",
        "perPersonPerDay": "₹2,115"
      },
      "itinerary": [
        {
          "day": 1,
          "title": "Day 1: Coastal Discovery at Arossim Beach",
          "slots": [
            {
              "period": "Morning",
              "time": "07:30 AM – 11:30 AM",
              "title": "Watersports Session: Paddleboarding / Surfing Lesson",
              "safetyNote": "Peak UV index starts at 11 AM..."
            }
          ]
        }
      ]
    }
  }
  ```

---

## 4. Lost & Found Endpoints (`/api/lost-items`)

- `GET /api/lost-items` — Retrieve public feed (contacts sanitized).
- `GET /api/lost-items/my` — Retrieve items reported by authenticated user.
- `POST /api/lost-items` — Create new lost or found item report (Protected).
- `PATCH /api/lost-items/:id/claim` — Claim item (Protected; self-claim blocked with 400).
- `PATCH /api/lost-items/:id/resolve` — Mark item resolved (Protected; Owner or Admin only).
- `DELETE /api/lost-items/:id` — Delete item report (Protected; Owner or Admin only).

---

## 5. Complaints Endpoints (`/api/complaints`)

- `GET /api/complaints` — Retrieve complaints list.
- `GET /api/complaints/my` — Retrieve complaints submitted by authenticated user.
- `GET /api/complaints/track/:complaintId` — Public tracking of specific complaint status.
- `POST /api/complaints` — Submit a grievance report (Protected).
- `PATCH /api/complaints/:id/status` — Update complaint status (Protected; Admin only).

---

## 6. Admin Analytics & Management Endpoints (`/api/admin`)

- `GET /api/admin/stats` — Overall KPI metrics counts.
- `GET /api/admin/analytics?range=7d|30d|all` — Real-time MongoDB aggregation pipelines for categories, status triage, resolution times, recovery rates, and user registration timeline.
- `GET /api/admin/complaints` — Comprehensive complaint management view.
- `GET /api/admin/lost-items` — Comprehensive lost & found audit view.
