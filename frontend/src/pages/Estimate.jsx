import { useState } from 'react';
import axios from 'axios';

const Estimate = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [inventory, setInventory] = useState([]);
  const [result, setResult] = useState(null);

  const toggleItem = (item) => {
    setInventory((prev) =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const estimateCost = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/estimate/estimate', {
        origin, destination, inventory
      });
      setResult(res.data);
    } catch (err) {
      alert('Failed to estimate cost');
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded">
      <h2 className="text-xl font-bold mb-4">Estimate Relocation Cost</h2>
      <input placeholder="Origin address" className="w-full p-2 border mb-2"
        onChange={(e) => setOrigin(e.target.value)} />
      <input placeholder="Destination address" className="w-full p-2 border mb-4"
        onChange={(e) => setDestination(e.target.value)} />

      <h3 className="font-semibold mb-2">Select Inventory Items:</h3>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {['Sofa', 'Bed', 'Fridge', 'TV', 'Table', 'Chairs', 'Microwave'].map(item => (
          <label key={item} className="flex items-center space-x-2">
            <input type="checkbox" onChange={() => toggleItem(item)} checked={inventory.includes(item)} />
            <span>{item}</span>
          </label>
        ))}
      </div>

      <button onClick={estimateCost} className="bg-blue-600 text-white px-4 py-2 rounded">
        Calculate Estimate
      </button>

      {result && (
        <div className="mt-6 border-t pt-4">
          <p><strong>Distance:</strong> {result.distanceKm.toFixed(2)} km</p>
          <p><strong>Total Estimated Cost:</strong> KES {result.totalCost}</p>
          <p className="text-sm text-gray-600">Breakdown: Base {result.breakdown.baseRate}, Inventory {result.breakdown.inventoryCost}, Distance {result.breakdown.distanceCost}</p>
        </div>
      )}
    </div>
  );
};

export default Estimate;
