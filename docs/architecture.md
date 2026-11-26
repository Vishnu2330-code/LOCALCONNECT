# LOCALCONNECT — System Architecture & Design

## 1. System Overview
**LOCALCONNECT** is a full-stack, production-grade hyperlocal service booking marketplace targeting Madurai, Tamil Nadu, India. It connects local customers needing everyday home and vehicle services with certified, identity-screened professionals.

```
+-----------------------------------------------------------------------------------------+
|                                 LOCALCONNECT ECOSYSTEM                                  |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|   +-----------------------+   +----------------------+   +--------------------------+   |
|   |  Consumer Web Portal  |   |  Admin Web Dashboard |   | Android Mobile App (Expo)|   |
|   |     (React + Vite)    |   |    (React + Vite)    |   |     (React Native)       |   |
|   |   http://localhost:   |   |   http://localhost:  |   |    Expo Router / APK     |   |
|   |          5173         |   |         5174         |   |                          |   |
|   +-----------+-----------+   +----------+-----------+   +------------+-------------+   |
|               |                          |                            |                 |
|               +--------------------+     |     +----------------------+                 |
|                                    |     |     |                                        |
|                                    v     v     v                                        |
|                   +-----------------------------------------------+                     |
|                   |        LOCALCONNECT REST API & Socket.IO      |                     |
|                   |          (Express.js + Node.js 24)            |                     |
|                   |             http://localhost:5000             |                     |
|                   +-----------------------+-----------------------+                     |
|                                           |                                             |
|                                           v                                             |
|                   +-----------------------------------------------+                     |
|                   |       MongoDB ReplicaSet Database v7.0        |                     |
|                   |        mongodb://127.0.0.1:27018/             |                     |
|                   |                 localconnect                  |                     |
|                   +-----------------------------------------------+                     |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
```

## 2. Monorepo Structure & Shared Packages
The repository is structured as an npm workspaces monorepo:
- `apps/web`: Customer-facing responsive website, customer portal, provider portal, and 3D miniature city landing page.
- `apps/admin`: Dedicated administrator web console for KYC review, dispute management, booking oversight, and audit trails.
- `apps/mobile`: Cross-platform mobile app built with Expo and React Native.
- `server`: Shared Express.js REST API with Socket.IO real-time channels and Mongoose data layer.
- `packages/shared`: Shared constants, user roles, booking states, Zod validation schemas, and integer paise currency calculators.
- `packages/design-tokens`: Shared color tokens, typography (Sora, Inter, Noto Sans Tamil), and spacing rules.
- `packages/translations`: Unified English (`en.json`) and Tamil (`ta.json`) localization dictionaries.
- `packages/api-client`: Centralized Axios HTTP client with automatic 401 token refresh rotation.

## 3. High-Level Booking State Machine
LOCALCONNECT implements a validated backend state machine governing appointment lifecycles:
```
[Requested] ----> [Accepted] ----> [On The Way] ----> [Arrived] ----> [In Progress] ----> [Completed]
     |                 |                 |                                  |
     +--> [Rejected]   +--> [Cancelled]  +--> [Cancelled]                   +--> [Quotation Flow]
     |                 |
     +--> [Expired]    +--> [Cancelled]
```

- **Atomic Slot Reservation:** When an appointment slot is picked, an atomic `SlotReservation` with a unique index `(providerId, bookingDate, startTime)` prevents double-booking collisions.
- **Service Start Verification OTP:** When the technician is `on_the_way` or `arrived`, a single-use 4-digit OTP is securely generated for the customer. The technician must supply this code to transition the booking into `in_progress`.
- **Completion & Ledger Credit:** When a booking is confirmed as `completed`, the provider's transaction ledger is automatically credited (90% provider earnings, 10% platform commission).
