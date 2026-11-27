# LOCALCONNECT

> **Local Experts. Instant Solutions.**  
> Hyperlocal Service Booking Marketplace for Madurai, Tamil Nadu, India.

---

## 1. Overview
**LOCALCONNECT** connects customers with trusted, certified local service professionals across Madurai. The platform provides complete business functionality from geospatial provider discovery, atomic appointment booking, 4-digit service start verification, itemized quotations, real-time messaging, and Razorpay payment processing to provider earnings ledgers and an administrative compliance portal.

### Key Highlights
- **Initial Target Market:** Madurai, Tamil Nadu, India.
- **Supported Languages:** English and Tamil (தமிழ்).
- **Default Currency:** Indian Rupee (INR ₹) stored in integer paise.
- **Initial Service Categories:** Electrician, Plumber, AC Installation & Repair, Home Cleaning, Bike Service & Repair.

---

## 2. Applications & Services
| Component | Technology | Local URL | Description |
|-----------|------------|-----------|-------------|
| **Consumer Website** | React 18, Vite, Tailwind, Three.js R3F, i18next | `http://localhost:5173` | Customer booking portal, interactive 3D city scene, category directory |
| **Admin Web Console** | React 18, Vite, Tailwind, Recharts | `http://localhost:5174` | KYC verification review, dispute handling, booking oversight, audit history |
| **Backend REST API** | Node.js 24, Express, Socket.IO, Zod | `http://localhost:5000` | Versioned REST API `/api/v1` & WebSocket real-time channels |
| **Swagger Documentation**| OpenAPI / Swagger UI | `http://localhost:5000/api/docs` | Interactive API documentation |
| **MongoDB Database** | MongoDB v7.0 (2dsphere geospatial) | `mongodb://127.0.0.1:27017/localconnect` | Data store with atomic slot reservation & unique indexes |
| **Android Mobile App** | React Native, Expo Router, SecureStore | Expo Go / APK / AAB | Cross-platform mobile app with customer & provider interfaces |

---

## 3. Monorepo Structure
```
LOCALCONNECT/
├── apps/
│   ├── web/                 # Customer website, customer portal, provider portal, 3D landing page
│   ├── admin/               # Separate administrator web application
│   └── mobile/              # React Native Android app (Expo Router)
├── server/                  # Express REST API, Mongoose models, Razorpay, Socket.IO
├── packages/
│   ├── shared/              # Constants, roles, booking state machine, Zod schemas, pricing utils
│   ├── design-tokens/       # Color palette, typography (Sora, Inter, Noto Sans Tamil), spacing
│   ├── translations/        # Comprehensive English (en.json) & Tamil (ta.json) dictionaries
│   └── api-client/          # Axios HTTP client with JWT refresh token rotation interceptors
├── docs/                    # Technical architecture, database, API, payment, animations & deployment guides
├── DEVELOPMENT_STATUS.md    # Development checklist, test results, and verified milestones
└── README.md
```

---

## 4. Quick Start (Local Ubuntu Development)

### Prerequisites
- Node.js >= 20.0 (Node.js 24 recommended)
- npm >= 10.0
- MongoDB v7.0

### 1. Install Dependencies
```bash
npm install
```

### 2. Seed Database
Seeds sample administrator, customers, categories, approved and pending providers, services, bookings, and reviews:
```bash
npm run seed --workspace=@localconnect/server
```

### 3. Run Automated Tests
```bash
npm run test --workspace=@localconnect/server
```

### 4. Start Development Servers
```bash
# Terminal 1: Backend REST API (Port 5000)
npm run dev --workspace=@localconnect/server

# Terminal 2: Consumer Website (Port 5173)
npm run dev --workspace=@localconnect/web

# Terminal 3: Admin Web Portal (Port 5174)
npm run dev --workspace=@localconnect/admin
```

---

## 5. Seed Demonstration Credentials

| Role | Email | Password | Purpose |
|------|-------|----------|---------|
| **Super Administrator** | `admin@localconnect.in` | `Admin@LocalConnect2026!` | Admin portal login & provider verification |
| **Sample Customer** | `karthik@example.com` | `CustomerPass123!` | Customer appointment booking & payments |
| **Sample Electrician** | `ramesh.electric@example.com` | `ProviderPass123!` | SparkWave Electrical Works (Verified) |
| **Sample AC Specialist**| `muthu.ac@example.com` | `ProviderPass123!` | FrostAir AC Solutions (Verified) |
| **Pending Provider** | `vignesh.pending@example.com` | `ProviderPass123!` | Demonstrates administrative review & approval |

---

## 6. Security & Safeguards
- **Atomic Slot Reservation:** Guarantees two customers cannot double-book the same appointment slot concurrently.
- **Service Start OTP:** Customer receives a 4-digit code that the technician must supply before work commences.
- **Cryptographic Payments:** Razorpay HMAC-SHA256 signature verification server-side before order completion.
- **Data Privacy:** Customer addresses and KYC documents are protected against unauthorized access.
