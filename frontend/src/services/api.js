import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile')
};

// Medicine API
export const medicineAPI = {
  getAll: (params) => apiClient.get('/medicines', { params }),
  getById: (id) => apiClient.get(`/medicines/${id}`),
  create: (data) => apiClient.post('/medicines', data),
  update: (id, data) => apiClient.put(`/medicines/${id}`, data),
  getLowStock: () => apiClient.get('/medicines/low-stock'),
  getExpiring: (days) => apiClient.get('/medicines/expiring', { params: { days } })
};

// Supplier API
export const supplierAPI = {
  getAll: (params) => apiClient.get('/suppliers', { params }),
  getById: (id) => apiClient.get(`/suppliers/${id}`),
  create: (data) => apiClient.post('/suppliers', data),
  update: (id, data) => apiClient.put(`/suppliers/${id}`, data),
  delete: (id) => apiClient.delete(`/suppliers/${id}`)
};

// Purchase API
export const purchaseAPI = {
  getAll: (params) => apiClient.get('/purchases', { params }),
  getById: (id) => apiClient.get(`/purchases/${id}`),
  create: (data) => apiClient.post('/purchases', data),
  updatePayment: (id, data) => apiClient.post(`/purchases/${id}/payment`, data)
};

// Sale API
export const saleAPI = {
  getAll: (params) => apiClient.get('/sales', { params }),
  getById: (id) => apiClient.get(`/sales/${id}`),
  create: (data) => apiClient.post('/sales', data),
  updatePayment: (id, data) => apiClient.post(`/sales/${id}/payment`, data)
};

// Customer API
export const customerAPI = {
  getAll: (params) => apiClient.get('/customers', { params }),
  getById: (id) => apiClient.get(`/customers/${id}`),
  create: (data) => apiClient.post('/customers', data),
  update: (id, data) => apiClient.put(`/customers/${id}`, data),
  getByDue: () => apiClient.get('/customers/due/list'),
  getPurchaseHistory: (id) => apiClient.get(`/customers/${id}/history`)
};

// Payment API
export const paymentAPI = {
  getAll: (params) => apiClient.get('/payments', { params }),
  getByType: (type) => apiClient.get(`/payments/${type}`),
  create: (data) => apiClient.post('/payments', data)
};

// Report API
export const reportAPI = {
  getDashboard: () => apiClient.get('/reports/dashboard'),
  getSales: (params) => apiClient.get('/reports/sales', { params }),
  getInventory: (params) => apiClient.get('/reports/inventory', { params }),
  getCustomerDue: () => apiClient.get('/reports/customer-due'),
  getProfit: (params) => apiClient.get('/reports/profit', { params })
};
