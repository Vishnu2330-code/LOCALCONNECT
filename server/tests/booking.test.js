import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';
import config from '../src/config/env.js';
import { reserveSlotAtomically } from '../src/services/availabilityService.js';
import { SlotReservation } from '../src/models/SlotReservation.js';
import { ProviderProfile } from '../src/models/ProviderProfile.js';
import { User } from '../src/models/User.js';

describe('Atomic Booking & Slot Concurrency Protection', () => {
  let app;
  let testProviderUser;
  let testCustomer1;
  let testCustomer2;

  beforeAll(async () => {
    await mongoose.connect(config.mongodbUri);
    app = createApp();
    await SlotReservation.syncIndexes();

    testProviderUser = await User.findOne({ role: 'provider' });
    testCustomer1 = await User.findOne({ email: 'karthik@example.com' });
    testCustomer2 = await User.findOne({ email: 'priya@example.com' });
  });

  afterAll(async () => {
    await SlotReservation.deleteMany({ bookingDate: '2026-12-01' });
    await mongoose.disconnect();
  });

  it('successfully reserves an available slot atomically', async () => {
    const reservation = await reserveSlotAtomically(
      testProviderUser._id,
      testCustomer1._id,
      '2026-12-01',
      '09:00',
      '10:30'
    );

    expect(reservation).toBeDefined();
    expect(reservation.status).toBe('reserved');
  });

  it('prevents concurrent double-booking collision when 2 customers select identical slot', async () => {
    // Attempt second reservation for identical provider, date and slot time
    await expect(
      reserveSlotAtomically(
        testProviderUser._id,
        testCustomer2._id,
        '2026-12-01',
        '09:00',
        '10:30'
      )
    ).rejects.toThrow(/slot was just selected by another customer/);
  });
});
