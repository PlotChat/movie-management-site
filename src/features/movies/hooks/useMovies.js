import { useState, useEffect, useCallback, useMemo } from 'react';
import api from '../../../utils/axios';

export const useMovies = (categoryId, page = 1, limit = 8, searchQuery = '') => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch all published movies
      const response = await api.get('/movies?status=published');
      setMovies(response.data);
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError('Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Client-side filtering and pagination
  const filteredMovies = useMemo(() => {
    let result = movies;
    if (categoryId && categoryId !== 'g0') {
      result = result.filter(m => m.categoryIds?.includes(categoryId));
    }
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(m => m.title.toLowerCase().includes(lowerQuery));
    }
    return result;
  }, [movies, categoryId, searchQuery]);

  const totalPages = Math.ceil(filteredMovies.length / limit);
  const paginatedMovies = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredMovies.slice(start, start + limit);
  }, [filteredMovies, page, limit]);

  return { 
    movies: paginatedMovies, 
    loading, 
    error, 
    totalPages,
    totalCount: filteredMovies.length
  };
};
