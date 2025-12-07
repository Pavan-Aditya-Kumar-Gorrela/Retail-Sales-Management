// Formatting and date utility functions
export const formatDate = (dateString) => {
  return new Date(dateString).toISOString().split('T')[0];
};

export const formatCurrency = (amount) => {
  return `₹${amount.toLocaleString()}`;
};

export const formatPhoneNumber = (phoneNumber) => {
  return phoneNumber;
};

export const generateProductId = (id) => {
  return `PROD${String(id).padStart(5, '0')}`;
};

export const generateCustomerId = () => {
  return 'CUST12016';
};

export const generateEmployeeName = (index) => {
  return `Employee ${String.fromCharCode(65 + (index % 5))}`;
};
