export const USER_ROLES = {
  GUEST: 'guest',
  CUSTOMER: 'customer',
  PROVIDER: 'provider',
  ADMIN: 'admin',
};

export const BOOKING_STATUS = {
  REQUESTED: 'requested',
  ACCEPTED: 'accepted',
  ON_THE_WAY: 'on_the_way',
  ARRIVED: 'arrived',
  IN_PROGRESS: 'in_progress',
  AWAITING_CONFIRMATION: 'awaiting_confirmation',
  COMPLETED: 'completed',
  REJECTED: 'rejected',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled',
};

export const VALID_BOOKING_TRANSITIONS = {
  [BOOKING_STATUS.REQUESTED]: [BOOKING_STATUS.ACCEPTED, BOOKING_STATUS.REJECTED, BOOKING_STATUS.CANCELLED, BOOKING_STATUS.EXPIRED],
  [BOOKING_STATUS.ACCEPTED]: [BOOKING_STATUS.ON_THE_WAY, BOOKING_STATUS.CANCELLED],
  [BOOKING_STATUS.ON_THE_WAY]: [BOOKING_STATUS.ARRIVED, BOOKING_STATUS.CANCELLED],
  [BOOKING_STATUS.ARRIVED]: [BOOKING_STATUS.IN_PROGRESS, BOOKING_STATUS.CANCELLED],
  [BOOKING_STATUS.IN_PROGRESS]: [BOOKING_STATUS.AWAITING_CONFIRMATION, BOOKING_STATUS.COMPLETED],
  [BOOKING_STATUS.AWAITING_CONFIRMATION]: [BOOKING_STATUS.COMPLETED],
  [BOOKING_STATUS.COMPLETED]: [],
  [BOOKING_STATUS.REJECTED]: [],
  [BOOKING_STATUS.EXPIRED]: [],
  [BOOKING_STATUS.CANCELLED]: [],
};

export const PAYMENT_STATUS = {
  UNPAID: 'unpaid',
  PENDING: 'pending',
  AUTHORIZED: 'authorized',
  PAID: 'paid',
  FAILED: 'failed',
  PARTIALLY_REFUNDED: 'partially_refunded',
  REFUNDED: 'refunded',
};

export const PAYMENT_METHODS = {
  RAZORPAY_UPI: 'razorpay_upi',
  RAZORPAY_CARD: 'razorpay_card',
  RAZORPAY_NETBANKING: 'razorpay_netbanking',
  CASH_AFTER_SERVICE: 'cash_after_service',
};

export const PRICING_TYPES = {
  FIXED: 'fixed',
  STARTING: 'starting',
  HOURLY: 'hourly',
  INSPECTION: 'inspection',
};

export const VERIFICATION_STATUS = {
  DRAFT: 'draft',
  SUBMITTED: 'submitted',
  UNDER_REVIEW: 'under_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  SUSPENDED: 'suspended',
};

export const INITIAL_CATEGORIES = [
  {
    id: 'electrician',
    name: 'Electrician',
    nameTa: 'மின்சார வல்லுநர்',
    icon: 'Zap',
    description: 'Wiring, switches, fan repair, circuit breakers & complete electrical setups.',
    descriptionTa: 'வயரிங், ஸ்விட்சுகள், ஃபேன் பழுதுபார்த்தல் மற்றும் முழு மின்சார பணிகள்.',
    startingPricePaise: 29900,
  },
  {
    id: 'plumber',
    name: 'Plumber',
    nameTa: 'குழாய் செப்பனிடுபவர்',
    icon: 'Droplet',
    description: 'Pipe leaks, taps, bathroom fittings, water heater installation & drainage.',
    descriptionTa: 'குழாய் கசிவு, புதிய குழாய் பொருத்துதல், பாத்ரூம் ஃபிட்டிங்ஸ் மற்றும் வடிகால் பணிகள்.',
    startingPricePaise: 24900,
  },
  {
    id: 'ac-repair',
    name: 'AC Installation & Repair',
    nameTa: 'ஏசி பொருத்துதல் மற்றும் பழுதுபார்ப்பு',
    icon: 'Wind',
    description: 'AC deep jet cleaning, gas charging, cooling issues & new unit installation.',
    descriptionTa: 'ஏசி ஜெட் வாட்டர் சர்வீஸ், கேஸ் ரீஃபில், குளிர்ச்சி சரிபார்த்தல் மற்றும் பொருத்துதல்.',
    startingPricePaise: 49900,
  },
  {
    id: 'home-cleaning',
    name: 'Home Cleaning',
    nameTa: 'வீடு சுத்தம் செய்தல்',
    icon: 'Sparkles',
    description: 'Deep house cleaning, kitchen & bathroom sanitation, floor scrubbing.',
    descriptionTa: 'முழு வீடு ஆழ்ந்த சுத்தம், சமையலறை, கழிவறை மற்றும் தரை பாலிஷ் பணிகள்.',
    startingPricePaise: 99900,
  },
  {
    id: 'bike-service',
    name: 'Bike Service & Repair',
    nameTa: 'இருசக்கர வாகன பழுதுபார்ப்பு',
    icon: 'Bike',
    description: 'Doorstep bike general service, oil change, brake tune-up & engine diagnostics.',
    descriptionTa: 'வீட்டு வாசலில் பைக் சர்வீஸ், ஆயில் மாற்றம், பிரேக் சர்வீஸ் மற்றும் ரிப்பேர்.',
    startingPricePaise: 39900,
  },
];

export const INITIAL_CITY = {
  name: 'Madurai',
  nameTa: 'மதுரை',
  state: 'Tamil Nadu',
  country: 'India',
  currency: 'INR',
  currencySymbol: '₹',
  timezone: 'Asia/Kolkata',
  // GeoJSON coordinates are [longitude, latitude] for Madurai center
  coordinates: [78.1198, 9.9252],
  localities: [
    'KK Nagar',
    'Anna Nagar',
    'Simmakkal',
    'Goripalayam',
    'Tallakulam',
    'Mattuthavani',
    'Villapuram',
    'Thirunagar',
    'Arapalayam',
    'Sellur',
    'Teppakulam',
    'Bye Pass Road',
    'Alagappan Nagar',
  ],
};
