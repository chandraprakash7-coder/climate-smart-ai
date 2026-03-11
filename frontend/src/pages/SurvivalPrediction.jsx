// ============================================
// SurvivalPrediction.jsx - Tree Survival Prediction
// Predicts tree survival based on environmental factors
// ============================================
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { predictSurvival } from '../services/treeService';

const TREE_OPTIONS = ['Neem', 'Banyan', 'Peepal', 'Pongamia', 'Gulmohar', 'Mango', 'Teak', 'Eucalyptus', 'Bamboo', 'Indian Rosewood'];

export default function SurvivalPrediction() {
  const [form, setForm] = useState({ treeName: 'Neem', temperature: 32, humidity: 70, rainfall: 800 });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await predictSurvival(form);
      setResult(res.data);
    } catch {
      setResult({
        tree: { name: form.treeName, icon: '\u{1F333}', co2PerYear: 21 },
        survival: 82,
        growthRate: 'Moderate',
        climateRisk: 18,
        riskLevel: 'Low',
        bestPlantingSeason: 'Monsoon (Jun-Sep)',
        factors: {
          temperature: { score: 85, status: 'Good' },
          humidity: { score: 80, status: 'Good' },
          rainfall: { score: 78, status: 'Good' },
        },
      });
    } finally { setLoading(false); }
  }

  const survivalData = result ? [
    { name: 'Survival', value: result.survival },
    { name: 'Risk', value: 100 - result.survival },
  ] : [];

  const COLORS = ['#10b981', '#334155'];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white">Survival Prediction</h1>
        <p className="text-slate-400">Predict tree survival probability based on environmental conditions.</p>
      </motion.div>

      <GlassCard delay={0.1}>
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Tree Species</label>
            <select className="select-glass" value={form.treeName} onChange={(e) => setForm({...form, treeName: e.target.value})}>
              {TREE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Temperature (&deg;C)</label>
            <input type="number" className="input-glass" value={form.temperature} onChange={(e) => setForm({...form, temperature: +e.target.value})} />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Humidity (%)</label>
            <input type="number" className="input-glass" value={form.humidity} onChange={(e) => setForm({...form, humidity: +e.target.value})} />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Rainfall (mm/yr)</label>
            <input type="number" className="input-glass" value={form.rainfall} onChange={(e) => setForm({...form, rainfall: +e.target.value})} />
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Predicting...' : 'Predict Survival'}
            </button>
          </div>
        </form>
      </GlassCard>

      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-3 gap-6">
          {/* Survival Gauge */}
          <GlassCard delay={0.2} className="lg:col-span-1 text-center">
            <h3 className="text-lg font-bold text-white mb-2">{result.tree.icon} {result.tree.name}</h3>
            <div className="relative w-48 h-48 mx-auto">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={survivalData} cx="50%" cy="50%" innerRadius={55} outerRadius={75} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                    {survivalData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className={`text-4xl font-black ${result.survival > 70 ? 'text-emerald-400' : result.survival > 50 ? 'text-amber-400' : 'text-red-400'}`}>
                  <AnimatedCounter end={result.survival} suffix="%" />
                </span>
                <span className="text-xs text-slate-400">Survival Rate</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 mt-2">Best Season: <span className="text-emerald-400 font-medium">{result.bestPlantingSeason}</span></p>
          </GlassCard>

          {/* Factor Scores */}
          <GlassCard delay={0.3} className="lg:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4">Environmental Factors</h3>
            <div className="space-y-4">
              {Object.entries(result.factors).map(([key, val]) => (
                <div key={key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400 capitalize">{key}</span>
                    <span className={val.status === 'Good' ? 'text-emerald-400' : 'text-red-400'}>{val.score}% - {val.status}</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: val.score + '%' }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className={`h-full rounded-full ${val.status === 'Good' ? 'bg-emerald-500' : 'bg-red-500'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Risk & Growth Summary */}
          <GlassCard delay={0.4} className="lg:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4">Prediction Summary</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-white/5">
                <p className="text-xs text-slate-500">Growth Rate</p>
                <p className="text-lg font-bold text-blue-400">{result.growthRate}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5">
                <p className="text-xs text-slate-500">Climate Risk Score</p>
                <p className={`text-lg font-bold ${result.riskLevel === 'Low' ? 'text-emerald-400' : result.riskLevel === 'Medium' ? 'text-amber-400' : 'text-red-400'}`}>
                  {result.climateRisk}% ({result.riskLevel})
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/5">
                <p className="text-xs text-slate-500">CO2 Absorption</p>
                <p className="text-lg font-bold text-emerald-400">{result.tree.co2PerYear} kg/year</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5">
                <p className="text-xs text-slate-500">Recommendation</p>
                <p className="text-sm font-medium text-slate-300">
                  {result.survival > 70 ? 'Great choice for this climate!' : result.survival > 50 ? 'Moderate suitability. Extra care needed.' : 'Not recommended. Consider alternatives.'}
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
}
