import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const rfpApi = {
  // RFP Endpoints
  createRfp: (text) => api.post('/rfps', { text }),
  getAllRfps: () => api.get('/rfps'),
  
  // Vendor Endpoints
  createVendor: (vendorData) => api.post('/vendors', vendorData),
  getAllVendors: () => api.get('/vendors'),
  addVendorsToRfp: (rfpId, vendorIds) => api.post('/vendors/assign', { rfpId, vendorIds }),
  
  // Proposal Endpoints
  submitProposal: (rfpId, vendorId, emailBody) => 
    api.post('/proposals', { rfpId, vendorId, emailBody }),
  
  // Comparison Endpoint
  compareProposals: (rfpId) => api.get(`/proposals/${rfpId}/compare`),
};

export default api;