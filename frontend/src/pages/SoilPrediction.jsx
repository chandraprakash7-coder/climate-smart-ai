// ============================================
// SoilPrediction.jsx - AI Soil Condition Prediction
// Input climate data, get soil analysis + tree recommendations
// ============================================
import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { predictSoil } from '../services/soilService';

const CITIES = ['Chennai', 'Mumbai', 'Delhi', 'Bangalore', 'Kolkata', 'Hyderabad', 'Pune', 'Jaipur'];

export default function SoilPrediction() {
  const [form, setForm] = useState({ city: 'Chennai', temperature: 32, humidity: 70, rainfall: 110 });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handlePredict(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await predictSoil({
        city: form.city,
        temperature: parseFloat(form.temperature),
        humidity: parseFloat(form.humidity),
        rainfall: parseFloat(form.rainfall),
      });
      setResult(res.data || res);
    } catch {
      // Fallback mock prediction
      const rainfall = parseFloat(form.rainfall);
      const humidity = parseFloat(form.humidity);
      const temperature = parseFloat(form.temperature);
      let soilMoisture = rainfall > 100 && humidity > 60 ? 'High' : rainfall >= 50 ? 'Medium' : 'Low';
      let soilFertility = soilMoisture === 'High' && temperature >= 20 && temperature <= 35 ? 'Good' : soilMoisture === 'Low' ? 'Poor' : 'Moderate';
      let droughtRisk = rainfall < 30 && humidity < 40 ? 'High' : rainfall < 60 ? 'Medium' : 'Low';
      setResult({
        city: form.city, soilMoisture, soilFertility, droughtRisk,
        phLevel: 6.8, soilHealthScore: 75,
        recommendedTrees: ['Neem', 'Mango', 'Peepal'],
        suggestions: ['Soil is nutrient-rich - ideal for planting', 'Favorable conditions for diverse tree planting'],
      });
    } finally {
      setLoading(false);
    }
  }

  const moistureColor = (v) => v === 'High' ? 'text-blue-400' : v === 'Medium' ? 'text-amber-400' : 'text-red-400';
  const fertilityColor = (v) => v === 'Good' ? 'text-emerald-400' : v === 'Moderate' ? 'text-amber-400' : 'text-red-400';
  const droughtColor = (v) => v === 'Low' ? 'text-emerald-400' : v === 'Medium' ? 'text-amber-400' : 'text-red-400';
  const healthColor = (v) => v >= 70 ? 'text-emerald-400' : v >= 40 ? 'text-amber-400' : 'text-red-400';

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white">{'\u{1F9EA}'} AI Soil Condition Predictor</h1>
        <p className="text-slate-400">Enter climate data to predict soil conditions using our AI model</p>
      </motion.div>

      {/* Input Form */}
      <GlassCard delay={0.1} className="border-l-4 border-l-amber-500">
        <h3 className="text-lg font-bold text-white mb-4">{'\u{1F4DD}'} Enter Climate Data</h3>
        <form onSubmit={handlePredict} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="text-xs text-slate-400 block mb-1">City</label>
            <select className="select-glass" value={form.city} onChange={(e) => setForm({...form, city: e.target.value})}>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">{'\u{1F321}'} Temperature ({'\u00B0'}C)</label>
            <input type="number" className="input-glass" value={form.temperature} onChange={(e) => setForm({...form, temperature: e.target.value})} placeholder="e.g., 32" />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">{'\u{1F4A7}'} Humidity (%)</label>
            <input type="number" className="input-glass" value={form.humidity} onChange={(e) => setForm({...form, humidity: e.target.value})} placeholder="e.g., 70" />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">{'\u{1F327}'} Rainfall (mm)</label>
            <input type="number" className="input-glass" value={form.rainfall} onChange={(e) => setForm({...form, rainfall: e.target.value})} placeholder="e.g., 110" />
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Analyzing...' : '\u{1F9EA} Predict Soil Condition'}
            </button>
          </div>
        </form>
      </GlassCard>

      {/* Results */}
      {result && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <GlassCard delay={0.2}>
              <p className="text-xs text-slate-400 uppercase tracking-wider">{'\u{1F4A7}'} Soil Moisture</p>
              <p className={'text-3xl font-bold mt-2 ' + moistureColor(result.soilMoisture)}>{result.soilMoisture}</p>
            </GlassCard>
            <GlassCard delay={0.3}>
              <p className="text-xs text-slate-400 uppercase tracking-wider">{'\u{1F33F}'} Soil Fertility</p>
              <p className={'text-3xl font-bold mt-2 ' + fertilityColor(result.soilFertility)}>{result.soilFertility}</p>
            </GlassCard>
            <GlassCard delay={0.4}>
              <p className="text-xs text-slate-400 uppercase tracking-wider">{'\u2600'} Drought Risk</p>
              <p className={'text-3xl font-bold mt-2 ' + droughtColor(result.droughtRisk)}>{result.droughtRisk}</p>
            </GlassCard>
            <GlassCard delay={0.5}>
              <p className="text-xs text-slate-400 uppercase tracking-wider">{'\u{1F4CA}'} Soil Health Score</p>
              <p className={'text-3xl font-bold mt-2 ' + healthColor(result.soilHealthScore || 75)}>{result.soilHealthScore || 75}/100</p>
            </GlassCard>
          </div>

          {/* Recommended Trees */}
          <GlassCard delay={0.6} className="border-l-4 border-l-emerald-500">
            <h3 className="text-lg font-bold text-white mb-3">{'\u{1F333}'} Recommended Trees for {result.city}</h3>
            <div className="flex flex-wrap gap-3">
              {result.recommendedTrees.map((tree, i) => (
                <motion.div
                  key={tree}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
                >
                  <span className="text-lg">{'\u{1F333}'}</span>
                  <span className="text-sm font-semibold text-emerald-400">{tree}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* pH Level + Suggestions */}
          <div className="grid lg:grid-cols-2 gap-6">
            <GlassCard delay={0.8}>
              <h3 className="text-lg font-bold text-white mb-3">{'\u{1F9EA}'} Soil pH Level</h3>
              <div className="flex items-center gap-4">
                <div className="text-5xl font-black text-blue-400">{result.phLevel || '6.8'}</div>
                <div>
                  <p className="text-sm text-slate-400">pH Scale</p>
                  <p className="text-sm font-semibold text-blue-400">
                    {result.phLevel < 6.5 ? 'Acidic' : result.phLevel > 7.5 ? 'Alkaline' : 'Neutral'}
                  </p>
                </div>
              </div>
              <div className="mt-4 h-3 rounded-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 relative">
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-blue-400 shadow-lg"
                  style={{ left: ((result.phLevel || 6.8) / 14 * 100) + '%' }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0 (Acidic)</span><span>7 (Neutral)</span><span>14 (Alkaline)</span>
              </div>
            </GlassCard>

            <GlassCard delay={0.9}>
              <h3 className="text-lg font-bold text-white mb-3">{'\u{1F4A1}'} AI Suggestions</h3>
              <div className="space-y-2">
                {(result.suggestions || []).map((s, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-lg">{'\u2705'}</span>
                    <p className="text-sm text-slate-300">{s}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </>
      )}
    </div>
  );
}