const NEXT_STATUS_MAP = {
  booked: 'in-transit',
  'in-transit': 'out-for-delivery',
  'out-for-delivery': 'delivered',
};

function calculateParcelCharge(weightKg, serviceType) {
  const baseCharge = 50 + 20 * weightKg;
  const finalCharge = serviceType === 'express' ? baseCharge * 1.5 : baseCharge;
  return Math.round(finalCharge);
}

function generateTrackingId() {
  const randomDigits = Math.floor(100 + Math.random() * 900);
  return `SP${Date.now()}${randomDigits}`;
}

function getNextAllowedStatus(currentStatus) {
  return NEXT_STATUS_MAP[currentStatus] || null;
}

module.exports = {
  calculateParcelCharge,
  generateTrackingId,
  getNextAllowedStatus,
};
