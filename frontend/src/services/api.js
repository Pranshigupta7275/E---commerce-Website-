import axios from 'axios';

// The baseURL should end at /api
const baseURL = process.env.NODE_ENV === 'production'
  ? 'https://your-deployed-backend-url.com/api'
  : 'http://localhost:5000/api';

const api = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;