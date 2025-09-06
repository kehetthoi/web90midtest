import axios from 'axios';

const API_URL = 'http://localhost:8080';

export const register = (data) => axios.post(`${API_URL}/users/register`, data);
export const login = (data) => axios.post(`${API_URL}/users/login`, data);
export const createPost = (data, apiKey) =>
  axios.post(`${API_URL}/posts?apiKey=${apiKey}`, data);
export const updatePost = (id, data, apiKey) =>
  axios.put(`${API_URL}/posts/${id}?apiKey=${apiKey}`, data);
export const getPosts = () => axios.get(`${API_URL}/posts`);