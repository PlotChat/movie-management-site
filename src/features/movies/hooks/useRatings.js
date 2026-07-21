import { useState, useCallback } from 'react';
import api from '../../../utils/axios';


export const useRatings = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all ratings for a specific movie and calculate average
  const fetchMovieRatings = useCallback(async (movieId) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get(`/ratings?movieId=${movieId}`);
      const ratings = response.data;
      const count = ratings.length;
      const average = count > 0 
        ? (ratings.reduce((acc, curr) => acc + curr.rating, 0) / count).toFixed(1) 
        : 0;
      
      return { ratings, count, average: parseFloat(average) };
    } catch (err) {
      console.error('Error fetching ratings:', err);
      setError('Failed to fetch ratings');
      return { ratings: [], count: 0, average: 0 };
    } finally {
      setLoading(false);
    }
  }, []);

  // Submit or update a user's rating
  const submitRating = useCallback(async (movieId, userId, ratingValue) => {
    setLoading(true);
    setError(null);
    try {
      // First check if the user has already rated this movie
      const existing = await api.get(`/ratings?movieId=${movieId}&userId=${userId}`);
      
      if (existing.data && existing.data.length > 0) {
        // Update existing rating
        const ratingId = existing.data[0].id;
        await api.put(`/ratings/${ratingId}`, {
          id: ratingId,
          movieId,
          userId,
          rating: ratingValue
        });
      } else {
        // Create new rating
        await api.post('/ratings', {
          movieId,
          userId,
          rating: ratingValue
        });
      }
      return true;
    } catch (err) {
      console.error('Error submitting rating:', err);
      setError('Failed to submit rating');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch a specific user's rating for a movie
  const fetchUserRating = useCallback(async (movieId, userId) => {
    if (!userId) return null;
    try {
      const response = await api.get(`/ratings?movieId=${movieId}&userId=${userId}`);
      if (response.data && response.data.length > 0) {
        return response.data[0].rating;
      }
      return null;
    } catch (err) {
      console.error('Error fetching user rating:', err);
      return null;
    }
  }, []);

  return { 
    loading, 
    error, 
    fetchMovieRatings, 
    submitRating,
    fetchUserRating
  };
};
