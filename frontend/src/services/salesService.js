const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiService = {
  async fetchSales(params = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        sortBy = 'date',
        sortOrder = 'desc',
        customerRegion,
        gender,
        ageRange,
        productCategory,
        paymentMethod,
        orderStatus,
        tags,
        searchTerm,
        startDate,
        endDate
      } = params;

      // Build query string
      const queryParams = new URLSearchParams({
        page,
        limit,
        sortBy,
        sortOrder
      });

      if (customerRegion) queryParams.append('customerRegion', customerRegion);
      if (gender) queryParams.append('gender', gender);
      if (ageRange) queryParams.append('ageRange', ageRange);
      if (productCategory) queryParams.append('productCategory', productCategory);
      if (paymentMethod) queryParams.append('paymentMethod', paymentMethod);
      if (orderStatus) queryParams.append('orderStatus', orderStatus);
      if (tags) {
        if (Array.isArray(tags)) {
          tags.forEach(tag => queryParams.append('tags', tag));
        } else {
          queryParams.append('tags', tags);
        }
      }
      if (searchTerm) queryParams.append('searchTerm', searchTerm);
      if (startDate) queryParams.append('startDate', startDate);
      if (endDate) queryParams.append('endDate', endDate);

      const response = await fetch(`${API_BASE_URL}/sales?${queryParams.toString()}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const result = await response.json();
      return {
        data: result.data || [],
        pagination: result.pagination || {},
        total: result.pagination?.totalRecords || 0
      };
    } catch (error) {
      console.error('Error fetching sales from API:', error);
      throw error;
    }
  },

  async getSaleById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/sales/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error fetching sale by ID:', error);
      throw error;
    }
  },

  async getSalesSummary() {
    try {
      const response = await fetch(`${API_BASE_URL}/sales/summary`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error fetching sales summary:', error);
      throw error;
    }
  },

  async createSale(saleData) {
    try {
      const response = await fetch(`${API_BASE_URL}/sales`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(saleData)
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error creating sale:', error);
      throw error;
    }
  },

  async updateSale(id, saleData) {
    try {
      const response = await fetch(`${API_BASE_URL}/sales/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(saleData)
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error updating sale:', error);
      throw error;
    }
  },

  async deleteSale(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/sales/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      return true;
    } catch (error) {
      console.error('Error deleting sale:', error);
      throw error;
    }
  }
};

export default apiService;
