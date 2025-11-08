import { useState } from 'react';
import { createService } from '../services/serviceService';
import { useNavigate } from 'react-router-dom';

const AddService = () => {
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createService(form);
    navigate('/services');
  };

  return (
    <div className="max-w-md mx-auto mt-6 p-6 border">
      <h2 className="text-xl font-bold mb-4">Add New Service</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Title" className="w-full p-2 border" onChange={e => setForm({ ...form, title: e.target.value })} required />
        <textarea placeholder="Description" className="w-full p-2 border" onChange={e => setForm({ ...form, description: e.target.value })} required />
        <input type="number" placeholder="Price (KES)" className="w-full p-2 border" onChange={e => setForm({ ...form, price: e.target.value })} required />
        <input placeholder="Category" className="w-full p-2 border" onChange={e => setForm({ ...form, category: e.target.value })} />
        <button className="w-full bg-blue-600 text-white p-2">Create Service</button>
      </form>
    </div>
  );
};

export default AddService;
