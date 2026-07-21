import { useState, useCallback } from 'react';
import axios from 'axios';
import { useToast } from '../../../context/ToastContext';
import api from './../../../utils/axios';

export const useMovieDetails = (movieId) => {
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [allCastMembers, setAllCastMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchMovie = useCallback(async () => {
    if (!movieId) return;
    setLoading(true);
    try {
      // Fetch movie
      const movieRes = await api.get(`/movies/${movieId}`);
      setMovie(movieRes.data);

      // Fetch categories list for dropdowns
      const catRes = await api.get(`/categories`);
      setAllCategories(catRes.data);

      // Fetch all cast members for dropdowns
      const allCastRes = await api.get(`/castMembers`);
      setAllCastMembers(allCastRes.data);

      // Fetch cast for this movie (without _expand to avoid json-server v1 empty array bug)
      const movieCastRes = await api.get(`/movieCast?movieId=${movieId}`);
      
      let castData = movieCastRes.data;
      if (castData.length > 0 && !castData[0].castMember) {
        castData = await Promise.all(castData.map(async (mc) => {
          try {
            const cRes = await api.get(`/castMembers/${mc.castMemberId}`);
            return { ...mc, castMember: cRes.data };
          } catch {
            return { ...mc, castMember: null }; // Fallback if cast member was deleted
          }
        }));
      }
      // Filter out any movie casts where the cast member was completely deleted
      setCast(castData.filter(c => c.castMember !== null));

    } catch {
      addToast('Failed to load movie details', 'error');
      // navigate('/');
    } finally {
      setLoading(false);
    }
  }, [movieId, addToast]);

  const updateMovie = useCallback(async (updates) => {
    try {
      const res = await api.patch(`/movies/${movieId}`, updates);
      setMovie(res.data);
      addToast('Movie updated successfully', 'success');
    } catch {
      addToast('Failed to update movie', 'error');
    }
  }, [movieId, addToast]);

  const updateStatus = useCallback(async (status) => {
    updateMovie({ status });
  }, [updateMovie]);

  const addCastMember = useCallback(async (castMemberId, role) => {
    try {
      await api.post(`/movieCast`, { movieId, castMemberId, role });
      addToast('Cast member added', 'success');
      fetchMovie();
    } catch {
      addToast('Failed to add cast member', 'error');
    }
  }, [movieId, addToast, fetchMovie]);

  const removeCastMember = useCallback(async (movieCastId) => {
    try {
      await api.delete(`/movieCast/${movieCastId}`);
      addToast('Cast member removed', 'success');
      fetchMovie();
    } catch {
      addToast('Failed to remove cast member', 'error');
    }
  }, [addToast, fetchMovie]);

  return { 
    movie, 
    cast, 
    allCategories, 
    allCastMembers, 
    loading, 
    fetchMovie, 
    updateMovie, 
    updateStatus,
    addCastMember,
    removeCastMember
  };
};
