# LOCALCONNECT — REST API & Real-Time Specifications

All REST endpoints are versioned under `/api/v1` and return standard JSON structures:
```json
{
  "success": true,
  "message": "Operation message",
  "data": {},
  "errors": []
}
```

## 1. Authentication Endpoints
- `POST /api/v1/auth/register/customer`: Register customer account.
- `POST /api/v1/auth/register/provider`: Register service provider account.
- `POST /api/v1/auth/login`: Authenticate customer or provider with email and password.
- `POST /api/v1/auth/admin/login`: Restricted administrator login.
- `POST /api/v1/auth/refresh`: Rotate refresh token and issue new short-lived JWT.
- `POST /api/v1/auth/logout`: Revoke active session tokens.
- `GET /api/v1/users/me`: Retrieve authenticated user profile.

## 2. Service Discovery & Provider Endpoints
- `GET /api/v1/categories`: List all service categories.
- `GET /api/v1/services`: List services filtered by `category`, `providerId`, or keyword search.
- `GET /api/v1/services/:id`: Retrieve single service listing.
- `GET /api/v1/providers`: List approved service providers in Madurai.
- `GET /api/v1/providers/nearby?lng=77.3411&lat=11.1085&radiusKm=15`: Geospatial query using MongoDB `$nearSphere`.
- `GET /api/v1/providers/:id`: Provider profile with reviews and offered services.
- `GET /api/v1/providers/:id/availability?date=YYYY-MM-DD`: Available 90-minute appointment slots.

## 3. Booking Management Endpoints
- `POST /api/v1/bookings`: Create new booking with atomic slot reservation.
- `GET /api/v1/bookings`: List bookings for current customer or provider.
- `GET /api/v1/bookings/:id`: Retrieve booking details, address, and quotations.
- `PATCH /api/v1/bookings/:id/status`: Transition booking state (`accepted`, `on_the_way`, `arrived`, `in_progress`, `completed`).
- `POST /api/v1/bookings/:id/quotations`: Provider submits additional work quotation.
- `POST /api/v1/bookings/quotations/:id/respond`: Customer accepts or rejects quotation.

## 4. Payment Endpoints
- `POST /api/v1/payments/create-order`: Create Razorpay order or select Cash on Service.
- `POST /api/v1/payments/verify`: Verify Razorpay HMAC-SHA256 signature and credit provider ledger.
- `GET /api/v1/payments/:id/receipt`: Download or print formatted payment receipt.

## 5. Socket.IO Real-Time Events
- `booking:requested`: Emitted to `provider:<id>` when new booking is created.
- `booking:status-updated`: Broadcast to `booking:<id>` room on lifecycle transitions.
- `provider:location-updated`: Real-time location stream from technician to customer.
- `chat:message`: Broadcast to `conversation:<id>` room for instant messaging.
