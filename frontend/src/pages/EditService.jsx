import { useEffect, useState } from 'react';
import { fetchServiceById, updateService } from '../services/serviceService';
import { useNavigate, useParams } from 'react-router-dom';

const EditService = () => {
  const { id } = useParams();
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchServiceById(id).then(res => setForm(res.data));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateService(id, form);
    navigate('/services');
  };

  return (
    <div className="max-w-md mx-auto mt-6 p-6 border">
      <h2 className="text-xl font-bold mb-4">Edit Service</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={form.title} className="w-full p-2 border" onChange={e => setForm({ ...form, title: e.target.value })} required />
        <textarea value={form.description} className="w-full p-2 border" onChange={e => setForm({ ...form, description: e.target.value })} required />
        <input type="number" value={form.price} className="w-full p-2 border" onChange={e => setForm({ ...form, price: e.target.value })} required />
        <input value={form.category} className="w-full p-2 border" onChange={e => setForm({ ...form, category: e.target.value })} />
        <button className="w-full bg-green-600 text-white p-2">Update Service</button>
      </form>
    </div>
  );
};

export default EditService;
