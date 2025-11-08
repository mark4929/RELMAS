import { addReview, getReviewsByService, getAverageRating } from '../models/reviewModel.js';

export const submitReview = async (req, res) => {
  try {
    const review = await addReview({ ...req.body, client_id: req.user.id });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const fetchServiceReviews = async (req, res) => {
  try {
    const reviews = await getReviewsByService(req.params.id);
    const avg = await getAverageRating(req.params.id);
    res.json({ average: avg, reviews });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
