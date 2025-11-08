import {
  createBooking,
  getBookingsByClient,
  getBookingsForMover,
  updateBookingStatus
} from '../models/bookingModel.js';

export const placeBooking = async (req, res) => {
  try {
    const booking = await createBooking({ ...req.body, client_id: req.user.id });
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const clientBookings = async (req, res) => {
  try {
    const bookings = await getBookingsByClient(req.user.id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const moverBookings = async (req, res) => {
  try {
    const bookings = await getBookingsForMover(req.user.id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const changeStatus = async (req, res) => {
  try {
    const updated = await updateBookingStatus(req.params.id, req.body.status);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
