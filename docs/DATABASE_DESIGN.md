# BeachWise — Database Design & Schema Specification

**Database Engine:** MongoDB Atlas (Document-based NoSQL)  
**ODM:** Mongoose 9.x

---

## 1. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    USER ||--o{ LOST_ITEM : reports
    USER ||--o{ LOST_ITEM : claims
    USER ||--o{ COMPLAINT : files
    USER ||--o{ EVENT : organizes

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password "Bcrypt hashed"
        string role "user | admin"
        date createdAt
        date updatedAt
    }

    LOST_ITEM {
        ObjectId _id PK
        ObjectId user FK "Owner"
        string title
        string description
        string type "Lost | Found"
        string category
        string location
        string date
        string contact
        string status "Active | Claimed | Resolved"
        ObjectId claimedBy FK "User who claimed"
        string claimNotes
        date claimedAt
        number latitude
        number longitude
        date createdAt
        date updatedAt
    }

    COMPLAINT {
        ObjectId _id PK
        ObjectId user FK "Citizen"
        string complaintId UK "e.g. BW-06748225"
        string beach
        string category
        string title
        string description
        string location
        string contact
        string status "Pending | Under Review | Resolved | Rejected"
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
        string status "Upcoming | Completed | Cancelled"
        date createdAt
        date updatedAt
    }
```

---

## 2. Collections & Schema Details

### 2.1 Users Collection (`users`)
- **Indexes:** `{ email: 1 }` (Unique).
- **Security:** Passwords hashed with `bcryptjs` salt rounds (10). Tokens generated using HMAC SHA-256 JWT.

### 2.2 Lost Items Collection (`lostitems`)
- **Indexes:** `{ status: 1 }`, `{ user: 1 }`, `{ createdAt: -1 }`.
- **Auditability:** `claimedBy` points to claiming user; status transitions:
  `Active` ➔ `Claimed` ➔ `Resolved`.
- **Geolocation:** Stores `coordinates: { latitude: Number, longitude: Number }`.

### 2.3 Complaints Collection (`complaints`)
- **Indexes:** `{ complaintId: 1 }` (Unique), `{ status: 1 }`, `{ category: 1 }`, `{ createdAt: -1 }`.
- **Tracking ID:** Cryptographically random identifier prefixed with `BW-` (e.g. `BW-06748225`).
- **Resolution Tracking:** Difference between `updatedAt` and `createdAt` gives precise resolution turnaround time.

### 2.4 Events Collection (`events`)
- **Indexes:** `{ beach: 1 }`, `{ status: 1 }`, `{ date: 1 }`.
