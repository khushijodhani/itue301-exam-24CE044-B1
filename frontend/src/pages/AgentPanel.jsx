import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AgentPanel() {
  const { role } = useAuth();

  if (role !== 'agent') {
    return <Navigate to="/my-parcels" replace />;
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Agent Operations Panel</h1>
          <p className="page-subtitle">
            Restricted workspace for courier agents to manage parcel transitions and hubs.
          </p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>
          Parcel Status Updates
        </h2>
        <p style={{ color: '#64748b', marginBottom: '1rem' }}>
          Placeholder for agent status progression controls (booked → in-transit →
          out-for-delivery → delivered) and hub availability updates.
        </p>
        <div className="alert alert-info" style={{ marginBottom: 0 }}>
          Agent-only tools active. Use API endpoints{' '}
          <code>PATCH /api/v1/parcels/:id/status</code> and{' '}
          <code>PATCH /api/v1/hubs/:id</code> to manage operations.
        </div>
      </div>
    </section>
  );
}
