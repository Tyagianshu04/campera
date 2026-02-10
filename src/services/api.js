import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Resources API
export const resourcesAPI = {
  getAll: () => api.get('/resources').then(res => res.data),
  getById: (id) => api.get(`/resources/${id}`).then(res => res.data),
  create: (data) => api.post('/resources', data).then(res => res.data),
  update: (id, data) => api.put(`/resources/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/resources/${id}`).then(res => res.data),
  incrementDownload: (id) => api.post(`/resources/${id}/download`).then(res => res.data),
};

// Clubs API
export const clubsAPI = {
  getAll: () => api.get('/clubs').then(res => res.data),
  getById: (id) => api.get(`/clubs/${id}`).then(res => res.data),
  create: (data) => api.post('/clubs', data).then(res => res.data),
  update: (id, data) => api.put(`/clubs/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/clubs/${id}`).then(res => res.data),
};

// Events API
export const eventsAPI = {
  getAll: () => api.get('/events').then(res => res.data),
  getById: (id) => api.get(`/events/${id}`).then(res => res.data),
  create: (data) => api.post('/events', data).then(res => res.data),
  update: (id, data) => api.put(`/events/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/events/${id}`).then(res => res.data),
};

// Colleges API
export const collegesAPI = {
  getAll: () => api.get('/colleges').then(res => res.data),
  getById: (id) => api.get(`/colleges/${id}`).then(res => res.data),
  create: (data) => api.post('/colleges', data).then(res => res.data),
  update: (id, data) => api.put(`/colleges/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/colleges/${id}`).then(res => res.data),
};

// Authentication API
export const authAPI = {
  register: (data) => api.post('/auth/register', data).then(res => res.data),
  login: (data) => api.post('/auth/login', data).then(res => res.data),
  getProfile: (id) => api.get(`/auth/profile/${id}`).then(res => res.data),
  updateProfile: (id, data) => api.put(`/auth/profile/${id}`, data).then(res => res.data),
  getAllUsers: () => api.get('/auth/users').then(res => res.data),
};

// Syllabus API
export const syllabusAPI = {
  getAll: (filters) => api.get('/syllabus', { params: filters }).then(res => res.data),
  getById: (id) => api.get(`/syllabus/${id}`).then(res => res.data),
  create: (data) => api.post('/syllabus', data).then(res => res.data),
  update: (id, data) => api.put(`/syllabus/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/syllabus/${id}`).then(res => res.data),
  toggleComplete: (id) => api.patch(`/syllabus/${id}/toggle`).then(res => res.data),
};

// Assignments API
export const assignmentsAPI = {
  getAll: (filters) => api.get('/assignments', { params: filters }).then(res => res.data),
  getById: (id) => api.get(`/assignments/${id}`).then(res => res.data),
  create: (data) => api.post('/assignments', data).then(res => res.data),
  update: (id, data) => api.put(`/assignments/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/assignments/${id}`).then(res => res.data),
  updateStatus: (id, status) => api.patch(`/assignments/${id}/status`, { status }).then(res => res.data),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
