import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import config from '../config/env.js';
import { User } from '../models/User.js';
import { ProviderProfile } from '../models/ProviderProfile.js';
import { Address } from '../models/Address.js';
import { Category } from '../models/Category.js';
import { Service } from '../models/Service.js';
import { Booking } from '../models/Booking.js';
import { Review } from '../models/Review.js';
import { Payment } from '../models/Payment.js';
import { LedgerEntry } from '../models/LedgerEntry.js';
import { INITIAL_CATEGORIES } from '@localconnect/shared';

const seedDatabase = async () => {
  await connectDB();
  console.log('[Seed] Connected to database. Purging development collections...');

  await Promise.all([
    User.deleteMany({}),
    ProviderProfile.deleteMany({}),
    Address.deleteMany({}),
    Category.deleteMany({}),
    Service.deleteMany({}),
    Booking.deleteMany({}),
    Review.deleteMany({}),
    Payment.deleteMany({}),
    LedgerEntry.deleteMany({}),
  ]);

  console.log('[Seed] Collections cleared.');

  // 1. Create Initial Administrator
  const admin = await User.create({
    fullName: 'LOCALCONNECT Super Administrator',
    email: config.adminEmail,
    phone: '9876500001',
    passwordHash: config.adminPassword,
    role: 'admin',
    preferredLanguage: 'en',
    isActive: true,
    isEmailVerified: true,
  });
  console.log(`[Seed] Created Administrator: ${admin.email}`);

  // 2. Create Sample Customers
  const customer1 = await User.create({
    fullName: 'Karthik Subramanian (Sample Customer)',
    email: 'karthik@example.com',
    phone: '9876543210',
    passwordHash: 'CustomerPass123!',
    role: 'customer',
    preferredLanguage: 'en',
    isActive: true,
    isEmailVerified: true,
  });

  const customer2 = await User.create({
    fullName: 'Priya Rajendran (Sample Customer)',
    email: 'priya@example.com',
    phone: '9876543211',
    passwordHash: 'CustomerPass123!',
    role: 'customer',
    preferredLanguage: 'ta',
    isActive: true,
    isEmailVerified: true,
  });

  // Create sample customer address in Madurai
  await Address.create({
    userId: customer1._id,
    title: 'Home',
    addressLine1: '45, KK Nagar Main Road',
    addressLine2: 'Near District Court',
    landmark: 'Opposite Walkers Club',
    locality: 'KK Nagar',
    city: 'Madurai',
    pincode: '625020',
    location: {
      type: 'Point',
      coordinates: [78.1415, 9.9328], // [lng, lat]
    },
    isDefault: true,
  });
  console.log('[Seed] Created Sample Customers and Addresses.');

  // 3. Seed Initial Categories
  const createdCategories = await Category.insertMany(
    INITIAL_CATEGORIES.map((c, idx) => ({
      name: c.name,
      nameTa: c.nameTa,
      slug: c.id,
      icon: c.icon,
      description: c.description,
      descriptionTa: c.descriptionTa,
      baseCommissionPercentage: 10,
      startingPricePaise: c.startingPricePaise,
      displayOrder: idx + 1,
      isActive: true,
    }))
  );
  console.log(`[Seed] Created ${createdCategories.length} Categories.`);

  // 4. Create Sample Service Providers
  const providersData = [
    {
      name: 'Ramesh Kumar (Sample Tech)',
      email: 'ramesh.electric@example.com',
      phone: '9876543220',
      businessName: 'SparkWave Electrical Works (Sample)',
      bio: 'Licensed A-grade wireman with 10+ years experience in domestic wiring, DB dressing, and high-voltage repairs in Madurai.',
      category: 'electrician',
      experienceYears: 10,
      coordinates: [78.138, 9.935],
      ratingAvg: 4.9,
      ratingCount: 38,
      status: 'approved',
    },
    {
      name: 'Senthil Nathan (Sample Tech)',
      email: 'senthil.plumb@example.com',
      phone: '9876543221',
      businessName: 'Apex Hydro Plumbing & Sanitaries (Sample)',
      bio: 'Specialist in bathroom fixtures, underground pipeline leak detection, and solar water heater connections.',
      category: 'plumber',
      experienceYears: 8,
      coordinates: [78.125, 9.92],
      ratingAvg: 4.8,
      ratingCount: 29,
      status: 'approved',
    },
    {
      name: 'Muthu Vijay (Sample Tech)',
      email: 'muthu.ac@example.com',
      phone: '9876543222',
      businessName: 'FrostAir AC Solutions & Repair (Sample)',
      bio: 'Certified HVAC technician specializing in inverter split AC jet washing, leak testing, and fast cooling diagnostics.',
      category: 'ac-repair',
      experienceYears: 7,
      coordinates: [78.142, 9.931],
      ratingAvg: 4.9,
      ratingCount: 45,
      status: 'approved',
    },
    {
      name: 'Anitha Lakshmi (Sample Tech)',
      email: 'anitha.clean@example.com',
      phone: '9876543223',
      businessName: 'PureClean Home & Kitchen Care (Sample)',
      bio: 'Eco-friendly deep cleaning team for modern apartments, tile scrubbing, and grease removal.',
      category: 'home-cleaning',
      experienceYears: 5,
      coordinates: [78.115, 9.925],
      ratingAvg: 4.7,
      ratingCount: 22,
      status: 'approved',
    },
    {
      name: 'Saravanan Auto (Sample Tech)',
      email: 'saravanan.bike@example.com',
      phone: '9876543224',
      businessName: 'SpeedMoto Doorstep Bike Clinic (Sample)',
      bio: 'Complete multi-brand two-wheeler doorstep service, engine tuning, brake adjustments, and oil change.',
      category: 'bike-service',
      experienceYears: 9,
      coordinates: [78.13, 9.94],
      ratingAvg: 4.8,
      ratingCount: 31,
      status: 'approved',
    },
    {
      name: 'Vignesh Murugan (Pending Verification)',
      email: 'vignesh.pending@example.com',
      phone: '9876543225',
      businessName: 'Vignesh Electricals & Fitting (Sample)',
      bio: 'Apprentice electrician seeking marketplace verification.',
      category: 'electrician',
      experienceYears: 2,
      coordinates: [78.12, 9.918],
      ratingAvg: 0,
      ratingCount: 0,
      status: 'submitted', // Under review for admin approval demo
    },
  ];

  const createdProviders = [];

  for (const p of providersData) {
    const user = await User.create({
      fullName: p.name,
      email: p.email,
      phone: p.phone,
      passwordHash: 'ProviderPass123!',
      role: 'provider',
      preferredLanguage: 'ta',
      isActive: true,
      isEmailVerified: true,
    });

    const profile = await ProviderProfile.create({
      userId: user._id,
      businessName: p.businessName,
      bio: p.bio,
      category: p.category,
      experienceYears: p.experienceYears,
      city: 'Madurai',
      serviceRadiusKm: 15,
      location: {
        type: 'Point',
        coordinates: p.coordinates,
      },
      ratingAvg: p.ratingAvg,
      ratingCount: p.ratingCount,
      verificationStatus: p.status,
      isAvailable: true,
      workingHours: {
        start: '09:00',
        end: '19:00',
        slotDurationMinutes: 90,
      },
      verificationDocuments: [
        { docType: 'aadhar', docUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400', verified: p.status === 'approved' },
        { docType: 'trade_license', docUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=400', verified: p.status === 'approved' },
      ],
    });

    createdProviders.push({ user, profile });
  }
  console.log(`[Seed] Created ${createdProviders.length} Providers.`);

  // 5. Create Sample Services for Approved Providers
  const servicesData = [
    {
      providerIdx: 0, // Electrician
      categorySlug: 'electrician',
      name: 'Complete Switchboard & Wiring Inspection',
      nameTa: 'சுவிட்ச்போர்டு மற்றும் வயரிங் முழு ஆய்வு',
      description: 'Thorough diagnosis of short circuits, MCB tripping, loose wiring, and socket replacements.',
      pricingType: 'fixed',
      basePricePaise: 29900,
      visitChargePaise: 9900,
      estimatedDurationMinutes: 60,
      included: ['Inspection of all main switches', 'Voltage leak test', 'Minor wire tightening'],
      excluded: ['Cost of spare parts or replacement switches'],
    },
    {
      providerIdx: 0,
      categorySlug: 'electrician',
      name: 'Ceiling Fan Installation & Repair',
      nameTa: 'சீலிங் ஃபேன் பொருத்துதல் மற்றும் பழுதுபார்த்தல்',
      description: 'Professional balancing, new hook installation, capacitor replacement, and silent running tune-up.',
      pricingType: 'fixed',
      basePricePaise: 19900,
      visitChargePaise: 9900,
      estimatedDurationMinutes: 45,
      included: ['Unmounting/mounting', 'Capacitor testing', 'Speed regulator check'],
    },
    {
      providerIdx: 1, // Plumber
      categorySlug: 'plumber',
      name: 'Tap & Pipeline Leakage Repair',
      nameTa: 'குழாய் கசிவு மற்றும் வால்வு சரிசெய்தல்',
      description: 'Fix dripping taps, damaged washers, leaking joints, and flush valve replacements.',
      pricingType: 'fixed',
      basePricePaise: 24900,
      visitChargePaise: 9900,
      estimatedDurationMinutes: 45,
      included: ['Thread sealing', 'Washer replacement', 'Pressure check'],
    },
    {
      providerIdx: 2, // AC Repair
      categorySlug: 'ac-repair',
      name: 'Split AC Deep Jet Cleaning & Service',
      nameTa: 'ஸ்பிளிட் ஏசி ஜெட் வாட்டர் சர்வீஸ்',
      description: 'High-pressure foam and water jet cleaning of indoor and outdoor condenser coils, filter sanitation, and gas check.',
      pricingType: 'fixed',
      basePricePaise: 49900,
      visitChargePaise: 14900,
      estimatedDurationMinutes: 90,
      included: ['Indoor blower wash', 'Outdoor coil jet cleaning', 'Drain pipe flushing', 'Operating amp check'],
    },
    {
      providerIdx: 3, // Cleaning
      categorySlug: 'home-cleaning',
      name: 'Deep Kitchen Degreasing & Sanitation',
      nameTa: 'சமையலறை எண்ணெய் கறை நீக்கம் & ஆழ்ந்த சுத்தம்',
      description: 'Complete removal of grease on tiles, exhaust chimneys, countertops, and stainless steel sink polishing.',
      pricingType: 'fixed',
      basePricePaise: 89900,
      visitChargePaise: 0,
      estimatedDurationMinutes: 120,
      included: ['Chimney filter scrub', 'Countertop sanitation', 'Tile grout cleaning'],
    },
    {
      providerIdx: 4, // Bike service
      categorySlug: 'bike-service',
      name: 'Doorstep Bike General Service & Tune-up',
      nameTa: 'வீட்டு வாசலில் பைக் முழு சர்வீஸ்',
      description: 'Engine oil replacement, spark plug cleaning, carburetor tuning, brake adjustment, and chain lubrication.',
      pricingType: 'fixed',
      basePricePaise: 39900,
      visitChargePaise: 0,
      estimatedDurationMinutes: 75,
      included: ['Engine oil change labor', 'Chain adjustment & lube', 'Brake drum cleaning', 'Air filter wash'],
    },
  ];

  const createdServices = [];
  for (const s of servicesData) {
    const providerUser = createdProviders[s.providerIdx].user;
    const srv = await Service.create({
      providerId: providerUser._id,
      categorySlug: s.categorySlug,
      name: s.name,
      nameTa: s.nameTa,
      description: s.description,
      pricingType: s.pricingType,
      basePricePaise: s.basePricePaise,
      visitChargePaise: s.visitChargePaise,
      estimatedDurationMinutes: s.estimatedDurationMinutes,
      included: s.included,
      excluded: s.excluded || [],
    });
    createdServices.push(srv);
  }
  console.log(`[Seed] Created ${createdServices.length} Services.`);

  // 6. Create Sample Completed Booking with Payment, Ledger & Review
  const sampleBooking = await Booking.create({
    bookingNumber: 'LC-SAMPLE-1001',
    customerId: customer1._id,
    providerId: createdProviders[0].user._id,
    serviceId: createdServices[0]._id,
    categorySlug: 'electrician',
    scheduledDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    slotStartTime: '10:00',
    slotEndTime: '11:30',
    status: 'completed',
    customerAddress: {
      title: 'Home',
      addressLine1: '45, Avinashi Main Road, Kumaran Nagar',
      locality: 'Avinashi Road',
      city: 'Madurai',
      pincode: '641602',
      coordinates: [77.3411, 11.1085],
    },
    pricing: {
      baseChargePaise: 29900,
      visitChargePaise: 9900,
      additionalQuotationsPaise: 0,
      discountPaise: 0,
      platformFeePaise: 2900,
      totalAmountPaise: 42700, // ₹427
      commissionPercentage: 10,
      platformRevenuePaise: 3980,
      providerEarningsPaise: 35820,
    },
    paymentStatus: 'paid',
    paymentMethod: 'razorpay_upi',
    completionConfirmedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    statusHistory: [
      { status: 'requested', updatedBy: customer1._id },
      { status: 'accepted', updatedBy: createdProviders[0].user._id },
      { status: 'in_progress', updatedBy: createdProviders[0].user._id },
      { status: 'completed', updatedBy: createdProviders[0].user._id },
    ],
  });

  // Create payment record
  const samplePayment = await Payment.create({
    bookingId: sampleBooking._id,
    customerId: customer1._id,
    providerId: createdProviders[0].user._id,
    razorpayOrderId: 'order_sample_seed_001',
    razorpayPaymentId: 'pay_sample_seed_001',
    razorpaySignature: 'sample_verified_sig',
    amountPaise: 42700,
    currency: 'INR',
    status: 'paid',
    method: 'upi',
  });

  // Create provider ledger entry
  await LedgerEntry.create({
    providerId: createdProviders[0].user._id,
    bookingId: sampleBooking._id,
    paymentId: samplePayment._id,
    type: 'credit',
    grossPaise: 42700,
    platformFeePaise: 3980,
    providerNetPaise: 35820,
    status: 'available_for_settlement',
  });

  // Create genuine review
  await Review.create({
    bookingId: sampleBooking._id,
    providerId: createdProviders[0].user._id,
    customerId: customer1._id,
    rating: 5,
    reviewText: 'Prompt arrival at KK Nagar! Ramesh identified the MCB tripping issue immediately and fixed the loose wiring safely. Highly recommended for Madurai residents.',
    providerResponse: 'Thank you Karthik! Glad to solve your electrical issue promptly.',
    providerRespondedAt: new Date(),
  });

  // 7. Create Active Upcoming Booking
  await Booking.create({
    bookingNumber: 'LC-SAMPLE-1002',
    customerId: customer2._id,
    providerId: createdProviders[2].user._id, // AC Repair
    serviceId: createdServices[3]._id,
    categorySlug: 'ac-repair',
    scheduledDate: new Date().toISOString().split('T')[0], // Today
    slotStartTime: '14:00',
    slotEndTime: '15:30',
    status: 'accepted',
    customerAddress: {
      title: 'Home',
      addressLine1: '12, Palladam Road, Near Old Bus Stand',
      locality: 'Palladam Road',
      city: 'Madurai',
      pincode: '641604',
      coordinates: [77.348, 11.095],
    },
    pricing: {
      baseChargePaise: 49900,
      visitChargePaise: 14900,
      additionalQuotationsPaise: 0,
      discountPaise: 0,
      platformFeePaise: 2900,
      totalAmountPaise: 67700, // ₹677
      commissionPercentage: 10,
      platformRevenuePaise: 6480,
      providerEarningsPaise: 58320,
    },
    paymentStatus: 'unpaid',
    paymentMethod: 'razorpay_upi',
    statusHistory: [
      { status: 'requested', updatedBy: customer2._id },
      { status: 'accepted', updatedBy: createdProviders[2].user._id },
    ],
  });

  console.log('[Seed] Database seeding completed successfully!');
  await mongoose.disconnect();
  process.exit(0);
};

seedDatabase().catch((err) => {
  console.error('[Seed Error]:', err);
  process.exit(1);
});
