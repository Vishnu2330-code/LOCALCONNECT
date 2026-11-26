import { describe, it, expect } from 'vitest';
import {
  calculateBookingTotal,
  calculatePlatformCommission,
  formatINR,
  VALID_BOOKING_TRANSITIONS,
  BOOKING_STATUS,
} from '@localconnect/shared';

describe('Pricing, Currency & Commission Calculations', () => {
  it('correctly calculates booking totals in integer paise', () => {
    const result = calculateBookingTotal({
      baseChargePaise: 29900, // ₹299
      visitChargePaise: 9900,  // ₹99
      additionalQuotationsPaise: 50000, // ₹500
      platformFeePaise: 2900,  // ₹29
    });

    expect(result.subtotalPaise).toBe(89800); // 299 + 99 + 500 = 89800
    expect(result.totalAmountPaise).toBe(92700); // 89800 + 2900 = 92700 (₹927.00)
  });

  it('correctly calculates 10% marketplace commission and 90% provider earnings', () => {
    // Example from specification Section 16:
    // Service amount: ₹1,000 (100000 paise)
    // Platform commission: 10% (10000 paise = ₹100)
    // Provider earnings: ₹900 (90000 paise)
    const result = calculatePlatformCommission(100000, 10);
    expect(result.platformRevenuePaise).toBe(10000);
    expect(result.providerEarningsPaise).toBe(90000);
  });

  it('formats Indian Rupee (INR) currency strings correctly', () => {
    expect(formatINR(29900)).toBe('₹299');
    expect(formatINR(100000)).toBe('₹1,000');
    expect(formatINR(15000000)).toBe('₹1,50,000');
  });
});

describe('Booking State Machine Validation', () => {
  it('allows valid forward state transitions', () => {
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.REQUESTED]).toContain(BOOKING_STATUS.ACCEPTED);
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.ACCEPTED]).toContain(BOOKING_STATUS.ON_THE_WAY);
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.ON_THE_WAY]).toContain(BOOKING_STATUS.ARRIVED);
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.ARRIVED]).toContain(BOOKING_STATUS.IN_PROGRESS);
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.IN_PROGRESS]).toContain(BOOKING_STATUS.COMPLETED);
  });

  it('prevents terminal states from reverting or advancing', () => {
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.COMPLETED]).toEqual([]);
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.CANCELLED]).toEqual([]);
    expect(VALID_BOOKING_TRANSITIONS[BOOKING_STATUS.REJECTED]).toEqual([]);
  });
});
