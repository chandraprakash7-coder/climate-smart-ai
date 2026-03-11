// ============================================================
// soil.js - AI Soil Condition Prediction Route
// POST /api/soil/predict - Predicts soil conditions using rule-based AI
// ============================================================
const express = require('express');
const router = express.Router();

// CO2 absorption rates and tree database for recommendations
const TREE_DB = {
  'Neem': { minTemp: 20, maxTemp: 45, minRain: 40, drought: true },
  'Mango': { minTemp: 22, maxTemp: 40, minRain: 60, drought: false },
  'Banyan': { minTemp: 18, maxTemp: 42, minRain: 70, drought: false },
  'Peepal': { minTemp: 15, maxTemp: 40, minRain: 50, drought: true },
  'Bamboo': { minTemp: 15, maxTemp: 38, minRain: 80, drought: false },
  'Eucalyptus': { minTemp: 10, maxTemp: 40, minRain: 30, drought: true },
  'Teak': { minTemp: 20, maxTemp: 42, minRain: 75, drought: false },
  'Pongamia': { minTemp: 18, maxTemp: 45, minRain: 40, drought: true },
  'Gulmohar': { minTemp: 20, maxTemp: 42, minRain: 50, drought: false },
  'Indian Rosewood': { minTemp: 18, maxTemp: 38, minRain: 60, drought: false },
};

/**
 * Rule-based AI model for soil condition prediction
 */
function predictSoilCondition(city, temperature, humidity, rainfall) {
  // --- Soil Moisture Prediction ---
  let soilMoisture;
  if (rainfall > 100 && humidity > 60) {
    soilMoisture = 'High';
  } else if (rainfall >= 50 && rainfall <= 100) {
    soilMoisture = 'Medium';
  } else {
    soilMoisture = 'Low';
  }

  // --- Soil Fertility Estimation ---
  let soilFertility;
  if (soilMoisture === 'High' && temperature >= 20 && temperature <= 35) {
    soilFertility = 'Good';
  } else if (soilMoisture === 'Medium' && temperature >= 18 && temperature <= 38) {
    soilFertility = 'Moderate';
  } else if (soilMoisture === 'Low') {
    soilFertility = 'Poor';
  } else {
    soilFertility = 'Moderate';
  }

  // --- Drought Risk ---
  let droughtRisk;
  if (rainfall < 30 && humidity < 40) {
    droughtRisk = 'High';
  } else if (rainfall < 60 && humidity < 55) {
    droughtRisk = 'Medium';
  } else {
    droughtRisk = 'Low';
  }

  // --- pH Estimation (simulated) ---
  let phLevel;
  if (rainfall > 100) {
    phLevel = (5.5 + Math.random() * 0.5).toFixed(1); // Acidic due to leaching
  } else if (rainfall < 50) {
    phLevel = (7.5 + Math.random() * 0.5).toFixed(1); // Alkaline in dry areas
  } else {
    phLevel = (6.5 + Math.random() * 0.5).toFixed(1); // Neutral
  }

  // --- Recommended Trees ---
  const recommendedTrees = [];
  Object.entries(TREE_DB).forEach(([name, props]) => {
    if (temperature >= props.minTemp && temperature <= props.maxTemp) {
      if (rainfall >= props.minRain || (props.drought && soilMoisture === 'Low')) {
        recommendedTrees.push(name);
      }
    }
  });
  // Ensure at least 2 trees are recommended
  if (recommendedTrees.length === 0) {
    recommendedTrees.push('Neem', 'Eucalyptus');
  }

  // --- Soil Health Score (0-100) ---
  let healthScore = 50;
  if (soilMoisture === 'High') healthScore += 20;
  else if (soilMoisture === 'Medium') healthScore += 10;
  else healthScore -= 10;
  if (soilFertility === 'Good') healthScore += 20;
  else if (soilFertility === 'Moderate') healthScore += 10;
  else healthScore -= 10;
  if (droughtRisk === 'Low') healthScore += 10;
  else if (droughtRisk === 'High') healthScore -= 15;
  healthScore = Math.max(0, Math.min(100, healthScore));

  return {
    city,
    temperature,
    humidity,
    rainfall,
    soilMoisture,
    soilFertility,
    droughtRisk,
    phLevel: parseFloat(phLevel),
    soilHealthScore: healthScore,
    recommendedTrees: recommendedTrees.slice(0, 5),
    suggestions: getSuggestions(soilMoisture, soilFertility, droughtRisk),
  };
}

function getSuggestions(moisture, fertility, drought) {
  const suggestions = [];
  if (moisture === 'Low') suggestions.push('Consider drip irrigation to conserve water');
  if (moisture === 'High') suggestions.push('Ensure proper drainage to prevent waterlogging');
  if (fertility === 'Poor') suggestions.push('Add organic compost to improve soil nutrients');
  if (fertility === 'Good') suggestions.push('Soil is nutrient-rich - ideal for planting');
  if (drought === 'High') suggestions.push('Select drought-resistant species like Neem or Eucalyptus');
  if (drought === 'Low') suggestions.push('Favorable conditions for diverse tree planting');
  if (fertility === 'Moderate') suggestions.push('Mulching can help retain moisture and nutrients');
  return suggestions;
}

// POST /api/soil/predict
router.post('/predict', (req, res) => {
  try {
    const { city, temperature, humidity, rainfall } = req.body;

    if (!city) {
      return res.status(400).json({ success: false, error: 'City name is required' });
    }
    if (temperature === undefined || humidity === undefined || rainfall === undefined) {
      return res.status(400).json({ success: false, error: 'Temperature, humidity, and rainfall are required' });
    }

    const result = predictSoilCondition(
      city,
      parseFloat(temperature),
      parseFloat(humidity),
      parseFloat(rainfall)
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;