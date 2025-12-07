import { useState, useEffect, useCallback } from 'react';
import apiService from '../services/salesService';

export const useSalesData = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const loadSales = useCallback(async (queryParams = {}) => {
    setLoading(true);
    setError(null);

    try {
      const result = await apiService.fetchSales(queryParams);

      setSales(result.data);
      setPagination(result.pagination);
    } catch (err) {
      console.error('Error loading sales:', err);
      setError(err.message || 'Failed to load sales');
    } finally {
      setLoading(false);
    }
  }, []);

  return { sales, loading, error, pagination, loadSales };
};
