// weatherService.js - Frontend weather API calls
import api from './api';

export const getWeather = (city = 'Chennai') => api.get('/weather?city=' + city);
export const getForecast = (city = 'Chennai') => api.get('/weather/forecast?city=' + city);
