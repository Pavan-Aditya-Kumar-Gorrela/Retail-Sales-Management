import React from 'react';
import { Search, Filter, Calendar, DollarSign, Package } from 'lucide-react';

const FiltersBar = ({
  regions,
  genders,
  productCategories,
  paymentMethods,
  availableTags,
  filters,
  sortBy,
  onFilterChange,
  onSortChange,
  onShowFilters
}) => {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <select 
        value={filters.customerRegion}
        onChange={(e) => onFilterChange('customerRegion', e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Customer Region</option>
        {regions.map(region => (
          <option key={region} value={region}>{region}</option>
        ))}
      </select>
      
      <select 
        value={filters.gender}
        onChange={(e) => onFilterChange('gender', e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Gender</option>
        {genders.map(gender => (
          <option key={gender} value={gender}>{gender}</option>
        ))}
      </select>
      
      <select 
        value={filters.ageRange}
        onChange={(e) => onFilterChange('ageRange', e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Age Range</option>
        <option value="18-25">18-25</option>
        <option value="26-35">26-35</option>
        <option value="36-45">36-45</option>
        <option value="46+">46+</option>
      </select>
      
      <select 
        value={filters.productCategory}
        onChange={(e) => onFilterChange('productCategory', e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Product Category</option>
        {productCategories.map(category => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>

      <select 
        value={filters.tags}
        onChange={(e) => onFilterChange('tags', e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Tags</option>
        {availableTags && availableTags.map(tag => (
          <option key={tag} value={tag}>{tag}</option>
        ))}
      </select>
      
      <select 
        value={filters.paymentMethod}
        onChange={(e) => onFilterChange('paymentMethod', e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="">Payment Method</option>
        {paymentMethods.map(method => (
          <option key={method} value={method}>{method}</option>
        ))}
      </select>

      
      
      <div className="relative">
        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="date"
          value={filters.date}
          onChange={(e) => onFilterChange('date', e.target.value)}
          className="pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <select 
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ml-auto"
      >
        <option value="name-asc">Sort by: Customer Name (A-Z)</option>
        <option value="name-desc">Sort by: Customer Name (Z-A)</option>
        <option value="date-asc">Sort by: Date (Oldest First)</option>
        <option value="date-desc">Sort by: Date (Newest First)</option>
        <option value="amount-asc">Sort by: Total Amount (Low to High)</option>
        <option value="amount-desc">Sort by: Total Amount (High to Low)</option>
        <option value="quantity-asc">Sort by: Quantity (Low to High)</option>
        <option value="quantity-desc">Sort by: Quantity (High to Low)</option>
        <option value="discount-asc">Sort by: Discount (Low to High)</option>
        <option value="discount-desc">Sort by: Discount (High to Low)</option>
        <option value="age-asc">Sort by: Age (Young to Old)</option>
        <option value="age-desc">Sort by: Age (Old to Young)</option>
      </select>
    </div>
  );
};

export default FiltersBar;
