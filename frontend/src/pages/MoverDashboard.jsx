import { useEffect, useState } from 'react';
import { fetchMoverStats } from '../services/dashboardService';

const MoverDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchMoverStats().then(res => setStats(res.data));
  }, []);

  return stats ? (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Mover Dashboard</h2>
      <p><strong>Services Provided:</strong> {stats.total_services}</p>
      <p><strong>Assigned Bookings:</strong> {stats.assigned_bookings}</p>
    </div>
  ) : <p className="text-center mt-10">Loading...</p>;
};

export default MoverDashboard;
