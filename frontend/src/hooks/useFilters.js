import { useState } from 'react';

export const useFilters = () => {
  const [filters, setFilters] = useState({
    customerRegion: '',
    gender: '',
    ageRange: '',
    productCategory: '',
    paymentMethod: '',
    date: '',
    tags: ''
  });

  const [searchTerm, setSearchTerm] = useState('');

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const clearFilters = () => {
    setFilters({
      customerRegion: '',
      gender: '',
      ageRange: '',
      productCategory: '',
      paymentMethod: '',
      date: '',
      tags: ''
    });
    setSearchTerm('');
  };

  const activeFilterCount = Object.values(filters).filter(value => value !== '').length;

  return {
    filters,
    searchTerm,
    setSearchTerm,
    handleFilterChange,
    clearFilters,
    activeFilterCount
  };
};
