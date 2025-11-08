import { useEffect, useState } from 'react';
import { fetchServices, deleteService } from '../services/serviceService';
import { Link } from 'react-router-dom';

const ServicesList = ({ user }) => {
  const [services, setServices] = useState([]);

  const loadServices = async () => {
    const res = await fetchServices();
    setServices(res.data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    await deleteService(id);
    loadServices();
  };

  useEffect(() => {
    loadServices();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Relocation Services</h2>
      {user?.role === 'mover' || user?.role === 'admin' ? (
        <Link to="/services/add" className="bg-green-600 text-white px-4 py-2 mb-4 inline-block">Add New</Link>
      ) : null}

      <div className="grid gap-4">
        {services.map((svc) => (
          <div key={svc.id} className="p-4 border rounded shadow">
            <h3 className="text-xl font-semibold">{svc.title}</h3>
            <p>{svc.description}</p>
            <p><strong>KES:</strong> {svc.price}</p>
            <p><em>{svc.category}</em></p>

            {user?.role === 'mover' || user?.role === 'admin' ? (
              <div className="space-x-3 mt-2">
                <Link to={`/services/edit/${svc.id}`} className="text-blue-600">Edit</Link>
                <button onClick={() => handleDelete(svc.id)} className="text-red-600">Delete</button>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesList;
