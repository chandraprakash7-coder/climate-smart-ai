// weatherController.js - Handles weather API requests
const weatherService = require('../services/weatherService');

async function getWeather(req, res) {
  try {
    const city = req.query.city || 'Chennai';
    const [weather, forecast] = await Promise.all([
      weatherService.getCurrentWeather(city),
      weatherService.getForecast(city),
    ]);
    const alerts = weatherService.getWateringAlerts(weather, forecast);
    res.json({ success: true, data: { current: weather, forecast: forecast.forecast, alerts } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getForecast(req, res) {
  try {
    const city = req.query.city || 'Chennai';
    const data = await weatherService.getForecast(city);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { getWeather, getForecast };
