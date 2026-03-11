// ============================================
// CarbonCalculator.jsx - Carbon Offset Calculator
// Calculate CO2 absorbed by trees with projections
// ============================================
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { calculateCarbon, getCarbonImpact } from '../services/carbonService';

const CO2_RATES = {
  'Neem': 21, 'Banyan': 22, 'Peepal': 20, 'Pongamia': 18, 'Gulmohar': 17,
  'Mango': 16, 'Teak': 15, 'Eucalyptus': 23, 'Bamboo': 25, 'Indian Rosewood': 19,
};

export default function CarbonCalculator() {
  const [form, setForm] = useState({ treeName: 'Neem', count: 10, years: 5 });
  const [result, setResult] = useState(null);
  const [impact, setImpact] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetch() {
      try {
        const res = await getCarbonImpact();
        setImpact(res.data);
      } catch {
        setImpact({ totalTrees: 6, totalCO2Absorbed: 85, equivalentCars: '0.02', equivalentFlights: '0.09', impactRating: 'Growing', fiveYearProjection: [
          { year: 'Year 1', projected: 120, cumulative: 120 },
          { year: 'Year 2', projected: 126, cumulative: 252 },
          { year: 'Year 3', projected: 132, cumulative: 396 },
          { year: 'Year 4', projected: 138, cumulative: 552 },
          { year: 'Year 5', projected: 144, cumulative: 720 },
        ] });
      }
    }
    fetch();
  }, []);

  async function handleCalculate(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await calculateCarbon(form);
      setResult(res.data);
    } catch {
      const rate = CO2_RATES[form.treeName] || 18;
      const projection = [];
      for (let y = 1; y <= form.years; y++) {
        const growthFactor = Math.min(1.5, 1 + (y - 1) * 0.05);
        projection.push({ year: y, absorbed: Math.round(rate * form.count * growthFactor), cumulative: Math.round(rate * form.count * y * (1 + (y - 1) * 0.025)) });
      }
      setResult({ treeName: form.treeName, count: form.count, years: form.years, ratePerTree: rate, totalAbsorbed: Math.round(rate * form.count * form.years), equivalentCars: (rate * form.count * form.years / 4600).toFixed(2), equivalentFlights: (rate * form.count * form.years / 900).toFixed(2), projection });
    } finally { setLoading(false); }
  }

  const chartTooltip = { contentStyle: { background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#e2e8f0', fontSize: '12px' } };

  const impactRatingColor = impact && impact.impactRating === 'Excellent' ? 'text-emerald-400' : impact && impact.impactRating === 'Good' ? 'text-blue-400' : 'text-amber-400';

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white">Carbon Offset Calculator</h1>
        <p className="text-slate-400">Calculate CO2 absorption and project your environmental impact.</p>
      </motion.div>

      {/* Current Impact Summary */}
      {impact && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard delay={0.1}>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Total Trees Planted</p>
            <p className="text-3xl font-bold text-emerald-400 mt-1"><AnimatedCounter end={impact.totalTrees} /></p>
          </GlassCard>
          <GlassCard delay={0.15}>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Total CO2 Absorbed</p>
            <p className="text-3xl font-bold text-green-400 mt-1"><AnimatedCounter end={impact.totalCO2Absorbed} suffix=" kg" /></p>
          </GlassCard>
          <GlassCard delay={0.2}>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Cars Offset</p>
            <p className="text-3xl font-bold text-blue-400 mt-1">{impact.equivalentCars}</p>
          </GlassCard>
          <GlassCard delay={0.25}>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Impact Rating</p>
            <p className={'text-3xl font-bold mt-1 ' + impactRatingColor}>{impact.impactRating}</p>
          </GlassCard>
        </div>
      )}

      {/* Calculator Form */}
      <GlassCard delay={0.3}>
        <h3 className="text-lg font-bold text-white mb-4">Calculate Carbon Offset</h3>
        <form onSubmit={handleCalculate} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-xs text-slate-400 block mb-2">Tree Type</label>
            <select className="select-glass" value={form.treeName} onChange={(e) => setForm({...form, treeName: e.target.value})}>
              {Object.entries(CO2_RATES).map(([name, rate]) => (
                <option key={name} value={name}>{name} ({rate} kg CO2/yr)</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-2">Number of Trees</label>
            <input type="number" min="1" className="input-glass" value={form.count} onChange={(e) => setForm({...form, count: Math.max(1, +e.target.value)})} />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-2">Years</label>
            <input type="number" min="1" max="20" className="input-glass" value={form.years} onChange={(e) => setForm({...form, years: Math.max(1, +e.target.value)})} />
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Calculating...' : 'Calculate'}
            </button>
          </div>
        </form>
      </GlassCard>

      {/* Calculation Results */}
      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <GlassCard delay={0} className="text-center bg-gradient-to-br from-emerald-500/10 to-green-500/10">
              <p className="text-sm text-slate-400">Total CO2 Absorbed</p>
              <p className="text-4xl font-black text-emerald-400 mt-2"><AnimatedCounter end={result.totalAbsorbed} /></p>
              <p className="text-sm text-slate-500 mt-1">kilograms</p>
            </GlassCard>
            <GlassCard delay={0.1} className="text-center bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
              <p className="text-sm text-slate-400">Equivalent Cars Offset</p>
              <p className="text-4xl font-black text-blue-400 mt-2">{result.equivalentCars}</p>
              <p className="text-sm text-slate-500 mt-1">cars/year</p>
            </GlassCard>
            <GlassCard delay={0.2} className="text-center bg-gradient-to-br from-purple-500/10 to-pink-500/10">
              <p className="text-sm text-slate-400">Equivalent Flights</p>
              <p className="text-4xl font-black text-purple-400 mt-2">{result.equivalentFlights}</p>
              <p className="text-sm text-slate-500 mt-1">flights offset</p>
            </GlassCard>
          </div>

          {/* Projection Chart */}
          <GlassCard delay={0.3}>
            <h3 className="text-lg font-bold text-white mb-4">Carbon Absorption Projection</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={result.projection}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => 'Year ' + v} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip {...chartTooltip} />
                <Bar dataKey="absorbed" fill="#10b981" radius={[8, 8, 0, 0]} name="Annual CO2 (kg)" />
                <Bar dataKey="cumulative" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Cumulative CO2 (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>
      )}

      {/* 5-Year Projection from Impact */}
      {impact?.fiveYearProjection?.length > 0 && (
        <GlassCard delay={0.5}>
          <h3 className="text-lg font-bold text-white mb-4">5-Year Carbon Projection (All Planted Trees)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={impact.fiveYearProjection}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="year" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip {...chartTooltip} />
              <Line type="monotone" dataKey="cumulative" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} name="Cumulative CO2 (kg)" />
              <Line type="monotone" dataKey="projected" stroke="#60a5fa" strokeWidth={2} strokeDasharray="5 5" name="Annual (kg)" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      )}
    </div>
  );
}
