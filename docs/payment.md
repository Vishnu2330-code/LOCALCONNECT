# LOCALCONNECT — Payment Integration & Ledger Accounting

## 1. Razorpay Integration
LOCALCONNECT integrates Razorpay for payment processing:
- **Currency:** Indian Rupee (INR ₹)
- **Monetary Unit:** Integer Paise (1 INR = 100 Paise) to completely eliminate floating-point calculation discrepancies.
- **Supported Methods:** UPI (Google Pay, PhonePe, Paytm, BHIM), Debit/Credit Cards, Net Banking, and Cash on Service Completion.

### Workflow
1. Customer initiates payment on `/customer/payment/:bookingId`.
2. Backend validates booking ownership and creates an authorized Razorpay Order with a unique receipt reference (`RCP-...`).
3. Razorpay Checkout modal opens on web or native app.
4. After payment completion, the client returns `{ razorpay_order_id, razorpay_payment_id, razorpay_signature }`.
5. Backend cryptographically verifies the signature:
   ```javascript
   const generatedSignature = crypto
     .createHmac('sha256', config.razorpayKeySecret)
     .update(`${orderId}|${paymentId}`)
     .digest('hex');
   ```
6. On successful verification, the booking is marked as `paid`, and an immutable credit ledger entry is posted for the provider.

## 2. Commission Ledger Architecture
- **Marketplace Commission Rule:** 10% platform fee, 90% provider earnings.
- **Example:**
  - Base Service: ₹299.00 (29,900 paise)
  - Visit Charge: ₹99.00 (9,900 paise)
  - Safety & Platform Fee: ₹29.00 (2,900 paise)
  - Total Billed: ₹427.00 (42,700 paise)
  - Platform Revenue: ₹39.80 (3,980 paise)
  - Provider Net Earnings: ₹358.20 (35,820 paise)
