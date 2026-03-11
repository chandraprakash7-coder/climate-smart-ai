// ============================================
// App.jsx - Main Application Component
// Routes to all pages with sidebar navigation
// ============================================
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import WeatherDashboard from './pages/WeatherDashboard';
import TreeRecommendation from './pages/TreeRecommendation';
import SurvivalPrediction from './pages/SurvivalPrediction';
import MapPage from './pages/MapPage';
import CarbonCalculator from './pages/CarbonCalculator';
import Analytics from './pages/Analytics';
import SoilPrediction from './pages/SoilPrediction';
import DashboardLayout from './components/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page - full width, no sidebar */}
        <Route path="/" element={<LandingPage />} />

        {/* Dashboard pages - with sidebar layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/weather" element={<WeatherDashboard />} />
          <Route path="/recommend" element={<TreeRecommendation />} />
          <Route path="/predict" element={<SurvivalPrediction />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/carbon" element={<CarbonCalculator />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/soil" element={<SoilPrediction />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;