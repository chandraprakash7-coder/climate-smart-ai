// soilService.js - Frontend soil prediction API calls
import api from './api';

export const predictSoil = (data) => api.post('/soil/predict', data);