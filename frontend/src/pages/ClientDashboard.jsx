import { useEffect, useState } from 'react';
import { fetchClientStats } from '../services/dashboardService';

const ClientDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchClientStats().then(res => setStats(res.data));
  }, []);

  return stats ? (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Client Dashboard</h2>
      <p><strong>Total Bookings:</strong> {stats.total_bookings}</p>
    </div>
  ) : <p className="text-center mt-10">Loading...</p>;
};

export default ClientDashboard;
