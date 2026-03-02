// API Base URL constant
export const API_BASE_URL = 'https://student-panel-backend.vercel.app/api';

// Endpoints
export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/auth/login`,
  },
  students: {
    list: `${API_BASE_URL}/students`,
    public: `${API_BASE_URL}/students/public`,
    stats: `${API_BASE_URL}/students/stats`,
  },
  subjects: {
    list: `${API_BASE_URL}/subjects`,
  },
  admin: {
    list: `${API_BASE_URL}/admin`,
    add: `${API_BASE_URL}/admin/add`,
  },
  upload: {
    signature: `${API_BASE_URL}/upload/signature`,
    upload: `${API_BASE_URL}/upload`
  },
};
