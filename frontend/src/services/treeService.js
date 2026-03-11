// treeService.js - Frontend tree API calls
import api from './api';

export const recommendTrees = (data) => api.post('/recommend', data);
export const predictSurvival = (data) => api.post('/predict', data);
export const getAllTrees = () => api.get('/tree');
