import { useEffect, useState } from 'react';
import { getClientBookings } from '../services/bookingService';

const ClientBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getClientBookings().then(res => setBookings(res.data));
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-6 p-4">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map((b) => (
        <div key={b.id} className="border p-4 mb-3 rounded shadow">
          <p><strong>Service:</strong> {b.service_title}</p>
          <p><strong>Address:</strong> {b.address}</p>
          <p><strong>Status:</strong> {b.status}</p>
          <p><strong>Contact:</strong> {b.contact_number}</p>
          <p className="text-sm text-gray-600">Booked on: {new Date(b.booking_date).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default ClientBookings;
