# LOCALCONNECT — Security, Authorization & Privacy Policy

## 1. Authentication & Session Security
- **Bcrypt Password Hashing:** 10 rounds of salt to safeguard stored credentials.
- **Short-Lived Access Tokens:** JWT access tokens expire after 15 minutes.
- **Hashed Refresh Tokens & Rotation:** Refresh tokens are randomly generated and stored as SHA-256 hashes in the user document. Upon token refresh, the previous refresh token is immediately revoked and replaced, detecting token theft and preventing session replay attacks.
- **Role-Based Access Control (RBAC):** Strict middleware enforcement of `customer`, `provider`, and `admin` scopes. Non-admin users are strictly blocked from `/api/v1/admin/*`.

## 2. Data Protection & Geospatial Privacy
- **Geocoding & Location Privacy:** Exact customer addresses are never broadcast publicly or exposed to unassigned providers. Only approximate locality (e.g. "KK Nagar, Madurai") is shared during open discovery.
- **Document Protection:** KYC verification documents (Aadhar, Trade License) are stored privately and accessible only to authorized administrators for compliance screening.

## 3. Financial & Payment Safeguards
- **Server-Authoritative Pricing:** Client-submitted amounts are never trusted. All totals are computed server-side in integer paise.
- **Razorpay Signature Verification:** HMAC-SHA256 signature verification server-side prior to marking any payment as paid.
