import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { reviewAPI } from '../services/api';
import { Star } from 'lucide-react';
import type { Review } from '../types';
import { formatDate } from '../utils/dateUtils';
import { logError } from '../utils/errorHandler';
import './Reviews.css';

const Reviews = () => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewAPI.getMyReviews();
      if (response.success && response.reviews) {
        setReviews(response.reviews);
      }
    } catch (error) {
      logError('Reviews - loadReviews', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="reviews-loading">
        <p>Chargement de vos avis...</p>
      </div>
    );
  }

  return (
    <div className="reviews-container">
      <h2>Mes avis</h2>

      {reviews.length === 0 ? (
        <div className="no-reviews">
          <p>Vous n'avez pas encore laissé d'avis</p>
          <button onClick={() => navigate('/dashboard/map')} className="browse-button">
            Parcourir les événements
          </button>
        </div>
      ) : (
        <div className="reviews-list">
          {reviews.map(review => (
            <div key={review.id_review} className="review-card">
              <div className="review-header">
                <h3>{review.event_titre || 'Événement'}</h3>
                <div className="review-rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      fill={i < review.note ? '#fbbf24' : '#e5e7eb'}
                      color={i < review.note ? '#fbbf24' : '#e5e7eb'}
                    />
                  ))}
                </div>
              </div>
              <p className="review-comment">{review.commentaire}</p>
              <span className="review-date">Le {formatDate(review.created_at)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reviews;
