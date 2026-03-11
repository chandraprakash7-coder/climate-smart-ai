// ============================================
// TreeRecommendation.jsx - AI Tree Recommendation Engine
// Recommends trees based on climate conditions
// ============================================
import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { recommendTrees } from '../services/treeService';

export default function TreeRecommendation() {
  const [form, setForm] = useState({ temperature: 32, humidity: 70, rainfall: 800, location: 'Chennai' });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await recommendTrees(form);
      setResults(res.data);
    } catch {
      // Fallback recommendations
      setResults({
        location: form.location,
        conditions: form,
        recommendations: [
          { name: 'Neem', icon: '\u{1F33F}', score: 92, co2PerYear: 21, growthRate: 'Medium', waterNeed: 'Low', benefits: ['Air purification', 'Medicinal'] },
          { name: 'Banyan', icon: '\u{1F333}', score: 88, co2PerYear: 22, growthRate: 'Slow', waterNeed: 'Medium', benefits: ['Massive shade', 'Ecosystem'] },
          { name: 'Peepal', icon: '\u{1F343}', score: 85, co2PerYear: 20, growthRate: 'Fast', waterNeed: 'Low', benefits: ['24hr oxygen', 'Air purification'] },
          { name: 'Bamboo', icon: '\u{1F38B}', score: 82, co2PerYear: 25, growthRate: 'Very Fast', waterNeed: 'Medium', benefits: ['Carbon champion', 'Fast growing'] },
          { name: 'Pongamia', icon: '\u{1F331}', score: 78, co2PerYear: 18, growthRate: 'Medium', waterNeed: 'Very Low', benefits: ['Drought tolerant', 'Biofuel'] },
          { name: 'Mango', icon: '\u{1F96D}', score: 75, co2PerYear: 16, growthRate: 'Medium', waterNeed: 'Medium', benefits: ['Fruit bearing', 'Shade'] },
        ],
      });
    } finally { setLoading(false); }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white">{'\u{1F333}'} Tree Recommendation Engine</h1>
        <p className="text-slate-400">Get AI-powered tree suggestions based on your local climate.</p>
      </motion.div>

      {/* Input Form */}
      <GlassCard delay={0.1}>
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Location</label>
            <input className="input-glass" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} placeholder="City name" />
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
              {loading ? 'Analyzing...' : 'Get Recommendations'}
            </button>
          </div>
        </form>
      </GlassCard>

      {/* Results */}
      {results && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-xl font-bold text-white">Recommended Trees for {results.location}</h2>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
              {results.recommendations.length} matches
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.recommendations.map((tree, i) => (
              <GlassCard key={i} delay={i * 0.1}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{tree.icon}</span>
                    <div>
                      <h3 className="font-bold text-white">{tree.name}</h3>
                      {tree.scientificName && <p className="text-xs text-slate-500 italic">{tree.scientificName}</p>}
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-lg text-xs font-bold ${tree.score >= 85 ? 'bg-emerald-500/20 text-emerald-400' : tree.score >= 70 ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'}`}>
                    {tree.score}%
                  </div>
                </div>
                {/* Score bar */}
                <div className="w-full h-2 rounded-full bg-white/10 mb-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: tree.score + '%' }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                    className={`h-full rounded-full ${tree.score >= 85 ? 'bg-emerald-500' : tree.score >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div className="p-2 rounded-lg bg-white/5">
                    <p className="text-slate-500">CO2/year</p>
                    <p className="font-semibold text-emerald-400">{tree.co2PerYear} kg</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5">
                    <p className="text-slate-500">Growth</p>
                    <p className="font-semibold text-blue-400">{tree.growthRate}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5">
                    <p className="text-slate-500">Water Need</p>
                    <p className="font-semibold text-cyan-400">{tree.waterNeed}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5">
                    <p className="text-slate-500">Match</p>
                    <p className="font-semibold text-amber-400">{tree.score >= 85 ? 'Excellent' : tree.score >= 70 ? 'Good' : 'Fair'}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {tree.benefits.map((b, j) => (
                    <span key={j} className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-slate-400 border border-white/10">{b}</span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
