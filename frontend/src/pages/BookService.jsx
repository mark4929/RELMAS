import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { createBooking } from '../services/bookingService';

const BookService = () => {
  const { id } = useParams(); // service ID
  const navigate = useNavigate();
  const [form, setForm] = useState({ address: '', contact_number: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createBooking({ ...form, service_id: id });
    alert('Booking placed!');
    navigate('/my-bookings');
  };

  return (
    <div className="max-w-md mx-auto mt-6 p-6 border">
      <h2 className="text-xl font-bold mb-4">Book This Service</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea placeholder="Address" required className="w-full p-2 border"
          onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <input type="text" placeholder="Contact Number" required className="w-full p-2 border"
          onChange={(e) => setForm({ ...form, contact_number: e.target.value })} />
        <button className="w-full bg-blue-600 text-white p-2">Submit Booking</button>
      </form>
    </div>
  );
};

export default BookService;
