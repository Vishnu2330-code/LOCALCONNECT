import { ProviderProfile } from '../models/ProviderProfile.js';
import { SlotReservation } from '../models/SlotReservation.js';
import { Booking } from '../models/Booking.js';

/**
 * Calculates provider availability slots for a given date.
 * Excludes already confirmed bookings and currently reserved slots.
 */
export const getProviderDailySlots = async (providerId, dateString) => {
  const profile = await ProviderProfile.findOne({ userId: providerId });
  if (!profile) {
    throw new Error('Provider profile not found');
  }

  const { start, end, slotDurationMinutes = 90 } = profile.workingHours;
  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);

  const startTotalMinutes = startH * 60 + startM;
  const endTotalMinutes = endH * 60 + endM;

  const generatedSlots = [];
  let current = startTotalMinutes;

  while (current + slotDurationMinutes <= endTotalMinutes) {
    const slotStartH = Math.floor(current / 60).toString().padStart(2, '0');
    const slotStartM = (current % 60).toString().padStart(2, '0');
    const slotEndMins = current + slotDurationMinutes;
    const slotEndH = Math.floor(slotEndMins / 60).toString().padStart(2, '0');
    const slotEndM = (slotEndMins % 60).toString().padStart(2, '0');

    generatedSlots.push({
      startTime: `${slotStartH}:${slotStartM}`,
      endTime: `${slotEndH}:${slotEndM}`,
      isAvailable: true,
    });

    current += slotDurationMinutes;
  }

  // Find existing bookings for this provider on this date
  const bookedAppointments = await Booking.find({
    providerId,
    scheduledDate: dateString,
    status: { $nin: ['rejected', 'cancelled', 'expired'] },
  }).select('slotStartTime');

  // Find active temporary slot reservations
  const activeReservations = await SlotReservation.find({
    providerId,
    bookingDate: dateString,
    status: { $in: ['reserved', 'confirmed'] },
    expiresAt: { $gt: new Date() },
  }).select('startTime');

  const unavailableStarts = new Set([
    ...bookedAppointments.map((b) => b.slotStartTime),
    ...activeReservations.map((r) => r.startTime),
  ]);

  return generatedSlots.map((slot) => ({
    ...slot,
    isAvailable: !unavailableStarts.has(slot.startTime),
  }));
};

/**
 * Atomically reserves a slot for 10 minutes to prevent race conditions
 */
export const reserveSlotAtomically = async (providerId, customerId, bookingDate, startTime, endTime) => {
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes temporary hold

  // Try to create the reservation document. Unique index will reject collision.
  try {
    const reservation = await SlotReservation.create({
      providerId,
      customerId,
      bookingDate,
      startTime,
      endTime,
      expiresAt,
      status: 'reserved',
    });
    return reservation;
  } catch (error) {
    if (error.code === 11000) {
      throw new Error('This appointment slot was just selected by another customer. Please choose another slot.');
    }
    throw error;
  }
};
