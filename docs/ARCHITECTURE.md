# BeachWise — System Architecture Specification

## 1. High-Level Architectural Diagram

```mermaid
flowchart TD
    Client["Browser / Single Page Application (React 19 + Vite)"]
    
    subgraph Frontend["Frontend Layer (Port 5173)"]
        UI["UI Pages: Home, Beaches, Safety, Planner, Lost & Found, Complaints, Admin"]
        AuthContext["Auth Context (JWT Lifecycle & User State)"]
        Router["React Router DOM 7 (Protected & Role Guards)"]
    end
    
    subgraph Backend["Backend API (Port 5000 / Express 5)"]
        AuthMiddleware["Auth Middleware (JWT Verify, Identity Normalizer)"]
        AdminMiddleware["Admin Middleware (Role Guard)"]
        
        subgraph Controllers["API Controllers"]
            AuthController["authController"]
            LostController["lostItemController"]
            ComplaintController["complaintController"]
            SafetyController["safetyController"]
            AIPlannerController["aiPlannerController"]
            AdminController["adminController"]
            EventController["eventController"]
        end
        
        SafetyCache["In-Memory Cache (30 min TTL)"]
    end
    
    subgraph Database["Data Layer"]
        MongoDB[("MongoDB Atlas Cloud Cluster")]
    end
    
    subgraph External["External Telemetry Services"]
        OpenMeteo["Open-Meteo Marine & Forecast API (Free)"]
        OpenStreetMap["OpenStreetMap Tiles & Iframe Embed"]
    end
    
    Client --> Router
    Router --> UI
    UI --> AuthContext
    UI -->|REST Calls / Bearer Tokens| Backend
    Backend --> AuthMiddleware
    AuthMiddleware --> Controllers
    Controllers --> MongoDB
    SafetyController <--> SafetyCache
    SafetyController -->|HTTP GET| OpenMeteo
    UI -->|Embed View| OpenStreetMap
```

## 2. Layered Architecture Breakdown

### 2.1 Presentation Layer (Frontend)
- **Framework:** React 19 bootstrapped with Vite 8.
- **Routing:** React Router v7 with declarative route definitions.
- **State Management:** React Context API (`AuthContext`) handling token storage, role identification, and reactive logout.
- **Responsive Coastal Design System:** Custom responsive CSS grid and flexbox components adhering to coastal aesthetics (Deep Ocean Blue `#083b5c`, Marine Teal `#0f766e`, Sandy Gold `#f59e0b`).
- **Progressive Rendering:** 24-beach progressive slicing for instantaneous 60 FPS scrolling over 500+ records.

### 2.2 Application & Business Logic Layer (Backend)
- **Runtime:** Node.js v24 with CommonJS modular architecture.
- **Web Framework:** Express.js 5.
- **Authentication & Authorization:**
  - Stateless JSON Web Tokens (JWT) signed with SHA-256 HMAC.
  - Layered middleware pattern (`protect` -> `admin`).
- **Dynamic Safety Scoring Engine:**
  - Evaluates ocean physics: wave heights, swell periods, wind velocity, precipitation, and warning flags.
  - In-memory 30-minute caching prevents external rate limits.
  - Deterministic coastal model fallback for offline/isolated demo execution.
- **AI Coastal Trip Planner Engine:**
  - Rule-based algorithmic matching of authentic regional beaches from catalog, budget constraints, travel companions, and activities.

### 2.3 Persistence Layer (Database)
- **Database:** MongoDB Atlas (M0/Shared or Dedicated Cluster).
- **ODM:** Mongoose 9 with strict schemas, timestamps, and indexes.
- **Normalization:** Relational references between collections:
  - `LostItem.user` -> `User._id`
  - `LostItem.claimedBy` -> `User._id`
  - `Complaint.user` -> `User._id`
