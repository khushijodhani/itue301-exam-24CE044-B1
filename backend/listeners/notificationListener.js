const parcelEvents = require('../events/parcelEvents');

let registered = false;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function registerNotificationListeners() {
  if (registered) return;
  registered = true;

  parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
    try {
      console.log(
        `[NOTIFY] start ${new Date().toISOString()} | trackingId=${trackingId} | destination=${destinationCity} | email=${email}`
      );
      await delay(2000);
      console.log(
        `[NOTIFY] done ${new Date().toISOString()} | SMS sent for ${trackingId} to ${email}`
      );
    } catch (err) {
      console.error('[NOTIFY] error', err.message);
    }
  });
}

module.exports = { registerNotificationListeners };
