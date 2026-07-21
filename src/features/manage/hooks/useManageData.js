import { useState, useCallback } from 'react';
import axios from 'axios';
import { useToast } from '../../../context/ToastContext';
import { useNavigate } from 'react-router';
import api from '../../../utils/axios';

export const useManageMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(`/movies`);
      setMovies(response.data);
    } catch (error) {
      addToast('Failed to fetch movies', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  const createMovie = useCallback(async () => {
    try {
      const draftMovie = {
        title: 'New Movie',
        status: 'drafted',
        releaseDate: new Date().toISOString().split('T')[0],
        runtimeMinutes: 120,
        description: 'New description',
        posterUrl: '',
        trailerUrl: '',
        director: '',
        contentRating: 'PG-13',
        boxOfficeRevenue: 0,
        categoryIds: [],
        productionCompanyIds: []
      };
      const response = await api.post(`/movies`, draftMovie);
      addToast('Draft movie created successfully', 'success');
      navigate(`/movies/${response.data.id}`);
    } catch (error) {
      addToast('Failed to create movie', 'error');
    }
  }, [addToast, navigate]);

  const deleteMovie = useCallback(async (id) => {
    try {
      await api.delete(`/movies/${id}`);
      
      // Cascade delete: remove movie from movieCast (if needed, but usually we don't have to if we manage it from the movie side, json-server doesn't do it automatically)
      const mcResponse = await api.get(`/movieCast?movieId=${id}`);
      await Promise.all(mcResponse.data.map(mc => api.delete(`/movieCast/${mc.id}`)));

      addToast('Movie deleted successfully', 'success');
      fetchMovies();
    } catch (error) {
      addToast('Failed to delete movie', 'error');
    }
  }, [addToast, fetchMovies]);

  return { movies, loading, fetchMovies, createMovie, deleteMovie };
};

export const useManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(`/users`);
      setUsers(response.data);
    } catch (error) {
      addToast('Failed to fetch users', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  const createUser = useCallback(async (userData) => {
    try {
      await api.post(`/users`, userData);
      addToast('User created successfully', 'success');
      fetchUsers();
    } catch (error) {
      addToast('Failed to create user', 'error');
    }
  }, [addToast, fetchUsers]);

  const updateUser = useCallback(async (id, userData) => {
    try {
      await api.put(`/users/${id}`, userData);
      addToast('User updated successfully', 'success');
      fetchUsers();
    } catch (error) {
      addToast('Failed to update user', 'error');
    }
  }, [addToast, fetchUsers]);

  const deleteUser = useCallback(async (id) => {
    try {
      await api.delete(`/users/${id}`);
      addToast('User deleted successfully', 'success');
      fetchUsers();
    } catch (error) {
      addToast('Failed to delete user', 'error');
    }
  }, [addToast, fetchUsers]);

  return { users, loading, fetchUsers, createUser, updateUser, deleteUser };
};

export const useManageCastMembers = () => {
  const [castMembers, setCastMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const fetchCastMembers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(`/castMembers`);
      setCastMembers(response.data);
    } catch (error) {
      addToast('Failed to fetch cast members', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  const createCastMember = useCallback(async (castData) => {
    try {
      await axios.post(`/castMembers`, castData);
      addToast('Cast member created successfully', 'success');
      fetchCastMembers();
    } catch (error) {
      addToast('Failed to create cast member', 'error');
    }
  }, [addToast, fetchCastMembers]);

  const updateCastMember = useCallback(async (id, castData) => {
    try {
      await axios.put(`/castMembers/${id}`, castData);
      addToast('Cast member updated successfully', 'success');
      fetchCastMembers();
    } catch (error) {
      addToast('Failed to update cast member', 'error');
    }
  }, [addToast, fetchCastMembers]);

  const deleteCastMember = useCallback(async (id) => {
    try {
      await axios.delete(`/castMembers/${id}`);
      
      // Cascade delete: remove cast member from all movieCast
      const mcResponse = await axios.get(`/movieCast?castMemberId=${id}`);
      await Promise.all(mcResponse.data.map(mc => axios.delete(`/movieCast/${mc.id}`)));

      addToast('Cast member deleted successfully', 'success');
      fetchCastMembers();
    } catch (error) {
      addToast('Failed to delete cast member', 'error');
    }
  }, [addToast, fetchCastMembers]);

  return { castMembers, loading, fetchCastMembers, createCastMember, updateCastMember, deleteCastMember };
};

export const useManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/categories`);
      setCategories(response.data);
    } catch (error) {
      addToast('Failed to fetch categories', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  const createCategory = useCallback(async (categoryData) => {
    try {
      await axios.post(`/categories`, categoryData);
      addToast('Category created successfully', 'success');
      fetchCategories();
    } catch (error) {
      addToast('Failed to create category', 'error');
    }
  }, [addToast, fetchCategories]);

  const updateCategory = useCallback(async (id, categoryData) => {
    try {
      await axios.put(`/categories/${id}`, categoryData);
      addToast('Category updated successfully', 'success');
      fetchCategories();
    } catch (error) {
      addToast('Failed to update category', 'error');
    }
  }, [addToast, fetchCategories]);

  const deleteCategory = useCallback(async (id) => {
    try {
      await axios.delete(`/categories/${id}`);
      
      // Cascade delete: remove category from all movies
      const moviesResponse = await axios.get(`/movies`);
      const moviesToUpdate = moviesResponse.data.filter(m => m.categoryIds && m.categoryIds.includes(id));
      
      await Promise.all(moviesToUpdate.map(movie => {
        const newCategoryIds = movie.categoryIds.filter(catId => catId !== id);
        return axios.patch(`/movies/${movie.id}`, { categoryIds: newCategoryIds });
      }));

      addToast('Category deleted successfully', 'success');
      fetchCategories();
    } catch (error) {
      addToast('Failed to delete category', 'error');
    }
  }, [addToast, fetchCategories]);

  return { categories, loading, fetchCategories, createCategory, updateCategory, deleteCategory };
};
