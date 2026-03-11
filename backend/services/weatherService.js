// ============================================================
// weatherService.js - Weather data service using OpenWeatherMap
// ============================================================
const axios = require('axios');

// OpenWeatherMap API key (users should set their own in .env)
const API_KEY = process.env.OPENWEATHER_API_KEY || 'demo';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Fetches current weather data for a given city
 * Falls back to mock data if API key is not configured
 */
async function getCurrentWeather(city = 'Chennai') {
  try {
    if (API_KEY === 'demo') {
      return getMockWeather(city);
    }
    const response = await axios.get(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    return formatWeatherData(response.data);
  } catch (error) {
    console.log('Using mock weather data (API key not configured or API error)');
    return getMockWeather(city);
  }
}

/**
 * Fetches 7-day forecast for a given city
 */
async function getForecast(city = 'Chennai') {
  try {
    if (API_KEY === 'demo') {
      return getMockForecast(city);
    }
    const response = await axios.get(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&cnt=56`
    );
    return formatForecastData(response.data);
  } catch (error) {
    console.log('Using mock forecast data');
    return getMockForecast(city);
  }
}

function formatWeatherData(data) {
  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    rainProbability: data.rain ? Math.min(100, Math.round(data.rain['1h'] * 20)) : Math.round(data.clouds.all * 0.6),
    pressure: data.main.pressure,
    visibility: data.visibility,
    clouds: data.clouds.all,
  };
}

function formatForecastData(data) {
  const dailyData = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const processed = new Set();

  for (const item of data.list) {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toDateString();
    if (!processed.has(dayKey) && dailyData.length < 7) {
      processed.add(dayKey);
      dailyData.push({
        day: days[date.getDay()],
        date: date.toLocaleDateString(),
        tempMax: Math.round(item.main.temp_max),
        tempMin: Math.round(item.main.temp_min),
        humidity: item.main.humidity,
        windSpeed: item.wind.speed,
        rainProbability: item.pop ? Math.round(item.pop * 100) : 0,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
      });
    }
  }
  return { city: data.city.name, forecast: dailyData };
}

/**
 * Mock weather data for demo mode
 */
function getMockWeather(city) {
  const cities = {
    'Chennai': { temperature: 34, humidity: 72, windSpeed: 5.2, rainProbability: 25, feelsLike: 38 },
    'Mumbai': { temperature: 31, humidity: 80, windSpeed: 4.8, rainProbability: 45, feelsLike: 35 },
    'Delhi': { temperature: 28, humidity: 55, windSpeed: 3.5, rainProbability: 10, feelsLike: 30 },
    'Bangalore': { temperature: 26, humidity: 65, windSpeed: 3.0, rainProbability: 30, feelsLike: 27 },
    'Kolkata': { temperature: 30, humidity: 78, windSpeed: 4.0, rainProbability: 35, feelsLike: 34 },
  };
  const data = cities[city] || cities['Chennai'];
  return {
    city: city,
    country: 'IN',
    temperature: data.temperature,
    feelsLike: data.feelsLike,
    humidity: data.humidity,
    windSpeed: data.windSpeed,
    description: data.rainProbability > 40 ? 'partly cloudy' : 'clear sky',
    icon: data.rainProbability > 40 ? '04d' : '01d',
    rainProbability: data.rainProbability,
    pressure: 1013,
    visibility: 10000,
    clouds: data.rainProbability,
  };
}

function getMockForecast(city) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const baseTemp = city === 'Delhi' ? 28 : city === 'Bangalore' ? 26 : 32;
  const forecast = days.map((day, i) => ({
    day,
    date: new Date(Date.now() + i * 86400000).toLocaleDateString(),
    tempMax: baseTemp + Math.round(Math.random() * 4),
    tempMin: baseTemp - 5 + Math.round(Math.random() * 3),
    humidity: 55 + Math.round(Math.random() * 30),
    windSpeed: 2 + Math.round(Math.random() * 6 * 10) / 10,
    rainProbability: Math.round(Math.random() * 60),
    description: Math.random() > 0.5 ? 'partly cloudy' : 'clear sky',
    icon: Math.random() > 0.5 ? '04d' : '01d',
  }));
  return { city, forecast };
}

/**
 * Generate smart watering alerts based on weather conditions
 */
function getWateringAlerts(weather, forecast) {
  const alerts = [];
  if (weather.rainProbability > 60) {
    alerts.push({ type: 'info', icon: 'rain', message: 'Rain expected today - no watering needed!', severity: 'low' });
  } else if (weather.temperature > 35) {
    alerts.push({ type: 'warning', icon: 'fire', message: 'High temperature detected! Water your trees immediately.', severity: 'high' });
  } else if (weather.humidity < 40) {
    alerts.push({ type: 'warning', icon: 'droplet', message: 'Low humidity - consider extra watering today.', severity: 'medium' });
  } else {
    alerts.push({ type: 'success', icon: 'check', message: 'Weather is favorable. Normal watering schedule.', severity: 'low' });
  }

  if (forecast && forecast.forecast) {
    const rainyDays = forecast.forecast.filter(d => d.rainProbability > 50).length;
    if (rainyDays >= 3) {
      alerts.push({ type: 'info', icon: 'cloud-rain', message: rainyDays + ' rainy days expected this week. Reduce watering schedule.', severity: 'low' });
    }
    const hotDays = forecast.forecast.filter(d => d.tempMax > 38).length;
    if (hotDays >= 2) {
      alerts.push({ type: 'warning', icon: 'sun', message: hotDays + ' very hot days ahead. Ensure deep watering.', severity: 'high' });
    }
  }
  return alerts;
}

module.exports = { getCurrentWeather, getForecast, getWateringAlerts };
