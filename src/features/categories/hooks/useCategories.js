import { useState, useEffect, useCallback } from 'react';
import { categoryIcons } from '../data/categoryIcons';
import api from '../../../utils/axios';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/categories');
      const fetchedData = response.data.map(cat => ({
        ...cat,
        icon: categoryIcons[cat.id] || null
      }));
      const allCategory = { id: 'g0', name: 'All Movies', icon: categoryIcons['g0'] || null };
      setCategories([allCategory, ...fetchedData]);
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError('Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return { categories, loading, error };
};
