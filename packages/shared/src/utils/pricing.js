/**
 * All money values in LOCALCONNECT are stored as integer Paise (1 INR = 100 Paise)
 * to prevent floating point inaccuracies.
 */

export const paiseToRupees = (paise) => {
  return Number((paise / 100).toFixed(2));
};

export const rupeesToPaise = (rupees) => {
  return Math.round(Number(rupees) * 100);
};

export const formatINR = (paise) => {
  const rupees = (paise / 100).toFixed(2);
  const parts = rupees.split('.');
  let integerPart = parts[0];
  const decimalPart = parts[1];
  
  // Format Indian number system (e.g. 1,00,000)
  const lastThree = integerPart.substring(integerPart.length - 3);
  const otherNumbers = integerPart.substring(0, integerPart.length - 3);
  if (otherNumbers !== '') {
    integerPart = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree;
  } else {
    integerPart = lastThree;
  }

  return `₹${integerPart}${decimalPart !== '00' ? '.' + decimalPart : ''}`;
};

export const calculatePlatformCommission = (servicePaise, commissionPercentage = 10) => {
  const platformRevenuePaise = Math.round((servicePaise * commissionPercentage) / 100);
  const providerEarningsPaise = servicePaise - platformRevenuePaise;
  return {
    servicePaise,
    commissionPercentage,
    platformRevenuePaise,
    providerEarningsPaise,
  };
};

export const calculateBookingTotal = ({
  baseChargePaise = 0,
  visitChargePaise = 0,
  additionalQuotationsPaise = 0,
  discountPaise = 0,
  platformFeePaise = 2900, // ₹29 platform fee
}) => {
  const subtotalPaise = baseChargePaise + visitChargePaise + additionalQuotationsPaise;
  const netPaise = Math.max(0, subtotalPaise - discountPaise);
  const totalAmountPaise = netPaise + platformFeePaise;
  return {
    baseChargePaise,
    visitChargePaise,
    additionalQuotationsPaise,
    subtotalPaise,
    discountPaise,
    platformFeePaise,
    totalAmountPaise,
  };
};
