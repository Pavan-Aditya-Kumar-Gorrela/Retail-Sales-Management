import React from 'react';
import { MapPin, User, Package, CreditCard, Calendar } from 'lucide-react';
import FilterGroup from './FilterGroup';
import Checkbox from './Checkbox';

const FilterPanel = ({
  filters,
  regions,
  genders,
  productCategories,
  paymentMethods,
  onFilterChange,
  onClearFilters
}) => {
  const handleCheckboxChange = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  return (
    <div className="mb-6 bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
        <button
          onClick={onClearFilters}
          className="text-sm text-black hover:text-blue-700 font-medium bg-white"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Customer Region */}
        <FilterGroup title="Customer Region" icon={<MapPin className="w-4 h-4" />}>
          {regions.map(region => (
            <Checkbox
              key={region}
              label={region}
              checked={filters.customerRegion === region}
              onChange={() => handleCheckboxChange('customerRegion', region)}
            />
          ))}
        </FilterGroup>

        {/* Gender */}
        <FilterGroup title="Gender" icon={<User className="w-4 h-4" />}>
          {genders.map(gender => (
            <Checkbox
              key={gender}
              label={gender}
              checked={filters.gender === gender}
              onChange={() => handleCheckboxChange('gender', gender)}
            />
          ))}
        </FilterGroup>

        {/* Age Range */}
        <FilterGroup title="Age Range">
          <div className="flex gap-2 items-center">
            <input
              type="number"
              placeholder="Min"
              value={filters.ageRange ? filters.ageRange.split('-')[0] : ''}
              onChange={(e) => handleCheckboxChange('ageRange', `${e.target.value}-${filters.ageRange?.split('-')[1] || ''}`)}
              className="w-20 px-2 py-1 border border-slate-300 rounded text-sm"
            />
            <span className="text-slate-500">to</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.ageRange ? filters.ageRange.split('-')[1] : ''}
              onChange={(e) => handleCheckboxChange('ageRange', `${filters.ageRange?.split('-')[0] || ''}-${e.target.value}`)}
              className="w-20 px-2 py-1 border border-slate-300 rounded text-sm"
            />
          </div>
        </FilterGroup>

        {/* Product Category */}
        <FilterGroup title="Product Category" icon={<Package className="w-4 h-4" />}>
          {productCategories.map(category => (
            <Checkbox
              key={category}
              label={category}
              checked={filters.productCategory === category}
              onChange={() => handleCheckboxChange('productCategory', category)}
            />
          ))}
        </FilterGroup>

        {/* Payment Method */}
        <FilterGroup title="Payment Method" icon={<CreditCard className="w-4 h-4" />}>
          {paymentMethods.map(method => (
            <Checkbox
              key={method}
              label={method}
              checked={filters.paymentMethod === method}
              onChange={() => handleCheckboxChange('paymentMethod', method)}
            />
          ))}
        </FilterGroup>

        {/* Date Range */}
        <FilterGroup title="Date Range" icon={<Calendar className="w-4 h-4" />}>
          <div className="space-y-2">
            <input
              type="date"
              value={filters.date}
              onChange={(e) => handleCheckboxChange('date', e.target.value)}
              className="w-full px-2 py-1 border border-slate-300 rounded text-sm"
            />
          </div>
        </FilterGroup>
      </div>
    </div>
  );
};

export default FilterPanel;
