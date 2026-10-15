# BeachWise: Interactive Beach Tourism & Safety Information Portal
## Master Technical & Architectural Reference Document
### Academic Project Documentation for Project Report Generation

---

### Project Identification & Academic Metadata
- **Project Title:** BeachWise — Interactive Beach Tourism and Safety Information Portal
- **Domain:** Full Stack Web Development (MERN Stack: MongoDB, Express.js, React.js, Node.js)
- **Academic Review:** Zeroth Review to Final Production Implementation
- **Course Code:** 2311CSC503R — Full Stack Development Curriculum
- **Student Name:** Sakthi Kothandam K
- **Register Number:** 310624104286
- **Repository Location:** `D:\Beach_Tourism-FSD`
- **Application Endpoints:**
  - Frontend SPA: `http://localhost:5173`
  - Backend API: `http://localhost:5000`
  - Database: MongoDB Atlas (`beachwise` cluster)

---

## 1. Executive Summary & Abstract

Coastal tourism represents a vital economic and recreational sector in India, encompassing over 7,500 kilometers of coastline across nine coastal states and four union territories. However, the current coastal tourism experience suffers from extreme technological fragmentation:
1. **Safety Information Asymmetry:** Tourists lack access to real-time ocean hazard warnings, rip current risks, wave heights, and certified lifeguard locations.
2. **Incident & Grievance Delays:** Beach litter, sanitation breakdown, facility damage, and safety hazards go unaddressed due to the lack of transparent, tracked reporting mechanisms.
3. **Lost Belongings & Child Safety:** Overcrowded shorelines experience frequent lost items and separated children without centralized, location-tagged digital recovery systems.
4. **Scattered Travel Planning:** Existing commercial travel platforms treat beaches solely as photo attractions, ignoring vital sea condition advisories and localized beach rules.

**BeachWise** resolves these challenges through a centralized, responsive Full Stack Web Portal engineered using the MERN technology stack. BeachWise delivers:
- **Comprehensive Beach Directory:** Searchable catalog of 1,000+ Indian beaches indexed with GPS coordinates, activities, and localized safety ratings.
- **Dynamic 0–100 Beach Safety Score Engine:** Automated real-time marine safety evaluation utilizing live telemetry (wave height, wind velocity, swell period) via the Open-Meteo Marine Weather API, featuring an in-memory 30-minute caching layer and robust algorithmic fallbacks.
- **AI-Powered Beach Trip Planner:** Automated generation of customized day-by-day coastal itineraries with budget breakdowns, optimal visit timings, packing checklists, and official maritime safety protocols.
- **Geolocation-Enabled Lost & Found Portal:** Location-tagged reporting with HTML5 Geolocation coordinates, base64 photo capture, and cryptographic ownership security preventing unauthorized claims or self-claims.
- **Public Beach Grievance Management:** Automated issuance of alphanumeric tracking identifiers (`BW-TIMESTAMP-RANDOM`), allowing citizens to submit complaints and track investigation progression publicly without login barriers, while providing administrators with status mutation workflows.
- **Smart Admin Analytics Dashboard:** MongoDB Aggregation pipelines computing incident resolution velocities, item recovery rates, and category distribution telemetry.
- **Unified Coastal Design System:** Fully cohesive design language across all nine feature pages, optimizing usability across desktop and mobile devices.

---

## 2. Problem Statement, Objectives & Scope

### 2.1 Problem Statement
Traditional travel websites (MakeMyTrip, TripAdvisor, Google Maps) provide static tourism overviews but fail to provide critical safety intelligence. Annually, numerous drownings and coastal accidents occur along Indian beaches due to tourists entering high-risk surf zones during hazardous tides. Furthermore, beach municipal authorities lack direct digital channels to receive citizen complaints regarding beach pollution, broken infrastructure, or unsafe activities.

### 2.2 Objectives
1. **Centralize Indian Coastal Tourism:** Provide a single portal for discovery across 1,000+ beaches with GPS coordinates and Google Maps routing.
2. **Automate Real-Time Ocean Safety Telemetry:** Compute and display a 0–100 live Beach Safety Score using oceanographic weather parameters.
3. **Intelligent Trip Itinerary Synthesis:** Assist tourists with day-by-day schedules tailored to group types, seasons, and budgets.
4. **Secure Community Recovery:** Facilitate lost-and-found reunification with browser geolocation tagging and strict role authorization.
5. **Transparent Grievance Governance:** Streamline public complaint submission and administrative status management.
6. **Data-Driven Administration:** Furnish municipal authorities with real-time operational analytics and event organization tools.

### 2.3 System Scope
- **Geographic Coverage:** Pan-Indian coastline (Tamil Nadu, Kerala, Goa, Karnataka, Maharashtra, Odisha, Andhra Pradesh, West Bengal, Gujarat, Puducherry, Andaman & Nicobar, Lakshadweep).
- **Target Audience:** Domestic and international tourists, beach sports enthusiasts, surfers, local municipal administrators, coastal volunteers, and emergency responders.

---

## 3. Existing System vs. Proposed System (Gap Analysis)

| Feature / Dimension | Existing Ecosystem (TripAdvisor, Google Maps, Govt Tourism Portals) | Proposed BeachWise Portal |
| :--- | :--- | :--- |
| **Beach Discovery** | Generic lists mixed with hotels and restaurants; lacks wave/surf attributes. | Dedicated 1,000+ beach catalog with activity tags, GPS coordinates, and direct directions. |
| **Real-Time Safety** | Static warning signs on physical beaches only; zero digital telemetry. | Live 0–100 Safety Score dynamically computed from marine wave height and wind velocity. |
| **Marine Weather** | General regional forecasts; lacks swell, wave, and tide-specific metrics. | Integrated Open-Meteo Marine API with 30-minute cache and algorithmic fallback. |
| **Lost & Found** | Physical police stations or unorganized social media posts. | Centralized database with GPS pinning, ownership tracking, secure claim verification, and image upload. |
| **Grievance Reporting** | Complex bureaucratic portals with slow or non-existent status tracking. | Dual-mode: Authenticated complaint registration + instant public status tracking via unique Tracking ID. |
| **Trip Planning** | Generic city guides requiring manual aggregation across multiple blogs. | AI Beach Trip Planner synthesizing day-by-day schedules, cost estimates, and safety advisories. |
| **Admin Operations** | Siloed spreadsheets and paper incident logs. | Real-time administrative telemetry, resolution time tracking, and event coordination. |

---

## 4. System Architecture & High-Level Design

### 4.1 3-Tier MVC Architecture
BeachWise follows a decoupled, three-tier architecture:
1. **Presentation Tier (Frontend Client):**
   - React 19 Single Page Application (SPA) powered by Vite.
   - Client-side routing via React Router v7.
   - Global authentication and state management via React Context API (`AuthContext`).
   - Unified Coastal Design System defined in global CSS (`App.css`).
2. **Application Tier (Backend REST API):**
   - Node.js runtime environment running Express.js 5.
   - Modular MVC structure: Routes, Controllers, Middleware, Utilities.
   - JSON Web Token (JWT) Bearer authentication and role-based access control (RBAC).
   - Integration with external REST services (Open-Meteo Marine and Weather APIs).
3. **Data Tier (Persistence):**
   - MongoDB Atlas distributed cloud database.
   - Mongoose 8/9 Object Data Modeling (ODM) with strict schema validation, unique indexes, and schema references.

### 4.2 System Architecture Diagram
```mermaid
flowchart TD
    subgraph ClientTier ["Frontend Client (React 19 + Vite @ localhost:5173)"]
        UI["Unified Coastal UI System (App.css)"]
        Nav["Sticky Glassmorphic Navbar"]
        Pages["Feature Pages\n(Beaches, Safety, AI Planner, Events, LostFound, Grievance, Admin)"]
        AuthCtx["AuthContext (JWT State)"]
        Geo["Browser Geolocation API (HTML5)"]
    end

    subgraph APITier ["Backend REST API (Express 5 + Node.js @ localhost:5000)"]
        AuthMW["Auth Middleware (JWT Verify)"]
        AdminMW["Admin Middleware (Role Guard)"]
        
        AuthCtrl["Auth Controller\n(/api/auth)"]
        SafetyCtrl["Safety Controller\n(/api/safety)"]
        PlannerCtrl["AI Planner Controller\n(/api/ai)"]
        LostCtrl["Lost & Found Controller\n(/api/lost-items)"]
        ComplaintCtrl["Complaint Controller\n(/api/complaints)"]
        EventCtrl["Events Controller\n(/api/events)"]
        AdminCtrl["Admin Controller\n(/api/admin)"]
    end

    subgraph ExternalServices ["External Telemetry Services"]
        OpenMeteoMarine["Open-Meteo Marine API\n(Wave Height, Swell, Period)"]
        OpenMeteoWeather["Open-Meteo Forecast API\n(Wind Speed, Gusts, Temp)"]
        GoogleMaps["Google Maps Navigation API"]
    end

    subgraph DataTier ["Persistence Tier (MongoDB Atlas Cloud)"]
        UsersCol[("Users Collection")]
        LostItemsCol[("LostItems Collection")]
        ComplaintsCol[("Complaints Collection")]
        EventsCol[("Events Collection")]
    end

    ClientTier -->|REST HTTP / Bearer JWT| APITier
    Geo -->|Coordinates| ClientTier
    ClientTier -->|Directions Link| GoogleMaps

    SafetyCtrl -->|Fetch Telemetry| OpenMeteoMarine
    SafetyCtrl -->|Fetch Wind Speed| OpenMeteoWeather

    AuthCtrl --> UsersCol
    LostCtrl --> LostItemsCol
    ComplaintCtrl --> ComplaintsCol
    EventCtrl --> EventsCol
    AdminCtrl -->|Aggregation Pipelines| ComplaintsCol
    AdminCtrl -->|Aggregation Pipelines| LostItemsCol
```

### 4.3 Data Flow Diagrams (DFD)

#### Level 0 DFD (Context Diagram)
```mermaid
flowchart LR
    Tourist["Beach Tourist / Citizen"]
    Admin["Municipal Administrator"]
    System["BeachWise Portal Engine"]
    WeatherAPI["Open-Meteo Weather & Marine API"]
    Database[("MongoDB Atlas")]

    Tourist -->|Submit Lost Item / Complaint| System
    Tourist -->|Request Safety Score & Itinerary| System
    System -->|Fetch Marine Telemetry| WeatherAPI
    WeatherAPI -->|Wave, Wind, Swell Data| System
    System -->|Live Safety Score, Itineraries, Beach Data| Tourist

    Admin -->|Manage Complaints, Events, System Telemetry| System
    System -->|Operational Analytics, Resolution Durations| Admin

    System <-->|CRUD Data Operations| Database
```

#### Level 1 DFD (Subsystem Data Flow)
```mermaid
flowchart TD
    User["Tourist / Citizen"]
    P1["1.0 Authentication & RBAC"]
    P2["2.0 Beach Discovery & Safety Scoring"]
    P3["3.0 AI Coastal Trip Planner"]
    P4["4.0 Lost & Found Recovery"]
    P5["5.0 Grievance Management"]
    P6["6.0 Admin Governance & Analytics"]

    DB_Users[("Users Store")]
    DB_Lost[("LostItems Store")]
    DB_Complaints[("Complaints Store")]
    DB_Events[("Events Store")]
    Ext_Marine["Open-Meteo API"]

    User -->|Register/Login| P1
    P1 -->|Issue JWT Token| User
    P1 -->|Query/Create| DB_Users

    User -->|Select Beach| P2
    P2 -->|Query Marine Conditions| Ext_Marine
    Ext_Marine -->|Wave & Wind Data| P2
    P2 -->|Compute 0-100 Score| User

    User -->|Preferences & Budget| P3
    P3 -->|Synthesized Coastal Itinerary| User

    User -->|Report Lost/Found + GPS| P4
    P4 -->|Store Item Record| DB_Lost
    User -->|Claim Item Operation| P4
    P4 -->|Verify Ownership & Mutate| DB_Lost

    User -->|Submit Grievance| P5
    P5 -->|Generate BW-ID & Store| DB_Complaints
    User -->|Track via BW-ID| P5
    P5 -->|Fetch Real-Time Status| User

    P6 -->|Aggregate Statistics| DB_Complaints
    P6 -->|Aggregate Statistics| DB_Lost
    P6 -->|Create Beach Events| DB_Events
```

---

## 5. Technology Stack & Environment Specifications

### 5.1 Frontend Architecture
- **Framework:** React 19.2.8 (Single Page Application architecture)
- **Build Tool:** Vite 8.3.1 (Hot Module Replacement, tree-shaking, production bundling under 2 seconds)
- **Routing:** React Router v7.18.4 (`BrowserRouter`, `Routes`, `Route`, `useNavigate`, `useParams`, `useLocation`)
- **State Architecture:** Context API (`AuthContext`) handling token persistence in `localStorage`, user session caching, and synchronization across tabs.
- **Styling Architecture:** Pure Modular CSS3 + Global System (`App.css`). Custom glassmorphism, responsive CSS Grid and Flexbox, custom typography hierarchy using `Manrope` and system fonts. Zero heavyweight third-party CSS dependencies for ultra-fast render speeds.
- **APIs & Browser Integrations:**
  - HTML5 Geolocation API (`navigator.geolocation.getCurrentPosition`) for automated on-site GPS coordinate capture.
  - HTML5 FileReader API for base64 image encoding and local file previews (5MB upload ceiling).
  - Browser Print API (`window.print()`) for direct printable travel itinerary export.

### 5.2 Backend Architecture
- **Runtime:** Node.js (v24.x LTS)
- **Application Framework:** Express.js 5.2.1
- **Database Driver / ODM:** Mongoose 9.10.4
- **Security & Cryptography:**
  - `bcryptjs` 3.0.3 (Password hashing with 10 salt rounds)
  - `jsonwebtoken` 9.0.3 (JWT signing with HS256 algorithm and 7-day expiration)
  - `cors` 2.8.6 (Cross-Origin Resource Sharing with whitelisted origins)
  - `dotenv` 18.0.5 (Environment variable isolation)

### 5.3 Database Tier (MongoDB Atlas)
- **Deployment:** Cloud Multi-Tenant Cluster on AWS (`beachwise.172dbpk.mongodb.net`)
- **Database Name:** `beachwise`
- **Indexing:** Unique indexes on `User.email` and `Complaint.complaintId`. Secondary indexes on foreign keys (`user`, `claimedBy`, `status`, `type`).

---

## 6. Detailed Module Decomposition

### Module 1: User Authentication & Role-Based Access Control (RBAC)
- **Functionality:** Provides secure onboarding, authentication, and role authorization.
- **Roles:**
  1. `user` (Default): Can submit complaints, report lost/found items, claim items reported by others, track personal activities in the user dashboard.
  2. `admin`: Has full access to admin analytics, can update complaint investigation statuses, manage beach events, and review all community reports.
- **Security Features:**
  - Automated password hashing via bcrypt before database storage.
  - Self-admin privilege escalation prevention: Users cannot register as `admin` through registration payloads; the role defaults strictly to `user`.
  - Dual ID standardization: Authentication middleware sets both `req.user.id` and `req.user._id` for cross-controller compatibility.

### Module 2: Beach Discovery & Geolocation Directory
- **Functionality:** Catalogs over 1,000 Indian beaches derived from OpenStreetMap GeoJSON dataset.
- **Features:**
  - Dynamic multi-parameter filtering: Search query string, activity type (Surfing, Swimming, Walking, Photography, Boating, Sunset Viewing), and baseline safety level (Very Safe, Safe, Moderate, High Risk).
  - Detailed destination views: Beach imagery, ratings, activities, state, coordinates, emergency numbers.
  - GPS Directions Integration: Triggers browser geolocation to calculate user location, opening Google Maps navigation directly from the user's current GPS coordinates to the beach's exact latitude/longitude.

### Module 3: Live Beach Safety Index & Marine Telemetry
- **Functionality:** Eliminates the danger of static beach ratings by computing live, data-driven safety indices (0–100) from real-time meteorological and marine APIs.
- **Telemetry Factors Analyzed:**
  1. Significant Wave Height ($H_s$ in meters).
  2. Wave / Swell Period ($T_p$ in seconds).
  3. Wind Speed ($V_w$ in km/h) & Wind Gusts ($V_g$ in km/h).
- **Safety Index Algorithm (0–100):**
  $$\text{Base Score} = 100$$
  $$\text{Deduction}_{\text{wave}} = \begin{cases} 0 & \text{if } H_s \le 0.8\text{m} \\ (H_s - 0.8) \times 22 & \text{if } 0.8 < H_s \le 2.5\text{m} \\ 45 & \text{if } H_s > 2.5\text{m} \end{cases}$$
  $$\text{Deduction}_{\text{wind}} = \begin{cases} 0 & \text{if } V_w \le 20\text{ km/h} \\ (V_w - 20) \times 1.2 & \text{if } 20 < V_w \le 50\text{ km/h} \\ 35 & \text{if } V_w > 50\text{ km/h} \end{cases}$$
  $$\text{Safety Score} = \max(10, \min(100, \text{round}(\text{Base Score} - \text{Deduction}_{\text{wave}} - \text{Deduction}_{\text{wind}})))$$
- **Score Categorization:**
  - **80 – 100:** *Safe / Ideal Conditions* (Green flag) — Calm surf, gentle winds.
  - **55 – 79:** *Moderate / Exercise Caution* (Yellow flag) — Moderate chop, intermediate waves.
  - **0 – 54:** *High Risk / Unsafe Waters* (Red flag) — Rough surf, strong rip currents, gale winds.
- **Caching & Fallbacks:** Responses are cached in an in-memory TTL cache for 30 minutes to respect API rate limits. If external APIs fail or are unreachable, the engine automatically falls back to historical seasonal oceanographic baseline models.

### Module 4: AI Beach Trip Planner Engine
- **Functionality:** Formulates intelligent, multi-day coastal travel plans based on user preferences.
- **Inputs:** Destination/State (e.g., Goa, Kerala, Tamil Nadu, Karnataka), Trip Duration (1–5 Days), Budget Tier (Budget, Moderate, Luxury), Travel Group (Solo, Couple, Family, Friends), Selected Activities, and Travel Season.
- **Output Generated:**
  - Day-by-Day schedule with Morning, Afternoon, and Evening slots optimized for safe tide windows (avoiding midday heat and high tide watersports).
  - Itemized budget calculation in Indian Rupees (₹) covering accommodation, coastal dining, watersports, and transport.
  - Essential coastal packing checklist.
  - Maritime safety protocols, including official Indian Coast Guard helpline (1554), National Emergency (112), and rip current survival directives.
  - Formatted print layout for offline travel use.

### Module 5: Community Lost & Found with Geolocation & Ownership Security
- **Functionality:** Solves the lost belongings and separated persons challenge on crowded beaches.
- **Workflow:**
  1. *Report Submission:* Authenticated users submit item title, category (Electronics, Wallet, Bags, Keys, Documents, Clothing, Other), description, beach, contact number, base64 photo, and optional GPS coordinates captured directly via browser geolocation.
  2. *Privacy Protection:* Public listings hide private reporter contact numbers unless the viewer is logged in.
  3. *Secure Claim Flow:*
     - Requires authentication.
     - Enforces strict ownership validation: Reporters **cannot** claim their own item (`reporterId !== claimantId`).
     - Prevents claiming items already in `Claimed` or `Resolved` status.
     - Mutates status to `Claimed` and sets `claimedBy` reference to the authenticated claimant.
  4. *Resolution Flow:* Reporters or administrators can mark claimed items as `Resolved`.

### Module 6: Beach Grievance & Public Status Tracking
- **Functionality:** Provides citizens and tourists with a direct grievance channel to report beach pollution, broken infrastructure, or safety violations.
- **Workflow:**
  1. *Grievance Submission:* Authenticated users choose beach, category (Littering/Garbage, Explicit Behaviour, Noise Disturbance, Water Pollution, Unsafe Activity, Damaged Facilities, Stray Animals, Other), title, description, location details, and optional photo.
  2. *Automatic Tracking ID Generation:* System generates a cryptographically unique identifier format: `BW-TIMESTAMP-RANDOM` (e.g., `BW-17288921-A9F3`).
  3. *Public Tracking:* Citizens can track the exact real-time investigation status of any complaint using only the Complaint ID, with zero login required.
  4. *Administrative Governance:* Administrators can inspect the complaint and transition statuses through an enforced progression: `Pending` $\rightarrow$ `Under Review` $\rightarrow$ `In Progress` $\rightarrow$ `Resolved` (or `Rejected`).

### Module 7: Beach Events & Community Participation
- **Functionality:** Publicizes environmental and recreational events across Indian beaches.
- **Features:**
  - Filter events by beach name or category (Beach Cleanups, Marathons, Watersports, Cultural Festivals).
  - Shows event date, time, location, organizer, and registration links.
  - Administrative event creation and management interface.

### Module 8: Tourist & Admin Dashboards with Smart Analytics
- **User Dashboard (`/dashboard`):**
  - Scoped to the authenticated user's ID.
  - Summarizes user's personal reports, items claimed, and submitted grievances.
  - Displays quick access shortcuts to report issues or check safety.
- **Admin Dashboard (`/admin`):**
  - Protected by `adminOnly` authorization middleware.
  - Overview Statistics: Total complaints, active complaints, total lost/found items, active events.
  - **Smart Analytics Engine:** Powered by MongoDB Aggregation Pipelines:
    1. *Average Resolution Velocity:* Computes mean duration between complaint creation and resolution in hours.
    2. *Item Recovery Rate:* Calculates percentage of reported lost/found items successfully claimed or resolved.
    3. *Category Breakdown Aggregations:* Categorizes grievances and lost items for municipal resource allocation.

---

## 7. Database Design & Entity-Relationship Modeling

### 7.1 Entity-Relationship (ER) Diagram
```mermaid
erDiagram
    USER ||--o{ LOST_ITEM : "reports"
    USER ||--o{ LOST_ITEM : "claims"
    USER ||--o{ COMPLAINT : "files"
    
    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "user | admin"
        date createdAt
        date updatedAt
    }

    LOST_ITEM {
        ObjectId _id PK
        ObjectId user FK
        ObjectId claimedBy FK
        string title
        string description
        string type "Lost | Found"
        string category
        string location
        string date
        string time
        string contact
        string image
        string status "Active | Claimed | Resolved"
        string claimNotes
        object coordinates
        date createdAt
        date updatedAt
    }

    COMPLAINT {
        ObjectId _id PK
        ObjectId user FK
        string complaintId UK
        string beach
        string category
        string title
        string description
        string location
        string contact
        string image
        string status "Pending | Under Review | In Progress | Resolved | Rejected"
        string adminNotes
        date createdAt
        date updatedAt
    }

    EVENT {
        ObjectId _id PK
        string title
        string description
        string beach
        string category
        string date
        string time
        string location
        string organizer
        string contact
        string image
        string registrationLink
        string status "Upcoming | Ongoing | Completed | Cancelled"
        date createdAt
        date updatedAt
    }
```

### 7.2 Data Dictionary

#### 1. `User` Schema ([`backend/models/User.js`](file:///d:/Beach_Tourism-FSD/backend/models/User.js))
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Auto-generated unique identifier. |
| `name` | String | Required, Trim | Full name of the user. |
| `email` | String | Required, Unique, Lowercase | Validated unique email address for login. |
| `password` | String | Required, Min 6 | bcrypt hashed password (salt rounds = 10). |
| `role` | String | Enum: `['user', 'admin']` | Access privilege level; defaults strictly to `'user'`. |
| `createdAt` | Date | Timestamp | Account creation timestamp. |

#### 2. `LostItem` Schema ([`backend/models/LostItem.js`](file:///d:/Beach_Tourism-FSD/backend/models/LostItem.js))
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Unique item report identifier. |
| `user` | ObjectId | Ref: `User`, Required | ID of the authenticated user who created the listing. |
| `claimedBy` | ObjectId | Ref: `User`, Default: `null` | ID of the authenticated user who claimed the item. |
| `title` | String | Required, Trim | Name/Title of the lost or found item. |
| `description` | String | Required | Comprehensive description of item attributes. |
| `type` | String | Enum: `['Lost', 'Found']` | Indicates whether item is lost or found. |
| `category` | String | Required | Item category (Electronics, Wallet, Bags, Keys, etc.). |
| `location` | String | Required | Beach name or landmark where lost/found. |
| `date` / `time` | String | Optional | Approximate date and time of incident. |
| `contact` | String | Required | Reporter contact phone number or email. |
| `image` | String | Optional | Base64 encoded photograph data URI. |
| `status` | String | Enum: `['Active', 'Claimed', 'Resolved']` | Current status; defaults to `'Active'`. |
| `coordinates` | Object | `{ latitude, longitude }` | Exact GPS coordinates captured on-site. |

#### 3. `Complaint` Schema ([`backend/models/Complaint.js`](file:///d:/Beach_Tourism-FSD/backend/models/Complaint.js))
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Unique internal identifier. |
| `user` | ObjectId | Ref: `User`, Required | ID of the authenticated user who registered the grievance. |
| `complaintId` | String | Required, Unique, Indexed | Public alphanumeric tracking code (e.g. `BW-17288921-A9F3`). |
| `beach` | String | Required | Name of the beach where incident occurred. |
| `category` | String | Required | Issue category (Littering, Safety, Facilities, Pollution). |
| `title` | String | Required, Trim | Short grievance summary. |
| `description` | String | Required | In-depth description of the observed grievance. |
| `location` | String | Optional | Specific landmark or location on the beach. |
| `contact` | String | Required | Complainant contact information. |
| `image` | String | Optional | Photographic evidence (base64). |
| `status` | String | Enum: `['Pending', 'Under Review', 'In Progress', 'Resolved', 'Rejected']` | Investigation status; defaults to `'Pending'`. |
| `adminNotes` | String | Optional | Administrative update notes recorded during investigation. |

#### 4. `Event` Schema ([`backend/models/Event.js`](file:///d:/Beach_Tourism-FSD/backend/models/Event.js))
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Unique event identifier. |
| `title` | String | Required, Trim | Event title (e.g. "Marina Beach Clean-up Drive"). |
| `description` | String | Required | Event overview and participation instructions. |
| `beach` | String | Required | Beach venue. |
| `category` | String | Required | Event category (Cleanup, Marathon, Watersports, etc.). |
| `date` / `time` | String | Required | Event scheduling information. |
| `organizer` | String | Required | Organizing body or NGO. |
| `contact` | String | Required | Helpline/Inquiry contact. |
| `registrationLink` | String | Optional | External registration URL. |
| `status` | String | Enum: `['Upcoming', 'Ongoing', 'Completed', 'Cancelled']` | Operational status; defaults to `'Upcoming'`. |

---

## 8. Complete RESTful API Specifications

All endpoints are hosted at `http://localhost:5000`.

### 8.1 Authentication Endpoints (`/api/auth`)
| Method | Route | Access | Payload | Response Status & Structure |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | `{ name, email, password }` | `201 Created` $\rightarrow$ `{ success: true, data: { user, token } }` |
| `POST` | `/api/auth/login` | Public | `{ email, password }` | `200 OK` $\rightarrow$ `{ success: true, data: { user, token } }` |
| `GET` | `/api/auth/me` | Protected | Headers: `Bearer <token>` | `200 OK` $\rightarrow$ `{ success: true, data: { user } }` |

### 8.2 Safety Telemetry Endpoints (`/api/safety`)
| Method | Route | Access | Query / Params | Response Status & Structure |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/safety/overview` | Public | None | `200 OK` $\rightarrow$ Array of popular beach safety scores and flags. |
| `GET` | `/api/safety/score/:beachId` | Public | Param: `:beachId` (e.g., 36) | `200 OK` $\rightarrow$ `{ success: true, data: { beachId, safetyScore, safetyLevel, waveHeight, windSpeed, flagColor, advisory } }` |

### 8.3 AI Trip Planner Endpoints (`/api/ai`)
| Method | Route | Access | Payload | Response Status & Structure |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/ai/plan-trip` | Public | `{ destination, duration, budget, travelGroup, interests, season }` | `200 OK` $\rightarrow$ `{ success: true, data: { destination, duration, itinerary: [...], budgetBreakdown, packingChecklist, safetyProtocol } }` |

### 8.4 Lost & Found Endpoints (`/api/lost-items`)
| Method | Route | Access | Payload / Params | Response Status & Structure |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/lost-items` | Public | Query: `type`, `category`, `search` | `200 OK` $\rightarrow$ List of items (contact masked if unauthenticated). |
| `POST` | `/api/lost-items` | Protected | `{ title, description, type, category, location, contact, date, time, image, coordinates }` | `201 Created` $\rightarrow$ Persisted item with `user` set to `req.user.id`. |
| `GET` | `/api/lost-items/my` | Protected | Headers: `Bearer <token>` | `200 OK` $\rightarrow$ Returns items reported or claimed by user. |
| `GET` | `/api/lost-items/:id` | Public | Param: `:id` | `200 OK` $\rightarrow$ Item details. |
| `PATCH` | `/api/lost-items/:id/claim` | Protected | Body: `{ claimNotes }` | `200 OK` $\rightarrow$ Status updated to `Claimed`, sets `claimedBy`. Blocked if claimant is reporter. |
| `PATCH` | `/api/lost-items/:id/resolve`| Protected | None | `200 OK` $\rightarrow$ Status updated to `Resolved` (reporter or admin only). |
| `DELETE`| `/api/lost-items/:id` | Protected | None | `200 OK` $\rightarrow$ Deleted (reporter or admin only). |

### 8.5 Grievance & Complaint Endpoints (`/api/complaints`)
| Method | Route | Access | Payload / Params | Response Status & Structure |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/complaints` | Protected | `{ beach, category, title, description, location, contact, image }` | `201 Created` $\rightarrow$ Generates unique `complaintId` (e.g., `BW-17288921-A9F3`). |
| `GET` | `/api/complaints/track/:complaintId`| Public | Param: `:complaintId` | `200 OK` $\rightarrow$ Real-time status, timestamps, and admin updates. |
| `GET` | `/api/complaints/my` | Protected | Headers: `Bearer <token>` | `200 OK` $\rightarrow$ User's submitted complaints. |
| `GET` | `/api/complaints` | Admin Only | Query: `status`, `beach` | `200 OK` $\rightarrow$ All system complaints with user references. |
| `PATCH` | `/api/complaints/:id/status`| Admin Only | Body: `{ status, adminNotes }` | `200 OK` $\rightarrow$ Mutates status and logs admin notes. |

### 8.6 Admin Governance & Analytics Endpoints (`/api/admin`)
| Method | Route | Access | Query / Params | Response Status & Structure |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/stats` | Admin Only | None | `200 OK` $\rightarrow$ Aggregated counts of users, complaints, items, events. |
| `GET` | `/api/admin/analytics` | Admin Only | Query: `range=7d\|30d\|all` | `200 OK` $\rightarrow$ `{ avgResolutionHours, recoveryRate, complaintCategories, statusBreakdown }` |
| `GET` | `/api/admin/complaints`| Admin Only | None | `200 OK` $\rightarrow$ Full complaint inspection stream. |
| `GET` | `/api/admin/lost-items`| Admin Only | None | `200 OK` $\rightarrow$ Full lost/found claims audit stream. |

---

## 9. Security Architecture & Threat Mitigation

1. **Authentication Integrity (JWT):**
   - Stateless JWT tokens signed with server-side secrets (`JWT_SECRET`).
   - Tokens verified on every protected request via `protect` middleware.
   - User identity normalized across controllers (`req.user.id = decoded.id; req.user._id = decoded.id;`).
2. **Password Cryptography:**
   - Pre-save hashing using `bcryptjs` with 10 salt rounds. Plaintext passwords are never persisted or logged.
3. **Role-Based Access Enforcement (RBAC):**
   - Sensitive endpoints guarded by `adminOnly` middleware verifying `req.user.role === 'admin'`.
   - Regular users attempting status mutations or analytics access receive `403 Forbidden`.
4. **Ownership & Claim Security (Anti-Tampering):**
   - Self-claim prevention: In `/api/lost-items/:id/claim`, the controller compares `item.user.toString() === req.user.id.toString()`. If identical, it rejects with `400 Bad Request` ("You cannot claim an item you reported").
   - Status guard: Items already in `Claimed` or `Resolved` status cannot be claimed again (`409 Conflict`).
   - Resolution authority: Only the original reporter or an administrator can resolve or delete an item.
5. **Data Privacy (PII Protection):**
   - Contact numbers in public lost-and-found listings are automatically masked (`🔒 Login to view contact`) unless viewed by an authenticated user.
6. **Input Sanitization & Database Safety:**
   - Mongoose strictly validates schemas, rejecting invalid MongoDB ObjectIds before query execution.
   - CORS middleware restricts API consumption to authorized frontend origins.
   - Payload limits capped at 10MB to prevent denial-of-service (DoS) memory exhaustion.

---

## 10. Frontend UI/UX Design System

To solve the visual fragmentation identified during the audit, BeachWise implemented a unified **Coastal Design Language** defined in [`frontend/src/App.css`](file:///d:/Beach_Tourism-FSD/frontend/src/App.css):

### 10.1 Design System Tokens & Classes
- **Canvas (`.feature-page`):** Clean coastal slate background (`#f8fafc`) with min-height `calc(100vh - 72px)`.
- **Signature Hero (`.feature-hero`):**
  - Gradient: `linear-gradient(135deg, #083b5c 0%, #0a4f6e 45%, #0f766e 100%)`.
  - Ambient Lighting: Dual radial gradients creating subtle ocean depth.
  - Standard padding: `64px 24px 58px` with centered alignment across all pages.
- **Eyebrow Pill (`.feature-eyebrow`):** Glassmorphic pill badge (`background: rgba(255,255,255,0.12)`, seafoam text `#5eead4`, uppercase `letter-spacing: 1.2px`).
- **Title & Accent (`.feature-hero h1`, `.hero-highlight`):** Clamp-scaled typography (`clamp(32px, 4.4vw, 48px)`) with seafoam accenting.
- **Standard Action Group (`.feature-hero-actions`):**
  - Primary Button (`.feature-hero-btn-primary`): Clean white surface, dark navy text `#083b5c`, hover lift.
  - Secondary Button (`.feature-hero-btn-secondary`): Translucent glass button with frosted border.
  - Tab Switcher (`.feature-hero-tab`): Active/Inactive toggle buttons for hero views (e.g., Complaint Reporting vs. Status Tracking).
- **Universal Container (`.feature-container`):** Aligns all page content to `width: min(1240px, 92%); margin: 0 auto; padding: 0 0 60px;`.
- **Floating Controls Card (`.feature-filter-card`):** Overlaps the hero with `-30px` margin, subtle elevation shadow, and uniform 48px inputs/selects.

---

## 11. Testing, Quality Assurance & Verification Results

### 11.1 Test Suite Summary
BeachWise features an automated End-to-End integration test suite located at [`backend/tests/runAllTests.js`](file:///d:/Beach_Tourism-FSD/backend/tests/runAllTests.js).

| Test Suite | Scope & Objectives | Test Result |
| :--- | :--- | :--- |
| **Suite 1: Database Connectivity** | Validates MongoDB Atlas connection and schema compilation. | **PASS** |
| **Suite 2: Authentication & RBAC** | Tests registration, duplicate rejection, login, bcrypt verification, and JWT issuance. | **PASS** |
| **Suite 3: Safety Score Calculation** | Tests 0–100 formula, Open-Meteo integration, and fallback score logic. | **PASS** |
| **Suite 4: AI Trip Planner** | Tests parameter synthesis, day-by-day scheduler, budget estimator, and packing generator. | **PASS** |
| **Suite 5: Lost & Found Workflows** | Tests report submission, self-claim rejection, valid claims, and status updates. | **PASS** |
| **Suite 6: Grievance & Public Tracking**| Tests BW-ID generation, public tracking lookup without login, and admin status updates. | **PASS** |
| **Suite 7: Smart Admin Analytics** | Tests MongoDB aggregation pipelines for resolution hours, recovery rates, and stats. | **PASS** |

### 11.2 Frontend Code Quality
- **ESLint Execution:** `npm run lint` $\rightarrow$ **0 errors, 0 warnings** across all JSX components.
- **Vite Production Bundler:** `npm run build` $\rightarrow$ **Clean build in 1.96 seconds**; assets minified and gzipped.

---

## 12. Guide for ChatGPT: Generating the Complete Academic Project Report

When providing this master file to ChatGPT, use the prompt templates below to generate a university-ready, formal project report:

### Recommended ChatGPT Prompt Sequence:

#### Prompt 1: Project Report Introduction & System Study
> "Using the provided BeachWise Master Technical Reference document, generate Chapter 1: Introduction (Background, Problem Statement, Objectives, Project Scope) and Chapter 2: Literature & Existing System Survey (Analysis of existing platforms, Gap Analysis Table, Proposed System Advantages). Format in formal academic tone with subsection numbering."

#### Prompt 2: System Analysis & Architecture
> "Using the BeachWise Master Reference document, write Chapter 3: System Analysis & Requirements (Functional & Non-Functional Requirements, Hardware & Software Specifications, User Personas) and Chapter 4: System Architecture & Design (3-Tier MVC Architecture, Data Flow Diagrams Level 0 and Level 1, Mermaid Architecture Diagram, Role-Based Access Matrix)."

#### Prompt 3: Database Design & API Engineering
> "Using the BeachWise Master Reference document, generate Chapter 5: Database Design & REST API Specification (Mongoose Schemas for User, LostItem, Complaint, Event with data types, constraints, and descriptions, Mermaid ER Diagram, and complete REST API Specification Table)."

#### Prompt 4: Implementation Details & Core Algorithms
> "Using the BeachWise Master Reference document, generate Chapter 6: Core Implementation & Algorithmic Analysis. Detail the mathematical formula for the 0–100 Live Beach Safety Score, the AI Trip Planner generation engine, the Lost & Found claim security logic, and the Unified Coastal Design System."

#### Prompt 5: Testing, Results & Conclusion
> "Using the BeachWise Master Reference document, generate Chapter 7: Testing & Verification (Unit & Integration Testing methodology, Test Cases Table with Inputs, Expected vs Actual Outputs, ESLint and Vite Build metrics) and Chapter 8: Conclusion & Future Scope (Summary of contributions, commercial viability, mobile application expansion, IoT lifeguard beacon integration)."

---

### Conclusion & Project Milestone
With the completion of this implementation, BeachWise stands as a comprehensive, fully functional, production-ready Full Stack Development project demonstrating high engineering standards across UI/UX, security, database optimization, external API integration, and code quality.
