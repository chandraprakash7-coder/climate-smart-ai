// treeController.js - Handles tree recommendation and prediction requests
const treeService = require('../services/treeService');

function recommend(req, res) {
  try {
    const { temperature, humidity, rainfall, location } = req.body;
    if (temperature === undefined || humidity === undefined) {
      return res.status(400).json({ success: false, error: 'temperature and humidity are required' });
    }
    const result = treeService.recommendTrees(
      parseFloat(temperature), parseFloat(humidity),
      parseFloat(rainfall) || 800, location || 'Unknown'
    );
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

function predict(req, res) {
  try {
    const { treeName, temperature, humidity, rainfall } = req.body;
    if (!treeName || temperature === undefined || humidity === undefined) {
      return res.status(400).json({ success: false, error: 'treeName, temperature, and humidity are required' });
    }
    const result = treeService.predictSurvival(
      treeName, parseFloat(temperature), parseFloat(humidity), parseFloat(rainfall) || 800
    );
    if (result.error) {
      return res.status(404).json({ success: false, error: result.error, availableTrees: result.availableTrees });
    }
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

function getAllTrees(req, res) {
  try {
    const trees = treeService.getAllTrees();
    res.json({ success: true, data: trees });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { recommend, predict, getAllTrees };
