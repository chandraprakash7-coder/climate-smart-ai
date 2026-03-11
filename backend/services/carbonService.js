// ============================================================
// carbonService.js - Carbon offset calculation service
// ============================================================

/**
 * CO2 absorption rates per tree type (kg per year)
 * Based on scientific research and environmental studies
 */
const CO2_RATES = {
  'Neem': 21,
  'Banyan': 22,
  'Peepal': 20,
  'Pongamia': 18,
  'Gulmohar': 17,
  'Mango': 16,
  'Teak': 15,
  'Eucalyptus': 23,
  'Bamboo': 25,
  'Indian Rosewood': 19,
};

// In-memory tree plantation store (simulates database)
let plantedTrees = [
  { id: '1', name: 'Neem', lat: 13.0827, lng: 80.2707, plantedDate: '2025-01-15', location: 'Chennai' },
  { id: '2', name: 'Banyan', lat: 13.0878, lng: 80.2785, plantedDate: '2025-02-20', location: 'Chennai' },
  { id: '3', name: 'Peepal', lat: 12.9716, lng: 77.5946, plantedDate: '2025-03-10', location: 'Bangalore' },
  { id: '4', name: 'Bamboo', lat: 13.0604, lng: 80.2496, plantedDate: '2024-11-05', location: 'Chennai' },
  { id: '5', name: 'Mango', lat: 19.076, lng: 72.8777, plantedDate: '2025-01-25', location: 'Mumbai' },
  { id: '6', name: 'Eucalyptus', lat: 13.0524, lng: 80.2508, plantedDate: '2024-08-14', location: 'Chennai' },
];

/**
 * Calculate carbon offset for a specific tree type
 */
function calculateCarbon(treeName, count = 1, years = 1) {
  const rate = CO2_RATES[treeName] || 18;
  const totalAbsorbed = rate * count * years;
  
  // Generate yearly projection
  const projection = [];
  for (let y = 1; y <= Math.min(years, 10); y++) {
    // Trees absorb more as they grow (simplified growth curve)
    const growthFactor = Math.min(1.5, 1 + (y - 1) * 0.05);
    projection.push({
      year: y,
      absorbed: Math.round(rate * count * growthFactor),
      cumulative: Math.round(rate * count * y * (1 + (y - 1) * 0.025)),
    });
  }

  return {
    treeName,
    count,
    years,
    ratePerTree: rate,
    totalAbsorbed: Math.round(totalAbsorbed),
    equivalentCars: (totalAbsorbed / 4600).toFixed(2),
    equivalentFlights: (totalAbsorbed / 900).toFixed(2),
    projection,
  };
}

/**
 * Calculate total carbon impact from all planted trees
 */
function getTotalCarbonImpact() {
  let totalTrees = plantedTrees.length;
  let totalCO2 = 0;
  const treeTypeCounts = {};

  plantedTrees.forEach(tree => {
    const rate = CO2_RATES[tree.name] || 18;
    const plantedDate = new Date(tree.plantedDate);
    const now = new Date();
    const yearsPlanted = Math.max(0.1, (now - plantedDate) / (365.25 * 24 * 60 * 60 * 1000));
    totalCO2 += rate * yearsPlanted;
    treeTypeCounts[tree.name] = (treeTypeCounts[tree.name] || 0) + 1;
  });

  // 5-year projection
  const fiveYearProjection = [];
  for (let y = 1; y <= 5; y++) {
    let yearTotal = 0;
    plantedTrees.forEach(tree => {
      const rate = CO2_RATES[tree.name] || 18;
      yearTotal += rate * (1 + y * 0.05);
    });
    fiveYearProjection.push({
      year: 'Year ' + y,
      projected: Math.round(yearTotal),
      cumulative: Math.round(yearTotal * y),
    });
  }

  return {
    totalTrees,
    totalCO2Absorbed: Math.round(totalCO2),
    treeTypeCounts,
    fiveYearProjection,
    equivalentCars: (totalCO2 / 4600).toFixed(2),
    equivalentFlights: (totalCO2 / 900).toFixed(2),
    impactRating: totalCO2 > 200 ? 'Excellent' : totalCO2 > 100 ? 'Good' : 'Growing',
  };
}

/**
 * Add a new planted tree to the database
 */
function addTree(tree) {
  const newTree = {
    id: Date.now().toString(),
    name: tree.name || 'Unknown',
    lat: tree.lat || 0,
    lng: tree.lng || 0,
    plantedDate: tree.plantedDate || new Date().toISOString().split('T')[0],
    location: tree.location || 'Unknown',
  };
  plantedTrees.push(newTree);
  return newTree;
}

/**
 * Get all planted trees
 */
function getPlantedTrees() {
  return plantedTrees.map(tree => ({
    ...tree,
    co2Rate: CO2_RATES[tree.name] || 18,
  }));
}

/**
 * Get analytics data for charts
 */
function getAnalytics() {
  // Monthly planting data
  const monthlyData = {};
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  months.forEach(m => { monthlyData[m] = 0; });
  
  plantedTrees.forEach(tree => {
    const month = months[new Date(tree.plantedDate).getMonth()];
    monthlyData[month]++;
  });

  const plantationGrowth = months.map(month => ({
    month,
    trees: monthlyData[month],
  }));

  // Carbon by tree type
  const carbonByType = Object.entries(CO2_RATES).map(([name, rate]) => ({
    name,
    co2PerYear: rate,
    count: plantedTrees.filter(t => t.name === name).length,
    totalCO2: rate * plantedTrees.filter(t => t.name === name).length,
  })).filter(t => t.count > 0);

  // Survival data (simulated based on tree database)
  const survivalData = plantedTrees.map(tree => ({
    name: tree.name,
    survival: 70 + Math.round(Math.random() * 25),
    location: tree.location,
  }));

  return {
    plantationGrowth,
    carbonByType,
    survivalData,
    totalTrees: plantedTrees.length,
    totalCO2: Math.round(plantedTrees.reduce((sum, t) => sum + (CO2_RATES[t.name] || 18), 0)),
  };
}

/**
 * Get climate risk score for a location
 */
function getClimateRisk(temperature, humidity, rainfall) {
  let risk = 0;
  if (temperature > 40) risk += 30;
  else if (temperature > 35) risk += 15;
  else if (temperature < 10) risk += 25;
  
  if (humidity < 20) risk += 25;
  else if (humidity > 90) risk += 15;
  
  if (rainfall < 300) risk += 25;
  else if (rainfall > 3000) risk += 20;

  const riskScore = Math.min(100, risk);
  return {
    score: riskScore,
    level: riskScore > 60 ? 'High' : riskScore > 30 ? 'Medium' : 'Low',
    recommendations: riskScore > 60
      ? ['Choose drought-resistant species', 'Implement irrigation systems', 'Use mulching']
      : riskScore > 30
      ? ['Monitor soil moisture', 'Consider shade trees', 'Plant in clusters']
      : ['Ideal conditions for planting', 'Wide variety of trees suitable'],
  };
}

/**
 * Determine best day for tree plantation based on weather forecast
 */
function getBestPlantingDay(forecast) {
  if (!forecast || !forecast.forecast) return null;
  
  let bestDay = null;
  let bestScore = -1;

  forecast.forecast.forEach(day => {
    let score = 0;
    // Moderate temperature is best
    if (day.tempMax >= 22 && day.tempMax <= 32) score += 40;
    else if (day.tempMax >= 18 && day.tempMax <= 36) score += 20;
    // Some rain probability helps
    if (day.rainProbability >= 20 && day.rainProbability <= 60) score += 30;
    else if (day.rainProbability < 20) score += 15;
    // High humidity is good
    if (day.humidity >= 50 && day.humidity <= 80) score += 30;

    if (score > bestScore) {
      bestScore = score;
      bestDay = { ...day, plantingScore: score };
    }
  });

  return bestDay;
}

module.exports = {
  calculateCarbon,
  getTotalCarbonImpact,
  addTree,
  getPlantedTrees,
  getAnalytics,
  getClimateRisk,
  getBestPlantingDay,
  CO2_RATES,
};
