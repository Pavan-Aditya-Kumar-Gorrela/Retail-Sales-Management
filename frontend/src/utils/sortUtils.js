// Sorting utility functions
export const sortBySalesField = (sales, sortBy) => {
  const sorted = [...sales];
  
  switch (sortBy) {
    case 'name-asc':
      sorted.sort((a, b) => a.customerName.localeCompare(b.customerName));
      break;
    case 'name-desc':
      sorted.sort((a, b) => b.customerName.localeCompare(a.customerName));
      break;
    case 'date-asc':
      sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case 'date-desc':
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case 'amount-asc':
      sorted.sort((a, b) => a.finalAmount - b.finalAmount);
      break;
    case 'amount-desc':
      sorted.sort((a, b) => b.finalAmount - a.finalAmount);
      break;
    case 'quantity-asc':
      sorted.sort((a, b) => a.quantity - b.quantity);
      break;
    case 'quantity-desc':
      sorted.sort((a, b) => b.quantity - a.quantity);
      break;
    case 'discount-asc':
      sorted.sort((a, b) => a.discountPercentage - b.discountPercentage);
      break;
    case 'discount-desc':
      sorted.sort((a, b) => b.discountPercentage - a.discountPercentage);
      break;
    case 'age-asc':
      sorted.sort((a, b) => a.age - b.age);
      break;
    case 'age-desc':
      sorted.sort((a, b) => b.age - a.age);
      break;
    default:
      break;
  }
  
  return sorted;
};
