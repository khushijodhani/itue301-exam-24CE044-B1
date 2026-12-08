const store = require('../utils/memoryStore');

async function getHubs(req, res, next) {
  try {
    return res.status(200).json({
      success: true,
      hubs: store.hubs,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateHub(req, res, next) {
  try {
    const { id } = req.params;
    const hub = store.hubs.find((h) => h._id === id);

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: 'Hub not found.',
      });
    }

    const { isOperational, name, city, pincode } = req.body;

    if (typeof isOperational === 'boolean') {
      hub.isOperational = isOperational;
    }
    if (typeof name === 'string' && name.trim()) {
      hub.name = name.trim();
    }
    if (typeof city === 'string' && city.trim()) {
      hub.city = city.trim();
    }
    if (typeof pincode === 'string' && /^\d{6}$/.test(pincode.trim())) {
      hub.pincode = pincode.trim();
    }

    return res.status(200).json({
      success: true,
      hub,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getHubs,
  updateHub,
};
