import express from 'express';
//import axios from 'axios';

const router = express.Router();

const GOOGLE_API_KEY = process.env.GOOGLE_MAPS_KEY; // add to .env

router.post('/estimate', async (req, res) => {
  const { origin, destination, inventory } = req.body;
  if (!origin || !destination || !Array.isArray(inventory)) {
    return res.status(400).json({ message: 'Missing required data' });
  }

  try {
    // 1. Distance via Google Maps API
    const response = await axios.get('https://maps.googleapis.com/maps/api/directions/json', {
      params: {
        origin,
        destination,
        key: GOOGLE_API_KEY,
      },
    });

    const distanceKm = response.data.routes[0]?.legs[0]?.distance?.value / 1000 || 0;

    // 2. Inventory cost logic (e.g. KES 100 per item)
    const baseRate = 500; // base charge
    const perKmRate = 80; // KES per km
    const perItemRate = 100; // KES per item

    const inventoryCost = inventory.length * perItemRate;
    const distanceCost = distanceKm * perKmRate;

    const totalCost = Math.round(baseRate + inventoryCost + distanceCost);

    res.json({ distanceKm, totalCost, breakdown: { baseRate, inventoryCost, distanceCost } });
  } catch (err) {
    res.status(500).json({ message: 'Failed to estimate cost', error: err.message });
  }
});

export default router;
