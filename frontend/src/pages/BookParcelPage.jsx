import { useState } from 'react';

const SAMPLE_HUBS = [
  { _id: 'hub-amd', name: 'Ahmedabad Central Hub', city: 'Ahmedabad', isOperational: true },
  { _id: 'hub-bom', name: 'Mumbai West Hub', city: 'Mumbai', isOperational: true },
  { _id: 'hub-del', name: 'Delhi North Hub (Maintenance)', city: 'Delhi', isOperational: false },
];

export default function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState(SAMPLE_HUBS[0]._id);
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Derived directly during rendering; not stored in state
  const numericWeight = Number(weightKg);
  const baseCharge =
    Number.isFinite(numericWeight) && numericWeight > 0
      ? 50 + 20 * numericWeight
      : 0;
  const estimatedCharge =
    baseCharge > 0
      ? Math.round(serviceType === 'express' ? baseCharge * 1.5 : baseCharge)
      : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!destinationCity.trim()) {
      setError('Destination city is required.');
      return;
    }

    if (!Number.isFinite(numericWeight) || numericWeight < 0.1 || numericWeight > 30) {
      setError('Weight must be between 0.1 kg and 30 kg.');
      return;
    }

    setMessage(
      `Parcel booking validated (Estimated charge: ₹${estimatedCharge}). API submission will be wired in Task 2.`
    );
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Book a Parcel</h1>
          <p className="page-subtitle">
            Enter shipment details to calculate live charges and create a booking.
          </p>
        </div>
      </div>

      <div className="card form-card">
        {error && <div className="alert alert-error">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="originHub" className="form-label">
              Origin Hub
            </label>
            <select
              id="originHub"
              className="form-select"
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
            >
              {SAMPLE_HUBS.map((hub) => (
                <option key={hub._id} value={hub._id}>
                  {hub.name} – {hub.city}
                  {!hub.isOperational ? ' (Non-Operational)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="destinationCity" className="form-label">
              Destination City
            </label>
            <input
              id="destinationCity"
              type="text"
              className="form-input"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="e.g. Bengaluru"
            />
          </div>

          <div className="form-group">
            <label htmlFor="weightKg" className="form-label">
              Weight (kg)
            </label>
            <input
              id="weightKg"
              type="number"
              step="0.1"
              min="0.1"
              max="30"
              className="form-input"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="serviceType" className="form-label">
              Service Type
            </label>
            <select
              id="serviceType"
              className="form-select"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="standard">Standard (₹50 + ₹20/kg)</option>
              <option value="express">Express (1.5× Standard)</option>
            </select>
          </div>

          <div className="estimate-box">
            <span className="estimate-label">Live Estimated Charge</span>
            <span className="estimate-value">₹{estimatedCharge}</span>
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Book Parcel
          </button>
        </form>
      </div>
    </section>
  );
}
