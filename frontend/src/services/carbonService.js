// carbonService.js - Frontend carbon/tree API calls
import api from './api';

export const calculateCarbon = (data) => api.post('/carbon/calculate', data);
export const addTree = (data) => api.post('/carbon/tree', data);
export const getPlantedTrees = () => api.get('/carbon/trees');
export const getCarbonImpact = () => api.get('/carbon/impact');
export const getAnalytics = () => api.get('/carbon/analytics');
export const getClimateRisk = (city = 'Chennai') => api.get('/carbon/climate-risk?city=' + city);
