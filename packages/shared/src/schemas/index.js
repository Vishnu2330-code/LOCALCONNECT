import { z } from 'zod';
import { USER_ROLES, BOOKING_STATUS, PRICING_TYPES } from '../constants/index.js';

export const customerRegisterSchema = z.object({
  fullName: z.string().min(2, 'Full name must have at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Must be a valid 10-digit Indian phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  preferredLanguage: z.enum(['en', 'ta']).default('en'),
});

export const providerRegisterSchema = z.object({
  fullName: z.string().min(2, 'Full name must have at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Must be a valid 10-digit Indian phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  businessName: z.string().min(2, 'Business or service name is required'),
  category: z.string().min(1, 'Primary service category is required'),
  experienceYears: z.number().min(0).max(50),
  city: z.string().default('Madurai'),
  preferredLanguage: z.enum(['en', 'ta']).default('en'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  role: z.enum([USER_ROLES.CUSTOMER, USER_ROLES.PROVIDER, USER_ROLES.ADMIN]).optional(),
});

export const createBookingSchema = z.object({
  serviceId: z.string().min(1, 'Service ID is required'),
  providerId: z.string().min(1, 'Provider ID is required'),
  scheduledDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date format must be YYYY-MM-DD'),
  slotStartTime: z.string().min(1, 'Slot start time is required (e.g. 10:00)'),
  slotEndTime: z.string().min(1, 'Slot end time is required (e.g. 11:30)'),
  customerAddress: z.object({
    addressLine1: z.string().min(3, 'Address line 1 is required'),
    addressLine2: z.string().optional(),
    landmark: z.string().optional(),
    locality: z.string().min(2, 'Locality is required'),
    city: z.string().default('Madurai'),
    pincode: z.string().regex(/^\d{6}$/, 'Must be a 6-digit postal code'),
    coordinates: z.array(z.number()).length(2), // [lng, lat]
  }),
  customerNotes: z.string().max(1000).optional(),
  paymentMethod: z.string().default('razorpay_upi'),
});

export const bookingStatusUpdateSchema = z.object({
  status: z.nativeEnum(BOOKING_STATUS),
  reason: z.string().optional(),
  startVerificationCode: z.string().optional(),
});

export const quotationCreateSchema = z.object({
  title: z.string().min(3, 'Quotation title is required'),
  description: z.string().min(5, 'Quotation description is required'),
  laborPaise: z.number().int().min(0),
  materialsPaise: z.number().int().min(0),
});

export const addressSchema = z.object({
  title: z.string().min(1, 'Address label (e.g. Home, Work) is required'),
  addressLine1: z.string().min(3, 'Address line 1 is required'),
  addressLine2: z.string().optional(),
  landmark: z.string().optional(),
  locality: z.string().min(2, 'Locality is required'),
  city: z.string().default('Madurai'),
  pincode: z.string().regex(/^\d{6}$/, 'Must be a 6-digit postal code'),
  coordinates: z.array(z.number()).length(2), // [lng, lat]
  isDefault: z.boolean().default(false),
});

export const reviewCreateSchema = z.object({
  rating: z.number().int().min(1).max(5),
  reviewText: z.string().min(3, 'Review text must be at least 3 characters'),
  photos: z.array(z.string().url()).optional(),
});

export const disputeCreateSchema = z.object({
  bookingId: z.string().min(1, 'Booking ID is required'),
  reason: z.string().min(5, 'Reason for dispute is required'),
  description: z.string().min(10, 'Detailed description is required'),
});
