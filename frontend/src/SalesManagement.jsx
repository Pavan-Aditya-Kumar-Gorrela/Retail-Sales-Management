import React, { useState } from 'react';
import { Package, DollarSign } from 'lucide-react';

// Import components
import {
  Sidebar,
  Header,
  MetricCard,
  FiltersBar,
  FilterGroup,
  Checkbox,
  SalesTable,
  Pagination
} from './components';

// Import hooks
import { useSalesData } from './hooks/useSalesData';
import { useFilters } from './hooks/useFilters';
import { usePaginatedSales } from './hooks/usePaginatedSales';

const SalesManagementSystem = () => {
  // State management
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Custom hooks - pass current filter state to API
  const { filters, searchTerm, setSearchTerm, handleFilterChange, clearFilters } = useFilters();
  
  // Build params for API call
  const apiParams = {
    page: currentPage,
    limit: itemsPerPage,
    sortBy: sortBy,
    sortOrder: sortOrder,
    searchTerm: searchTerm,
    customerRegion: filters.customerRegion || undefined,
    gender: filters.gender || undefined,
    ageRange: filters.ageRange || undefined,
    productCategory: filters.productCategory || undefined,
    paymentMethod: filters.paymentMethod || undefined,
    orderStatus: filters.orderStatus || undefined,
    tags: filters.tags || undefined,
    startDate: filters.startDate || undefined,
    endDate: filters.endDate || undefined
  };

  // Remove undefined values
  Object.keys(apiParams).forEach(key => apiParams[key] === undefined && delete apiParams[key]);

  const { sales, loading, error, pagination, loadSales } = useSalesData(apiParams);
  const { paginatedSales, totalPages } = usePaginatedSales(
    sales,
    pagination,
    (page) => setCurrentPage(page),
    itemsPerPage
  );

  
  React.useEffect(() => {
    
    loadSales(apiParams).catch(() => {});
   
  }, [currentPage, sortBy, sortOrder, searchTerm, JSON.stringify(filters)]);

  // Mock data for dropdowns
  const regions = ['North', 'South', 'East', 'West'];
  const genders = ['Male', 'Female', 'Other'];
  const productCategories = ['Clothing', 'Electronics', 'Groceries', 'Furniture'];
  const paymentMethods = ['Cash', 'Credit Card', 'UPI', 'Net Banking'];
  const availableTags = ['New', 'Sale', 'Featured'];

  // Clear all filters and search
  const handleClearAll = () => {
    setSearchTerm('');
    clearFilters();
    setCurrentPage(1);
  };

  // Calculate metrics from current data
  const calculateMetrics = () => {
    const totalQuantity = paginatedSales.reduce((sum, sale) => sum + (sale.quantity || 0), 0);
    const totalAmount = paginatedSales.reduce((sum, sale) => sum + (sale.finalAmount || 0), 0);
    const totalDiscount = paginatedSales.reduce(
      (sum, sale) => sum + ((sale.totalAmount || 0) - (sale.finalAmount || 0)),
      0
    );

    return { totalQuantity, totalAmount, totalDiscount };
  };

  const { totalQuantity, totalAmount, totalDiscount } = calculateMetrics();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar Component */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-0'}`}>
        {/* Header Component with Search */}
        <Header
          title="Sales Management System"
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Main Content Area */}
        <div className="p-6">
          {/* Filters Bar Component */}
          <FiltersBar
            regions={regions}
            genders={genders}
            productCategories={productCategories}
            paymentMethods={paymentMethods}
            availableTags={availableTags}
            filters={filters}
            sortBy={sortBy}
            onFilterChange={(filterType, value) => {
              handleFilterChange(filterType, value);
              setCurrentPage(1);
            }}
            onSortChange={(value) => {
              setSortBy(value.split('-')[0]);
              setSortOrder(value.split('-')[1] || 'desc');
              setCurrentPage(1);
            }}
            onShowFilters={() => setShowFilters(!showFilters)}
          />

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <MetricCard
              title="Total units sold"
              value={totalQuantity.toString()}
              icon={<Package className="w-5 h-5 text-blue-500" />}
            />
            <MetricCard
              title="Total Amount"
              value={`₹${(totalAmount / 100000).toFixed(1)}L (${pagination?.totalRecords || paginatedSales.length} items)`}
              icon={<DollarSign className="w-5 h-5 text-green-500" />}
            />
            <MetricCard
              title="Total Discount"
              value={`₹${(totalDiscount / 1000).toFixed(0)}K (${(
                (totalDiscount / (totalAmount + totalDiscount)) *
                100
              ).toFixed(1)}%)`}
              icon={<DollarSign className="w-5 h-5 text-yellow-500" />}
            />
          </div>

          {/* Advanced Filters Panel */}
          {showFilters && (
            <div className="mb-6 bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Advanced Filters</h3>
                <button
                  onClick={handleClearAll}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear All
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Customer Region */}
                <FilterGroup title="Customer Region">
                  {regions.map((region) => (
                    <Checkbox
                      key={region}
                      id={region}
                      label={region}
                      checked={filters.customerRegion === region}
                      onChange={() =>
                        handleFilterChange(
                          'customerRegion',
                          filters.customerRegion === region ? '' : region
                        )
                      }
                    />
                  ))}
                </FilterGroup>

                {/* Gender */}
                <FilterGroup title="Gender">
                  {genders.map((gender) => (
                    <Checkbox
                      key={gender}
                      id={gender}
                      label={gender}
                      checked={filters.gender === gender}
                      onChange={() =>
                        handleFilterChange('gender', filters.gender === gender ? '' : gender)
                      }
                    />
                  ))}
                </FilterGroup>

                {/* Age Range */}
                <FilterGroup title="Age Range">
                  {['18-25', '26-35', '36-45', '46+'].map((range) => (
                    <Checkbox
                      key={range}
                      id={range}
                      label={range}
                      checked={filters.ageRange === range}
                      onChange={() =>
                        handleFilterChange('ageRange', filters.ageRange === range ? '' : range)
                      }
                    />
                  ))}
                </FilterGroup>

                {/* Product Category */}
                <FilterGroup title="Product Category">
                  {productCategories.map((category) => (
                    <Checkbox
                      key={category}
                      id={category}
                      label={category}
                      checked={filters.productCategory === category}
                      onChange={() =>
                        handleFilterChange(
                          'productCategory',
                          filters.productCategory === category ? '' : category
                        )
                      }
                    />
                  ))}
                </FilterGroup>

                {/* Payment Method */}
                <FilterGroup title="Payment Method">
                  {paymentMethods.map((method) => (
                    <Checkbox
                      key={method}
                      id={method}
                      label={method}
                      checked={filters.paymentMethod === method}
                      onChange={() =>
                        handleFilterChange(
                          'paymentMethod',
                          filters.paymentMethod === method ? '' : method
                        )
                      }
                    />
                  ))}
                </FilterGroup>

                {/* Tags */}
                <FilterGroup title="Tags">
                  {availableTags.map((tag) => (
                    <Checkbox
                      key={tag}
                      id={tag}
                      label={tag}
                      checked={filters.tags === tag}
                      onChange={() =>
                        handleFilterChange('tags', filters.tags === tag ? '' : tag)
                      }
                    />
                  ))}
                </FilterGroup>
              </div>
            </div>
          )}

          {/* Search Results Summary */}
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {!loading && paginatedSales.length > 0 ? (
                <>
                  Showing{' '}
                  <span className="font-semibold text-gray-900">
                    {Math.max(1, (currentPage - 1) * itemsPerPage + 1)}
                  </span>{' '}
                  to{' '}
                  <span className="font-semibold text-gray-900">
                    {Math.min(currentPage * itemsPerPage, pagination?.totalRecords || 0)}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-gray-900">
                    {pagination?.totalRecords || 0}
                  </span>{' '}
                  results
                  {searchTerm && (
                    <span className="text-blue-600"> (searched for "{searchTerm}")</span>
                  )}
                </>
              ) : loading ? (
                <span>Loading...</span>
              ) : (
                <>
                  No results found
                  {searchTerm && <span className="text-blue-600"> for "{searchTerm}"</span>}
                </>
              )}
            </div>
            {(searchTerm || Object.values(filters).some((f) => f !== '')) && (
              <button
                onClick={handleClearAll}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              Error: {error}
            </div>
          )}

          {/* Sales Table Component */}
          <SalesTable sales={paginatedSales} loading={loading} />

          {/* Pagination Component */}
          {!loading && paginatedSales.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={itemsPerPage}
              totalItems={pagination?.totalRecords || 0}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SalesManagementSystem;
