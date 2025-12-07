// Filter utility functions
export const applySearchFilter = (sales, searchTerm) => {
  if (!searchTerm) return sales;
  
  const search = searchTerm.toLowerCase();
  return sales.filter(sale => 
    sale.customerName.toLowerCase().includes(search) ||
    sale.phoneNumber.includes(search) ||
    sale.productName.toLowerCase().includes(search) ||
    sale.productCategory.toLowerCase().includes(search) ||
    sale.paymentMethod.toLowerCase().includes(search) ||
    sale.customerType.toLowerCase().includes(search) ||
    sale.customerRegion.toLowerCase().includes(search) ||
    sale.storeLocation.toLowerCase().includes(search) ||
    sale.id.toString().includes(search)
  );
};

export const applyRegionFilter = (sales, region) => {
  if (!region) return sales;
  return sales.filter(sale => sale.customerRegion === region);
};

export const applyGenderFilter = (sales, gender) => {
  if (!gender) return sales;
  return sales.filter(sale => sale.gender === gender);
};

export const applyAgeRangeFilter = (sales, ageRange) => {
  if (!ageRange) return sales;
  
  const [min, max] = ageRange.split('-').map(Number);
  return sales.filter(sale => sale.age >= min && sale.age <= max);
};

export const applyCategoryFilter = (sales, category) => {
  if (!category) return sales;
  return sales.filter(sale => sale.productCategory === category);
};

export const applyPaymentMethodFilter = (sales, method) => {
  if (!method) return sales;
  return sales.filter(sale => sale.paymentMethod === method);
};

export const applyDateFilter = (sales, date) => {
  if (!date) return sales;
  
  const filterDate = new Date(date);
  return sales.filter(sale => new Date(sale.date).getTime() === filterDate.getTime());
};

export const applyTagsFilter = (sales, tag) => {
  if (!tag) return sales;
  return sales.filter(sale => sale.tags && sale.tags.includes(tag));
};

export const applyAllFilters = (sales, filters, searchTerm) => {
  let result = applySearchFilter(sales, searchTerm);
  result = applyRegionFilter(result, filters.customerRegion);
  result = applyGenderFilter(result, filters.gender);
  result = applyAgeRangeFilter(result, filters.ageRange);
  result = applyCategoryFilter(result, filters.productCategory);
  result = applyPaymentMethodFilter(result, filters.paymentMethod);
  result = applyDateFilter(result, filters.date);
  result = applyTagsFilter(result, filters.tags);
  
  return result;
};
