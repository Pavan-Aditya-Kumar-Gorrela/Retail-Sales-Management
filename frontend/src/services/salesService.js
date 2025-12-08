const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api")
  .replace(/\/$/, "");

const defaultHeaders = {
  "Content-Type": "application/json"
};

async function handleResponse(response) {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error ${response.status}: ${errorText}`);
  }
  return response.json();
}

function addParam(key, value, qs) {
  if (value === undefined || value === null || value === "") return;

  if (Array.isArray(value)) {
    value.forEach(v => qs.append(key, v));
  } else {
    qs.append(key, value);
  }
}

const apiService = {
  async fetchSales(params = {}) {
    const {
      page = 1,
      limit = 10,
      sortBy = "date",
      sortOrder = "desc",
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

    const qs = new URLSearchParams({ page, limit, sortBy, sortOrder });

    addParam("customerRegion", customerRegion, qs);
    addParam("gender", gender, qs);
    addParam("ageRange", ageRange, qs);
    addParam("productCategory", productCategory, qs);
    addParam("paymentMethod", paymentMethod, qs);
    addParam("orderStatus", orderStatus, qs);
    addParam("tags", tags, qs);
    addParam("searchTerm", searchTerm, qs);
    addParam("startDate", startDate, qs);
    addParam("endDate", endDate, qs);

    const response = await fetch(
      `${API_BASE_URL}/sales?${qs.toString()}`,
      { method: "GET", headers: defaultHeaders }
    );

    const result = await handleResponse(response);

    return {
      data: result.data || [],
      pagination: result.pagination || {},
      total: result.pagination?.totalRecords || 0
    };
  },

  async getSaleById(id) {
    const response = await fetch(`${API_BASE_URL}/sales/${id}`, {
      method: "GET",
      headers: defaultHeaders
    });
    const result = await handleResponse(response);
    return result.data;
  },

  async getSalesSummary() {
    const response = await fetch(`${API_BASE_URL}/sales/summary`, {
      method: "GET",
      headers: defaultHeaders
    });
    const result = await handleResponse(response);
    return result.data;
  },

  async createSale(saleData) {
    const response = await fetch(`${API_BASE_URL}/sales`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(saleData)
    });
    const result = await handleResponse(response);
    return result.data;
  },

  async updateSale(id, saleData) {
    const response = await fetch(`${API_BASE_URL}/sales/${id}`, {
      method: "PUT",
      headers: defaultHeaders,
      body: JSON.stringify(saleData)
    });
    const result = await handleResponse(response);
    return result.data;
  },

  async deleteSale(id) {
    const response = await fetch(`${API_BASE_URL}/sales/${id}`, {
      method: "DELETE",
      headers: defaultHeaders
    });
    await handleResponse(response);
    return true;
  }
};

export default apiService;
