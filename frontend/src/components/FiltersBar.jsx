import React, { useState } from 'react';
import { Search, Filter, Calendar, DollarSign, Package, ChevronDown } from 'lucide-react';
import Checkbox from './Checkbox';

const MultiSelectDropdown = ({ label, options, selected = [], onSelectionChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleCheckboxChange = (option) => {
    const newSelected = selected.includes(option)
      ? selected.filter(item => item !== option)
      : [...selected, option];
    onSelectionChange(newSelected);
  };

  const displayLabel = selected.length > 0 ? `${label} (${selected.length})` : label;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between gap-2 w-48 bg-white hover:bg-gray-50"
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-1 w-56 max-w-xs bg-white border border-gray-300 rounded-md shadow-lg z-50 overflow-auto" style={{ maxHeight: '240px' }}>
          <div className="py-1">
            {options.map(option => (
              <label key={option} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.includes(option)}
                  onChange={() => handleCheckboxChange(option)}
                  className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700">{option}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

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
  const handleMultiSelectChange = (filterType, values) => {
    onFilterChange(filterType, values);
  };

  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <MultiSelectDropdown
        label="Customer Region"
        options={regions}
        selected={filters.customerRegion || []}
        onSelectionChange={(values) => handleMultiSelectChange('customerRegion', values)}
        className="border-black"
      />
      
      <MultiSelectDropdown
        label="Gender"
        options={genders}
        selected={filters.gender || []}
        onSelectionChange={(values) => handleMultiSelectChange('gender', values)}
      />
      
      <MultiSelectDropdown
        label="Age Range"
        options={['18-25', '26-35', '36-45', '46+']}
        selected={filters.ageRange || []}
        onSelectionChange={(values) => handleMultiSelectChange('ageRange', values)}
      />
      
      <MultiSelectDropdown
        label="Product Category"
        options={productCategories}
        selected={filters.productCategory || []}
        onSelectionChange={(values) => handleMultiSelectChange('productCategory', values)}
      />

      <MultiSelectDropdown
        label="Tags"
        options={availableTags || []}
        selected={filters.tags || []}
        onSelectionChange={(values) => handleMultiSelectChange('tags', values)}
      />
      
      <MultiSelectDropdown
        label="Payment Method"
        options={paymentMethods}
        selected={filters.paymentMethod || []}
        onSelectionChange={(values) => handleMultiSelectChange('paymentMethod', values)}
      />

      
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
