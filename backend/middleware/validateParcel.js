const VALID_SERVICE_TYPES = ['standard', 'express'];

function validateParcel(req, res, next) {
  const { destinationCity, weightKg, serviceType } = req.body;

  if (typeof destinationCity !== 'string' || destinationCity.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'destinationCity is required and must be a non-empty string.',
    });
  }

  if (
    typeof weightKg !== 'number' ||
    Number.isNaN(weightKg) ||
    !Number.isFinite(weightKg)
  ) {
    return res.status(400).json({
      success: false,
      message: 'weightKg must be a valid number.',
    });
  }

  if (weightKg < 0.1 || weightKg > 30) {
    return res.status(400).json({
      success: false,
      message: 'weightKg must be between 0.1 and 30 kg.',
    });
  }

  if (!VALID_SERVICE_TYPES.includes(serviceType)) {
    return res.status(400).json({
      success: false,
      message: 'serviceType must be either "standard" or "express".',
    });
  }

  return next();
}

module.exports = validateParcel;
