import {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService
} from '../models/serviceModel.js';

export const addService = async (req, res) => {
  try {
    const newService = await createService({ ...req.body, provider_id: req.user.id });
    res.status(201).json(newService);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getServices = async (req, res) => {
  try {
    const services = await getAllServices();
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSingleService = async (req, res) => {
  try {
    const service = await getServiceById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateServiceById = async (req, res) => {
  try {
    const updated = await updateService(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteServiceById = async (req, res) => {
  try {
    const deleted = await deleteService(req.params.id);
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
