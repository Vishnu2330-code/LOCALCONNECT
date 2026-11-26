# LOCALCONNECT — Database Architecture & Schema Specification

## 1. Database Engine
- **Engine:** MongoDB v7.0+
- **Driver:** Mongoose v8.9
- **Geospatial Engine:** 2dsphere indexing on GeoJSON `Point` coordinates `[longitude, latitude]`.

## 2. Key Collections & Mongoose Schemas

### `users`
| Field | Type | Modifiers | Description |
|-------|------|-----------|-------------|
| `_id` | ObjectId | Primary Key | User record identifier |
| `fullName` | String | Required | Full name of customer or technician |
| `email` | String | Required, Unique, Lowercase | User email address |
| `phone` | String | Required, Unique | 10-digit Indian phone number |
| `passwordHash` | String | Required | Bcrypt password hash |
| `role` | String | Enum (`customer`, `provider`, `admin`) | Authorization role |
| `preferredLanguage`| String | Enum (`en`, `ta`) | English or Tamil |
| `isActive` | Boolean | Default `true` | Account suspension status |
| `refreshTokens` | Array | Objects `{ tokenHash, expiresAt }` | Hashed refresh token sessions |

### `providerprofiles`
| Field | Type | Index | Description |
|-------|------|-------|-------------|
| `userId` | ObjectId | Unique | Reference to `User` |
| `businessName` | String | Required | Trading or business name |
| `category` | String | Indexed | Service category slug (e.g. `electrician`) |
| `experienceYears` | Number | — | Years of professional experience |
| `location` | GeoJSON Point | **2dsphere** | `[lng, lat]` coordinates in Madurai |
| `serviceRadiusKm`| Number | Default `15` | Coverage radius from center |
| `ratingAvg` | Number | Default `0` | Mean rating from completed bookings (1.0 to 5.0) |
| `ratingCount` | Number | Default `0` | Count of eligible reviews |
| `verificationStatus` | String | Indexed | `draft`, `submitted`, `under_review`, `approved`, `rejected` |
| `verificationDocuments` | Array | — | List of `{ docType, docUrl, verified }` |

### `slotreservations`
Ensures strict concurrency protection against double-booking collisions.
- **Index:** Compound unique index on `{ providerId: 1, bookingDate: 1, startTime: 1, status: 1 }`
- **TTL Index:** Automatic expiration on `expiresAt` (10-minute hold window).

### `bookings`
| Field | Type | Description |
|-------|------|-------------|
| `bookingNumber` | String (Unique) | Human-readable identifier e.g. `LC-4821` |
| `customerId` | ObjectId | Reference to customer `User` |
| `providerId` | ObjectId | Reference to provider `User` |
| `serviceId` | ObjectId | Reference to `Service` |
| `categorySlug` | String | Category slug |
| `scheduledDate` | String | `YYYY-MM-DD` |
| `slotStartTime` | String | `HH:mm` |
| `slotEndTime` | String | `HH:mm` |
| `status` | String | `requested`, `accepted`, `on_the_way`, `arrived`, `in_progress`, `completed`, `cancelled` |
| `customerAddress` | Object | Full address snapshot and GeoJSON coordinates |
| `pricing` | Object | `baseChargePaise`, `visitChargePaise`, `platformFeePaise`, `totalAmountPaise` |
| `paymentStatus` | String | `unpaid`, `pending`, `authorized`, `paid` |
| `startVerificationCode` | String | 4-digit OTP for safety start |

### `ledgerentries`
Immutable double-entry transaction record:
- `grossPaise`: Total amount paid by customer
- `platformFeePaise`: 10% marketplace revenue
- `providerNetPaise`: 90% provider earnings
- `status`: `available_for_settlement`, `settled`
