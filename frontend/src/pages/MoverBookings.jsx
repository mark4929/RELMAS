import { useEffect, useState } from 'react';
import { getMoverBookings, updateBookingStatus } from '../services/bookingService';

const MoverBookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const res = await getMoverBookings();
    setBookings(res.data);
  };

  const handleStatusChange = async (id, status) => {
    await updateBookingStatus(id, status);
    fetchBookings();
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-6 p-4">
      <h2 className="text-2xl font-bold mb-4">Assigned Bookings</h2>
      {bookings.length === 0 && <p>No bookings assigned yet.</p>}
      {bookings.map((b) => (
        <div key={b.id} className="border p-4 mb-3 rounded shadow">
          <p><strong>Client:</strong> {b.client_name}</p>
          <p><strong>Service:</strong> {b.service_title}</p>
          <p><strong>Address:</strong> {b.address}</p>
          <p><strong>Status:</strong> {b.status}</p>

          <div className="space-x-2 mt-2">
            {['confirmed', 'on-the-way', 'completed'].map(status => (
              <button
                key={status}
                onClick={() => handleStatusChange(b.id, status)}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoverBookings;
