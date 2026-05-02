// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN');
};

// Check if medicine is expiring soon (within 30 days)
export const isExpiringSoon = (expiryDate) => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
};

// Check if medicine is expired
export const isExpired = (expiryDate) => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  return expiry < today;
};

// Get status badge color
export const getStatusColor = (status) => {
  const colors = {
    'paid': 'bg-green-100 text-green-800',
    'partial': 'bg-yellow-100 text-yellow-800',
    'pending': 'bg-red-100 text-red-800',
    'ok': 'bg-green-100 text-green-800',
    'low-stock': 'bg-yellow-100 text-yellow-800',
    'expired': 'bg-red-100 text-red-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

// Generate invoice number
export const generateInvoiceNumber = () => {
  return `INV-${Date.now()}`;
};

// Parse JWT token
export const parseJWT = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
};
