// ============================================
// Dashboard.jsx - Main dashboard overview
// Shows key metrics, watering alerts, and quick stats
// ============================================
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { getWeather } from '../services/weatherService';
import { getCarbonImpact, getClimateRisk } from '../services/carbonService';

export default function Dashboard() {
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [impact, setImpact] = useState(null);
  const [risk, setRisk] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [wRes, iRes, rRes] = await Promise.all([
          getWeather().catch(() => ({ data: { current: { temperature: 32, humidity: 70, windSpeed: 5, rainProbability: 25, city: 'Chennai', description: 'clear sky' }, alerts: [{ type: 'success', icon: 'check', message: 'Weather is favorable. Normal watering schedule.', severity: 'low' }] } })),
          getCarbonImpact().catch(() => ({ data: { totalTrees: 6, totalCO2Absorbed: 85, equivalentCars: '0.02', impactRating: 'Growing', fiveYearProjection: [] } })),
          getClimateRisk().catch(() => ({ data: { score: 25, level: 'Low', city: 'Chennai', recommendations: ['Ideal conditions for planting'] } })),
        ]);
        setWeather(wRes.data?.current || wRes.data);
        setAlerts(wRes.data?.alerts || []);
        setImpact(iRes.data);
        setRisk(rRes.data);
      } catch (e) {
        console.log('Using fallback data', e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="spinner" />
      </div>
    );
  }

  const quickLinks = [
    { icon: '\u{1F324}', label: 'Weather', path: '/weather', color: 'from-blue-500/20 to-cyan-500/20' },
    { icon: '\u{1F333}', label: 'Recommend', path: '/recommend', color: 'from-emerald-500/20 to-green-500/20' },
    { icon: '\u{1F4C8}', label: 'Predict', path: '/predict', color: 'from-purple-500/20 to-pink-500/20' },
    { icon: '\u{1F5FA}', label: 'Map', path: '/map', color: 'from-amber-500/20 to-orange-500/20' },
    { icon: '\u267B', label: 'Carbon', path: '/carbon', color: 'from-teal-500/20 to-emerald-500/20' },
    { icon: '\u{1F4CA}', label: 'Analytics', path: '/analytics', color: 'from-indigo-500/20 to-blue-500/20' },
    { icon: '\u{1F9EA}', label: 'Soil AI', path: '/soil', color: 'from-yellow-500/20 to-amber-500/20' },
  ];

  const riskColorClass = risk?.level === 'Low' ? 'text-emerald-400' : risk?.level === 'Medium' ? 'text-amber-400' : 'text-red-400';
  const riskScoreColor = risk && risk.score > 60 ? 'text-red-400' : risk && risk.score > 30 ? 'text-amber-400' : 'text-emerald-400';

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white mb-1">Dashboard</h1>
        <p className="text-slate-400">Welcome to Climate Smart AI - your plantation command center.</p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard delay={0.1}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Total Trees</p>
              <p className="text-3xl font-bold text-white mt-1">
                <AnimatedCounter end={impact?.totalTrees || 0} />
              </p>
            </div>
            <div className="text-4xl">{'\u{1F333}'}</div>
          </div>
        </GlassCard>

        <GlassCard delay={0.2}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">CO2 Absorbed</p>
              <p className="text-3xl font-bold text-emerald-400 mt-1">
                <AnimatedCounter end={impact?.totalCO2Absorbed || 0} suffix=" kg" />
              </p>
            </div>
            <div className="text-4xl">{'\u267B'}</div>
          </div>
        </GlassCard>

        <GlassCard delay={0.3}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Temperature</p>
              <p className="text-3xl font-bold text-amber-400 mt-1">
                <AnimatedCounter end={weather?.temperature || 0} suffix={'\u00B0C'} />
              </p>
            </div>
            <div className="text-4xl">{'\u{1F321}'}</div>
          </div>
        </GlassCard>

        <GlassCard delay={0.4}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Climate Risk</p>
              <p className={'text-3xl font-bold mt-1 ' + riskColorClass}>
                {risk?.level || 'Low'}
              </p>
            </div>
            <div className="text-4xl">{'\u26A1'}</div>
          </div>
        </GlassCard>
      </div>

      {/* Smart Watering Alerts */}
      {alerts.length > 0 && (
        <GlassCard delay={0.5} className="border-l-4 border-l-emerald-500">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            {'\u{1F4A7}'} Smart Watering Alerts
          </h3>
          <div className="space-y-2">
            {alerts.map((alert, i) => {
              const alertBg = alert.severity === 'high' ? 'bg-red-500/10 border border-red-500/20' :
                alert.severity === 'medium' ? 'bg-amber-500/10 border border-amber-500/20' :
                'bg-emerald-500/10 border border-emerald-500/20';
              return (
                <div key={i} className={'flex items-start gap-3 p-3 rounded-xl ' + alertBg}>
                  <span className="text-xl">{alert.icon}</span>
                  <p className="text-sm text-slate-300">{alert.message}</p>
                </div>
              );
            })}
          </div>
        </GlassCard>
      )}

      {/* Quick Navigation */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Quick Access</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickLinks.map((link, i) => (
            <motion.div
              key={link.path}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.05 }}
              onClick={() => navigate(link.path)}
              className={'glass-card p-4 text-center cursor-pointer bg-gradient-to-br ' + link.color}
            >
              <div className="text-3xl mb-2">{link.icon}</div>
              <p className="text-xs font-semibold text-slate-300">{link.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Climate Risk Recommendations */}
      {risk && (
        <GlassCard delay={0.8}>
          <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            {'\u{1F30D}'} Climate Insights - {risk.city || 'Chennai'}
          </h3>
          <div className="flex items-center gap-4 mb-4">
            <div className={'text-5xl font-black ' + riskScoreColor}>
              {risk.score}
            </div>
            <div>
              <p className="text-sm text-slate-400">Climate Risk Score</p>
              <p className={'text-sm font-semibold ' + riskColorClass}>
                {risk.level} Risk
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {risk.recommendations?.map((rec, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-white/5 text-xs text-slate-300 border border-white/10">
                {rec}
              </span>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
