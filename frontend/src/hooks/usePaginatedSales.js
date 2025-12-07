import { useState, useCallback } from 'react';

export const usePaginatedSales = (sales, pagination, onPageChange, itemsPerPage = 10) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = pagination?.totalPages || 1;
  const paginatedSales = sales || [];

  const goToPage = useCallback((page) => {
    const pageNumber = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(pageNumber);
    if (onPageChange) {
      onPageChange(pageNumber);
    }
  }, [totalPages, onPageChange]);

  const nextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const prevPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  return {
    paginatedSales,
    currentPage,
    totalPages,
    setCurrentPage: goToPage,
    nextPage,
    prevPage,
    filteredAndSortedSales: paginatedSales,
    totalRecords: pagination?.totalRecords || 0
  };
};
