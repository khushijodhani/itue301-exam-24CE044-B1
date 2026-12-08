const store = require('../utils/memoryStore');
const {
  calculateParcelCharge,
  generateTrackingId,
  getNextAllowedStatus,
} = require('../utils/parcelHelpers');

async function createParcel(req, res, next) {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    if (!originHubId) {
      return res.status(400).json({
        success: false,
        message: 'originHubId is required.',
      });
    }

    const hub = store.hubs.find((h) => h._id === originHubId);
    if (!hub) {
      return res.status(404).json({
        success: false,
        message: 'Origin hub not found.',
      });
    }

    if (!hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: 'Selected origin hub is currently non-operational.',
      });
    }

    // Calculate charge strictly on backend; ignore any client-supplied charge
    const charge = calculateParcelCharge(weightKg, serviceType);
    const trackingId = generateTrackingId();

    const newParcel = {
      _id: `parcel-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      trackingId,
      customerId: req.user.id,
      originHubId: { _id: hub._id, name: hub.name, city: hub.city },
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType,
      charge,
      status: 'booked',
      createdAt: new Date(),
    };

    store.parcels.push(newParcel);

    return res.status(201).json({
      success: true,
      parcel: newParcel,
    });
  } catch (err) {
    return next(err);
  }
}

async function getMyParcels(req, res, next) {
  try {
    const myParcels = store.parcels
      .filter((p) => p.customerId === req.user.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({
      success: true,
      parcels: myParcels,
    });
  } catch (err) {
    return next(err);
  }
}

async function cancelParcel(req, res, next) {
  try {
    const { id } = req.params;
    const parcel = store.parcels.find((p) => p._id === id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    if (parcel.customerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: only the parcel owner can cancel this parcel.',
      });
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only parcels with status "booked" can be cancelled.',
      });
    }

    parcel.status = 'cancelled';

    return res.status(200).json({
      success: true,
      parcel,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateParcelStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status: requestedStatus } = req.body;

    const parcel = store.parcels.find((p) => p._id === id);
    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    const expectedNext = getNextAllowedStatus(parcel.status);
    if (!expectedNext || requestedStatus !== expectedNext) {
      return res.status(400).json({
        success: false,
        message: expectedNext
          ? `Invalid status transition from "${parcel.status}" to "${requestedStatus}". Expected "${expectedNext}".`
          : `Parcel status "${parcel.status}" cannot be transitioned further.`,
      });
    }

    parcel.status = requestedStatus;

    return res.status(200).json({
      success: true,
      parcel,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
};
