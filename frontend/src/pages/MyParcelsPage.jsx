import { useState } from 'react';
import ParcelCard from '../components/ParcelCard';

const STATUS_OPTIONS = [
  'All',
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

const INITIAL_PREVIEW_PARCELS = [
  {
    _id: 'preview-1',
    trackingId: 'SP173364000101',
    destinationCity: 'Mumbai',
    weightKg: 2.5,
    serviceType: 'express',
    status: 'booked',
    charge: 150,
  },
  {
    _id: 'preview-2',
    trackingId: 'SP173364000202',
    destinationCity: 'Bengaluru',
    weightKg: 4,
    serviceType: 'standard',
    status: 'in-transit',
    charge: 130,
  },
  {
    _id: 'preview-3',
    trackingId: 'SP173364000303',
    destinationCity: 'Pune',
    weightKg: 1.5,
    serviceType: 'express',
    status: 'out-for-delivery',
    charge: 120,
  },
  {
    _id: 'preview-4',
    trackingId: 'SP173364000404',
    destinationCity: 'Chennai',
    weightKg: 3,
    serviceType: 'standard',
    status: 'delivered',
    charge: 110,
  },
];

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState(INITIAL_PREVIEW_PARCELS);
  const [statusFilter, setStatusFilter] = useState('All');

  const handleCancel = (trackingId) => {
    setParcels((prev) =>
      prev.map((parcel) =>
        parcel.trackingId === trackingId
          ? { ...parcel, status: 'cancelled' }
          : parcel
      )
    );
  };

  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter);

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Parcels</h1>
          <p className="page-subtitle">
            View your booked shipments, filter by status, or cancel booked parcels.
          </p>
        </div>

        <div className="filter-bar">
          <label htmlFor="statusFilter" className="form-label" style={{ marginBottom: 0 }}>
            Status:
          </label>
          <select
            id="statusFilter"
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredParcels.length === 0 ? (
        <div className="empty-state">
          No parcels match the selected status filter.
        </div>
      ) : (
        <div className="parcel-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}
