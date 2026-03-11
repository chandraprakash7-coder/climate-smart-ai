// ============================================================
// treeService.js - Tree recommendation and survival prediction
// ============================================================

/**
 * Tree database with climate preferences and carbon absorption data
 * Each tree has optimal growing conditions and CO2 absorption rates
 */
const TREE_DATABASE = [
  {
    name: 'Neem',
    scientificName: 'Azadirachta indica',
    co2PerYear: 21,
    optimalTemp: { min: 20, max: 40 },
    optimalHumidity: { min: 30, max: 80 },
    optimalRainfall: { min: 400, max: 1200 },
    growthRate: 'Medium',
    maxHeight: '20m',
    benefits: ['Air purification', 'Medicinal', 'Pest control'],
    climateZones: ['tropical', 'subtropical'],
    waterNeed: 'Low',
    icon: '🌿',
  },
  {
    name: 'Banyan',
    scientificName: 'Ficus benghalensis',
    co2PerYear: 22,
    optimalTemp: { min: 18, max: 38 },
    optimalHumidity: { min: 40, max: 90 },
    optimalRainfall: { min: 500, max: 2000 },
    growthRate: 'Slow',
    maxHeight: '30m',
    benefits: ['Massive shade', 'Ecosystem habitat', 'Cultural significance'],
    climateZones: ['tropical', 'subtropical'],
    waterNeed: 'Medium',
    icon: '🌳',
  },
  {
    name: 'Peepal',
    scientificName: 'Ficus religiosa',
    co2PerYear: 20,
    optimalTemp: { min: 15, max: 38 },
    optimalHumidity: { min: 35, max: 85 },
    optimalRainfall: { min: 500, max: 1500 },
    growthRate: 'Fast',
    maxHeight: '25m',
    benefits: ['24hr oxygen', 'Religious significance', 'Air purification'],
    climateZones: ['tropical', 'subtropical', 'temperate'],
    waterNeed: 'Low',
    icon: '🍃',
  },
  {
    name: 'Pongamia',
    scientificName: 'Millettia pinnata',
    co2PerYear: 18,
    optimalTemp: { min: 20, max: 42 },
    optimalHumidity: { min: 25, max: 75 },
    optimalRainfall: { min: 300, max: 1500 },
    growthRate: 'Medium',
    maxHeight: '15m',
    benefits: ['Biofuel', 'Nitrogen fixation', 'Drought tolerant'],
    climateZones: ['tropical', 'arid'],
    waterNeed: 'Very Low',
    icon: '🌱',
  },
  {
    name: 'Gulmohar',
    scientificName: 'Delonix regia',
    co2PerYear: 17,
    optimalTemp: { min: 22, max: 40 },
    optimalHumidity: { min: 30, max: 70 },
    optimalRainfall: { min: 500, max: 1200 },
    growthRate: 'Fast',
    maxHeight: '12m',
    benefits: ['Beautiful flowers', 'Shade', 'Ornamental'],
    climateZones: ['tropical'],
    waterNeed: 'Medium',
    icon: '🌺',
  },
  {
    name: 'Mango',
    scientificName: 'Mangifera indica',
    co2PerYear: 16,
    optimalTemp: { min: 22, max: 38 },
    optimalHumidity: { min: 40, max: 80 },
    optimalRainfall: { min: 500, max: 2500 },
    growthRate: 'Medium',
    maxHeight: '40m',
    benefits: ['Fruit bearing', 'Shade', 'Economic value'],
    climateZones: ['tropical', 'subtropical'],
    waterNeed: 'Medium',
    icon: '🥭',
  },
  {
    name: 'Teak',
    scientificName: 'Tectona grandis',
    co2PerYear: 15,
    optimalTemp: { min: 20, max: 38 },
    optimalHumidity: { min: 60, max: 90 },
    optimalRainfall: { min: 1000, max: 3000 },
    growthRate: 'Slow',
    maxHeight: '40m',
    benefits: ['Timber', 'Furniture', 'Durable wood'],
    climateZones: ['tropical'],
    waterNeed: 'High',
    icon: '🪵',
  },
  {
    name: 'Eucalyptus',
    scientificName: 'Eucalyptus globulus',
    co2PerYear: 23,
    optimalTemp: { min: 15, max: 35 },
    optimalHumidity: { min: 30, max: 70 },
    optimalRainfall: { min: 500, max: 1500 },
    growthRate: 'Very Fast',
    maxHeight: '55m',
    benefits: ['Fast growth', 'Essential oils', 'Timber'],
    climateZones: ['tropical', 'subtropical', 'temperate'],
    waterNeed: 'High',
    icon: '🌲',
  },
  {
    name: 'Bamboo',
    scientificName: 'Bambusoideae',
    co2PerYear: 25,
    optimalTemp: { min: 18, max: 36 },
    optimalHumidity: { min: 50, max: 90 },
    optimalRainfall: { min: 800, max: 2500 },
    growthRate: 'Very Fast',
    maxHeight: '30m',
    benefits: ['Carbon champion', 'Construction', 'Fast growing'],
    climateZones: ['tropical', 'subtropical'],
    waterNeed: 'Medium',
    icon: '🎋',
  },
  {
    name: 'Indian Rosewood',
    scientificName: 'Dalbergia sissoo',
    co2PerYear: 19,
    optimalTemp: { min: 10, max: 40 },
    optimalHumidity: { min: 30, max: 80 },
    optimalRainfall: { min: 500, max: 2000 },
    growthRate: 'Fast',
    maxHeight: '25m',
    benefits: ['Timber', 'Nitrogen fixation', 'Shade'],
    climateZones: ['tropical', 'subtropical', 'temperate'],
    waterNeed: 'Low',
    icon: '🌴',
  },
];

/**
 * Recommend trees based on climate conditions using rule-based engine
 * Scores each tree based on how well conditions match optimal ranges
 */
function recommendTrees(temperature, humidity, rainfall = 800, location = 'Unknown') {
  const scored = TREE_DATABASE.map(tree => {
    let score = 0;
    // Temperature scoring (0-35 points)
    if (temperature >= tree.optimalTemp.min && temperature <= tree.optimalTemp.max) {
      const range = tree.optimalTemp.max - tree.optimalTemp.min;
      const mid = (tree.optimalTemp.max + tree.optimalTemp.min) / 2;
      const deviation = Math.abs(temperature - mid) / (range / 2);
      score += Math.round((1 - deviation * 0.5) * 35);
    } else {
      const dist = temperature < tree.optimalTemp.min
        ? tree.optimalTemp.min - temperature
        : temperature - tree.optimalTemp.max;
      score += Math.max(0, 15 - dist * 2);
    }
    // Humidity scoring (0-35 points)
    if (humidity >= tree.optimalHumidity.min && humidity <= tree.optimalHumidity.max) {
      score += 30 + Math.round(Math.random() * 5);
    } else {
      const dist = humidity < tree.optimalHumidity.min
        ? tree.optimalHumidity.min - humidity
        : humidity - tree.optimalHumidity.max;
      score += Math.max(0, 15 - dist);
    }
    // Rainfall scoring (0-30 points)
    if (rainfall >= tree.optimalRainfall.min && rainfall <= tree.optimalRainfall.max) {
      score += 25 + Math.round(Math.random() * 5);
    } else {
      score += 10;
    }
    return { ...tree, score: Math.min(100, score) };
  });

  scored.sort((a, b) => b.score - a.score);
  return {
    location,
    conditions: { temperature, humidity, rainfall },
    recommendations: scored.slice(0, 6).map(t => ({
      name: t.name,
      scientificName: t.scientificName,
      icon: t.icon,
      score: t.score,
      co2PerYear: t.co2PerYear,
      growthRate: t.growthRate,
      maxHeight: t.maxHeight,
      waterNeed: t.waterNeed,
      benefits: t.benefits,
    })),
  };
}

/**
 * Predict tree survival probability based on environmental factors
 * Uses a weighted scoring approach considering temp, humidity, and rainfall
 */
function predictSurvival(treeName, temperature, humidity, rainfall = 800) {
  const tree = TREE_DATABASE.find(t => t.name.toLowerCase() === treeName.toLowerCase());
  if (!tree) {
    return { error: 'Tree not found', availableTrees: TREE_DATABASE.map(t => t.name) };
  }

  // Temperature factor (0-1)
  let tempFactor = 1;
  if (temperature < tree.optimalTemp.min) {
    tempFactor = Math.max(0, 1 - (tree.optimalTemp.min - temperature) * 0.08);
  } else if (temperature > tree.optimalTemp.max) {
    tempFactor = Math.max(0, 1 - (temperature - tree.optimalTemp.max) * 0.08);
  }

  // Humidity factor (0-1)
  let humidityFactor = 1;
  if (humidity < tree.optimalHumidity.min) {
    humidityFactor = Math.max(0, 1 - (tree.optimalHumidity.min - humidity) * 0.02);
  } else if (humidity > tree.optimalHumidity.max) {
    humidityFactor = Math.max(0, 1 - (humidity - tree.optimalHumidity.max) * 0.02);
  }

  // Rainfall factor (0-1)
  let rainfallFactor = 1;
  if (rainfall < tree.optimalRainfall.min) {
    rainfallFactor = Math.max(0.2, 1 - (tree.optimalRainfall.min - rainfall) * 0.001);
  } else if (rainfall > tree.optimalRainfall.max) {
    rainfallFactor = Math.max(0.3, 1 - (rainfall - tree.optimalRainfall.max) * 0.0005);
  }

  // Weighted survival calculation
  const survivalScore = (tempFactor * 0.4 + humidityFactor * 0.3 + rainfallFactor * 0.3) * 100;
  const survival = Math.round(Math.min(98, Math.max(5, survivalScore)));

  // Growth rate estimation
  const growthMultiplier = survival > 70 ? 1.0 : survival > 50 ? 0.7 : 0.4;
  const growthRates = { 'Very Fast': 'Excellent', 'Fast': 'Good', 'Medium': 'Moderate', 'Slow': 'Slow' };

  // Climate risk score (inverse of survival)
  const climateRisk = Math.round(100 - survival);

  // Best planting season recommendation
  const bestSeason = temperature > 30 ? 'Monsoon (Jun-Sep)' : temperature > 20 ? 'Spring (Feb-Apr)' : 'Post-monsoon (Oct-Nov)';

  return {
    tree: {
      name: tree.name,
      scientificName: tree.scientificName,
      icon: tree.icon,
      co2PerYear: tree.co2PerYear,
    },
    conditions: { temperature, humidity, rainfall },
    survival: survival,
    growthRate: growthRates[tree.growthRate] || 'Moderate',
    growthMultiplier: growthMultiplier,
    climateRisk: climateRisk,
    riskLevel: climateRisk > 60 ? 'High' : climateRisk > 30 ? 'Medium' : 'Low',
    bestPlantingSeason: bestSeason,
    factors: {
      temperature: { score: Math.round(tempFactor * 100), status: tempFactor > 0.7 ? 'Good' : 'Poor' },
      humidity: { score: Math.round(humidityFactor * 100), status: humidityFactor > 0.7 ? 'Good' : 'Poor' },
      rainfall: { score: Math.round(rainfallFactor * 100), status: rainfallFactor > 0.7 ? 'Good' : 'Poor' },
    },
  };
}

function getAllTrees() {
  return TREE_DATABASE;
}

module.exports = { recommendTrees, predictSurvival, getAllTrees, TREE_DATABASE };
