const STATUS_COLOR_MAP = {
  booked: {
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    border: '1px solid #93c5fd',
    label: 'booked',
  },
  'in-transit': {
    backgroundColor: '#ffedd5',
    color: '#c2410c',
    border: '1px solid #fdba74',
    label: 'in-transit',
  },
  'out-for-delivery': {
    backgroundColor: '#f3e8ff',
    color: '#7e22ce',
    border: '1px solid #d8b4fe',
    label: 'out-for-delivery',
  },
  delivered: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
    border: '1px solid #86efac',
    label: 'delivered',
  },
  cancelled: {
    backgroundColor: '#f3f4f6',
    color: '#4b5563',
    border: '1px solid #d1d5db',
    label: 'cancelled',
  },
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const statusStyle = STATUS_COLOR_MAP[status] || STATUS_COLOR_MAP.cancelled;

  return (
    <article className="parcel-card">
      <div className="parcel-card-top">
        <span className="tracking-id">{trackingId}</span>
        <div className="badges">
          {serviceType === 'express' && (
            <span className="badge badge-express">EXPRESS</span>
          )}
          <span
            className="badge"
            style={{
              backgroundColor: statusStyle.backgroundColor,
              color: statusStyle.color,
              border: statusStyle.border,
            }}
          >
            {statusStyle.label}
          </span>
        </div>
      </div>

      <div className="parcel-details">
        <div>
          <span className="parcel-detail-label">Destination City</span>
          <span className="parcel-detail-value">{destinationCity}</span>
        </div>
        <div>
          <span className="parcel-detail-label">Weight</span>
          <span className="parcel-detail-value">{weightKg} kg</span>
        </div>
        <div>
          <span className="parcel-detail-label">Service Type</span>
          <span className="parcel-detail-value">{serviceType}</span>
        </div>
        <div>
          <span className="parcel-detail-label">Charge</span>
          <span className="parcel-detail-value">₹{charge}</span>
        </div>
      </div>

      {status === 'booked' && typeof onCancel === 'function' && (
        <div className="parcel-actions">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}
