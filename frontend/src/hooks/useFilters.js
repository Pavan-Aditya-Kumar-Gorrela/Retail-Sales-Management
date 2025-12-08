import { useState } from 'react';

export const useFilters = () => {
  const [filters, setFilters] = useState({
    customerRegion: [],
    gender: [],
    ageRange: [],
    productCategory: [],
    paymentMethod: [],
    orderStatus: [],
    tags: []
  });

  const [searchTerm, setSearchTerm] = useState('');

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      // If caller passed an array (multi-select control), replace with that array
      if (Array.isArray(value)) {
        return { ...prev, [filterType]: value };
      }

      const current = Array.isArray(prev[filterType]) ? prev[filterType] : [];
      if (current.includes(value)) {
        // Remove if already selected
        return { ...prev, [filterType]: current.filter(v => v !== value) };
      } else {
        // Add if not selected
        return { ...prev, [filterType]: [...current, value] };
      }
    });
  };

  const clearFilters = () => {
    setFilters({
      customerRegion: [],
      gender: [],
      ageRange: [],
      productCategory: [],
      paymentMethod: [],
      orderStatus: [],
      tags: []
    });
    setSearchTerm('');
  };

  const activeFilterCount = Object.values(filters).filter(arr => Array.isArray(arr) && arr.length > 0).length;

  return {
    filters,
    searchTerm,
    setSearchTerm,
    handleFilterChange,
    clearFilters,
    activeFilterCount
  };
};
