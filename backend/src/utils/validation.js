// Validate sale data
export const validateSaleData = (data) => {
  const errors = {};

  if (!data.customerName || typeof data.customerName !== 'string' || !data.customerName.trim()) {
    errors.customerName = 'Customer name is required and must be a string';
  }

  if (!data.phoneNumber || typeof data.phoneNumber !== 'string') {
    errors.phoneNumber = 'Phone number is required';
  }

  if (!data.gender || !['Male', 'Female', 'Other'].includes(data.gender)) {
    errors.gender = 'Valid gender is required (Male, Female, Other)';
  }

  if (typeof data.age !== 'number' || data.age < 18 || data.age > 120) {
    errors.age = 'Age must be a number between 18 and 120';
  }

  if (!data.customerRegion || typeof data.customerRegion !== 'string') {
    errors.customerRegion = 'Customer region is required';
  }

  if (!data.productName || typeof data.productName !== 'string') {
    errors.productName = 'Product name is required';
  }

  if (!data.productCategory || typeof data.productCategory !== 'string') {
    errors.productCategory = 'Product category is required';
  }

  if (typeof data.quantity !== 'number' || data.quantity < 1) {
    errors.quantity = 'Quantity must be a number greater than 0';
  }

  if (typeof data.pricePerUnit !== 'number' || data.pricePerUnit < 0) {
    errors.pricePerUnit = 'Price per unit must be a non-negative number';
  }

  if (typeof data.discountPercentage === 'number' && (data.discountPercentage < 0 || data.discountPercentage > 100)) {
    errors.discountPercentage = 'Discount percentage must be between 0 and 100';
  }

  if (!data.paymentMethod || !['Cash', 'Credit Card', 'UPI', 'Net Banking'].includes(data.paymentMethod)) {
    errors.paymentMethod = 'Valid payment method is required';
  }

  if (!data.storeLocation || typeof data.storeLocation !== 'string') {
    errors.storeLocation = 'Store location is required';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};

// Validate customer data
export const validateCustomerData = (data) => {
  const errors = {};

  if (!data.customerName || typeof data.customerName !== 'string' || !data.customerName.trim()) {
    errors.customerName = 'Customer name is required and must be a string';
  }

  if (!data.phoneNumber || typeof data.phoneNumber !== 'string') {
    errors.phoneNumber = 'Phone number is required';
  }

  if (!/^\d{10,}$/.test(data.phoneNumber.replace(/\D/g, ''))) {
    errors.phoneNumber = 'Phone number must contain at least 10 digits';
  }

  if (!data.gender || !['Male', 'Female', 'Other'].includes(data.gender)) {
    errors.gender = 'Valid gender is required (Male, Female, Other)';
  }

  if (typeof data.age !== 'number' || data.age < 18 || data.age > 120) {
    errors.age = 'Age must be between 18 and 120';
  }

  if (!data.customerRegion || typeof data.customerRegion !== 'string') {
    errors.customerRegion = 'Customer region is required';
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Valid email address is required';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};

// Validate product data
export const validateProductData = (data) => {
  const errors = {};

  if (!data.productName || typeof data.productName !== 'string' || !data.productName.trim()) {
    errors.productName = 'Product name is required';
  }

  if (!data.productCategory || typeof data.productCategory !== 'string') {
    errors.productCategory = 'Product category is required';
  }

  if (!data.sku || typeof data.sku !== 'string') {
    errors.sku = 'SKU is required';
  }

  if (typeof data.price !== 'number' || data.price < 0) {
    errors.price = 'Price must be a non-negative number';
  }

  if (typeof data.stockQuantity === 'number' && data.stockQuantity < 0) {
    errors.stockQuantity = 'Stock quantity must be non-negative';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};
