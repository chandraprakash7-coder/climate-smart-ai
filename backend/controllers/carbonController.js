// carbonController.js - Handles carbon calculation and tree plantation requests
const carbonService = require('../services/carbonService');
const weatherService = require('../services/weatherService');

function calculate(req, res) {
  try {
    const { treeName, count, years } = req.body;
    if (!treeName) {
      return res.status(400).json({ success: false, error: 'treeName is required' });
    }
    const result = carbonService.calculateCarbon(treeName, parseInt(count) || 1, parseInt(years) || 5);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

function addTree(req, res) {
  try {
    const { name, lat, lng, location, plantedDate } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, error: 'Tree name is required' });
    }
    const tree = carbonService.addTree({ name, lat, lng, location, plantedDate });
    res.json({ success: true, data: tree });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

function getTrees(req, res) {
  try {
    const trees = carbonService.getPlantedTrees();
    res.json({ success: true, data: trees });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

function getImpact(req, res) {
  try {
    const impact = carbonService.getTotalCarbonImpact();
    res.json({ success: true, data: impact });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

function getAnalytics(req, res) {
  try {
    const analytics = carbonService.getAnalytics();
    res.json({ success: true, data: analytics });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getClimateRisk(req, res) {
  try {
    const city = req.query.city || 'Chennai';
    const weather = await weatherService.getCurrentWeather(city);
    const forecast = await weatherService.getForecast(city);
    const risk = carbonService.getClimateRisk(weather.temperature, weather.humidity, 800);
    const bestDay = carbonService.getBestPlantingDay(forecast);
    res.json({ success: true, data: { ...risk, bestPlantingDay: bestDay, city } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { calculate, addTree, getTrees, getImpact, getAnalytics, getClimateRisk };
