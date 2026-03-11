// ============================================
// WeatherDashboard.jsx - Weather monitoring page
// Real-time weather with charts and forecasts
// ============================================
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { getWeather } from '../services/weatherService';

const CITIES = ['Chennai', 'Mumbai', 'Delhi', 'Bangalore', 'Kolkata'];

export default function WeatherDashboard() {
  const [city, setCity] = useState('Chennai');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      setLoading(true);
      try {
        const res = await getWeather(city);
        setData(res.data);
      } catch {
        // Fallback mock data
        setData({
          current: { city, temperature: 32, feelsLike: 36, humidity: 70, windSpeed: 5, rainProbability: 25, description: 'clear sky', pressure: 1013, clouds: 20 },
          forecast: [
            { day: 'Mon', tempMax: 34, tempMin: 27, humidity: 68, rainProbability: 15, windSpeed: 4 },
            { day: 'Tue', tempMax: 33, tempMin: 26, humidity: 72, rainProbability: 30, windSpeed: 5 },
            { day: 'Wed', tempMax: 31, tempMin: 25, humidity: 75, rainProbability: 55, windSpeed: 6 },
            { day: 'Thu', tempMax: 30, tempMin: 24, humidity: 80, rainProbability: 70, windSpeed: 4 },
            { day: 'Fri', tempMax: 32, tempMin: 26, humidity: 65, rainProbability: 20, windSpeed: 3 },
            { day: 'Sat', tempMax: 35, tempMin: 28, humidity: 60, rainProbability: 10, windSpeed: 5 },
            { day: 'Sun', tempMax: 34, tempMin: 27, humidity: 62, rainProbability: 15, windSpeed: 4 },
          ],
          alerts: [{ icon: 'âœ…', message: 'Normal watering schedule.', severity: 'low' }],
        });
      } finally { setLoading(false); }
    }
    fetch();
  }, [city]);

  const chartTooltip = { contentStyle: { background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#e2e8f0', fontSize: '12px' } };

  if (loading) {
    return <div className="flex items-center justify-center h-96"><div className="spinner" /></div>;
  }

  const current = data?.current || {};
  const forecast = data?.forecast || [];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Weather Dashboard</h1>
          <p className="text-slate-400">Real-time weather data & 7-day forecast</p>
        </div>
        <select value={city} onChange={(e) => setCity(e.target.value)} className="select-glass w-48">
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </motion.div>

      {/* Current Weather */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Temperature', value: current.temperature, suffix: 'Â°C', icon: 'ðŸŒ¡ï¸', color: 'text-amber-400' },
          { label: 'Feels Like', value: current.feelsLike, suffix: 'Â°C', icon: 'ðŸ¤’', color: 'text-orange-400' },
          { label: 'Humidity', value: current.humidity, suffix: '%', icon: 'ðŸ’§', color: 'text-blue-400' },
          { label: 'Wind Speed', value: current.windSpeed, suffix: ' m/s', icon: 'ðŸ’¨', color: 'text-cyan-400' },
          { label: 'Rain Prob.', value: current.rainProbability, suffix: '%', icon: 'ðŸŒ§ï¸', color: 'text-indigo-400' },
        ].map((item, i) => (
          <GlassCard key={i} delay={i * 0.1}>
            <p className="text-xs text-slate-400 uppercase tracking-wider">{item.label}</p>
            <div className="flex items-center justify-between mt-2">
              <p className={`text-2xl font-bold ${item.color}`}>
                <AnimatedCounter end={item.value || 0} suffix={item.suffix} decimals={item.suffix === ' m/s' ? 1 : 0} />
              </p>
              <span className="text-2xl">{item.icon}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Temperature Chart */}
        <GlassCard delay={0.5}>
          <h3 className="text-lg font-bold text-white mb-4">ðŸ“ˆ 7-Day Temperature</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={forecast}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip {...chartTooltip} />
              <Area type="monotone" dataKey="tempMax" stroke="#f59e0b" fill="url(#tempGrad)" strokeWidth={2} name="Max Temp (Â°C)" />
              <Area type="monotone" dataKey="tempMin" stroke="#60a5fa" fill="transparent" strokeWidth={2} strokeDasharray="4 4" name="Min Temp (Â°C)" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Humidity Chart */}
        <GlassCard delay={0.6}>
          <h3 className="text-lg font-bold text-white mb-4">ðŸ’§ Humidity Forecast</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={forecast}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip {...chartTooltip} />
              <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} name="Humidity (%)" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Rain Forecast */}
      <GlassCard delay={0.7}>
        <h3 className="text-lg font-bold text-white mb-4">ðŸŒ§ï¸ Rain Probability Forecast</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={forecast}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip {...chartTooltip} />
            <Bar dataKey="rainProbability" fill="#6366f1" radius={[8, 8, 0, 0]} name="Rain Probability (%)" />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Smart Alerts */}
      {data?.alerts && data.alerts.length > 0 && (
        <GlassCard delay={0.8} className="border-l-4 border-l-blue-500">
          <h3 className="text-lg font-bold text-white mb-3">ðŸ’§ Smart Watering Alerts</h3>
          <div className="space-y-2">
            {data.alerts.map((a, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${a.severity === 'high' ? 'bg-red-500/20' : 'bg-white/5'}`}>
                <span className="text-xl">{a.icon}</span>
                <p className="text-sm text-slate-300">{a.message}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
