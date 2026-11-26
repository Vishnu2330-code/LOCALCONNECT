# LOCALCONNECT — Automated Testing Suite

## 1. Test Architecture
The test suite is built on **Vitest** and **Supertest** targeting the live backend REST API and MongoDB data models:
- Currency and Integer Paise verification
- State Machine Transition constraints
- Authentication and Role Guards
- Atomic Slot Reservation and Concurrency Collision Protection

## 2. Running Automated Tests
```bash
# Run all server integration and unit tests
npm run test:server
```

## 3. Verified Test Results
```
 Test Files  3 passed (3)
      Tests  12 passed (12)
   Duration  922ms

 ✓ tests/pricing.test.js (5 tests)
   - calculates booking totals in integer paise
   - calculates 10% marketplace commission and 90% provider earnings
   - formats Indian Rupee (INR) currency strings correctly
   - allows valid forward state transitions
   - prevents terminal states from reverting or advancing

 ✓ tests/auth.test.js (5 tests)
   - GET /health returns healthy status
   - POST /api/v1/auth/login validates credentials and returns JWT
   - POST /api/v1/auth/login rejects invalid passwords
   - POST /api/v1/auth/admin/login enforces admin role
   - POST /api/v1/auth/admin/login succeeds with administrator credentials

 ✓ tests/booking.test.js (2 tests)
   - successfully reserves an available slot atomically
   - prevents concurrent double-booking collision when 2 customers select identical slot
```
