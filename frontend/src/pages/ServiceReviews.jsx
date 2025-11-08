import { useEffect, useState } from 'react';
import { fetchReviews, submitReview } from '../services/reviewService';
import { useParams } from 'react-router-dom';

const ServiceReviews = ({ user }) => {
  const { id } = useParams(); // service_id
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]);
  const [average, setAverage] = useState(0);

  const loadReviews = async () => {
    const res = await fetchReviews(id);
    setReviews(res.data.reviews);
    setAverage(res.data.average);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitReview({ service_id: id, rating, comment });
    setComment('');
    loadReviews();
  };

  useEffect(() => {
    loadReviews();
  }, [id]);

  return (
    <div className="max-w-2xl mx-auto mt-6 p-4 border">
      <h2 className="text-xl font-bold mb-2">Service Reviews</h2>
      <p className="mb-4">Average Rating: ⭐ {average}</p>

      {user?.role === 'client' && (
        <form onSubmit={handleSubmit} className="mb-6 space-y-2">
          <label>
            Rating:
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Star</option>)}
            </select>
          </label>
          <textarea className="w-full p-2 border" placeholder="Write your review..." value={comment}
            onChange={(e) => setComment(e.target.value)} required />
          <button className="bg-blue-600 text-white px-4 py-2">Submit Review</button>
        </form>
      )}

      {reviews.map((r) => (
        <div key={r.id} className="border-t py-2">
          <p className="font-semibold">{r.client_name} — ⭐ {r.rating}</p>
          <p>{r.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default ServiceReviews;
