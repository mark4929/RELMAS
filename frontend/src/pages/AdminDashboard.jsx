import { useEffect, useState } from 'react';
import { fetchAdminStats } from '../services/dashboardService';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchAdminStats().then(res => setStats(res.data));
  }, []);

  return stats ? (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <p><strong>Total Users:</strong> {stats.total_users}</p>
      <p><strong>Total Services:</strong> {stats.total_services}</p>
      <p><strong>Total Bookings:</strong> {stats.total_bookings}</p>
    </div>
  ) : <p className="text-center mt-10">Loading...</p>;
};

export default AdminDashboard;
