// ============================================
// Analytics.jsx - Analytics Dashboard
// Charts for plantation growth, carbon, and survival
// ============================================
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { getAnalytics } from '../services/carbonService';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const res = await getAnalytics();
        setData(res.data);
      } catch {
        setData({
          totalTrees: 6,
          totalCO2: 121,
          plantationGrowth: [
            { month: 'Jan', trees: 2 }, { month: 'Feb', trees: 1 }, { month: 'Mar', trees: 1 },
            { month: 'Apr', trees: 0 }, { month: 'May', trees: 0 }, { month: 'Jun', trees: 0 },
            { month: 'Jul', trees: 0 }, { month: 'Aug', trees: 1 }, { month: 'Sep', trees: 0 },
            { month: 'Oct', trees: 0 }, { month: 'Nov', trees: 1 }, { month: 'Dec', trees: 0 },
          ],
          carbonByType: [
            { name: 'Neem', co2PerYear: 21, count: 1, totalCO2: 21 },
            { name: 'Banyan', co2PerYear: 22, count: 1, totalCO2: 22 },
            { name: 'Peepal', co2PerYear: 20, count: 1, totalCO2: 20 },
            { name: 'Bamboo', co2PerYear: 25, count: 1, totalCO2: 25 },
            { name: 'Mango', co2PerYear: 16, count: 1, totalCO2: 16 },
            { name: 'Eucalyptus', co2PerYear: 23, count: 1, totalCO2: 23 },
          ],
          survivalData: [
            { name: 'Neem', survival: 92, location: 'Chennai' },
            { name: 'Banyan', survival: 88, location: 'Chennai' },
            { name: 'Peepal', survival: 85, location: 'Bangalore' },
            { name: 'Bamboo', survival: 90, location: 'Chennai' },
            { name: 'Mango', survival: 78, location: 'Mumbai' },
            { name: 'Eucalyptus', survival: 82, location: 'Chennai' },
          ],
        });
      } finally { setLoading(false); }
    }
    fetch();
  }, []);

  const chartTooltip = { contentStyle: { background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#e2e8f0', fontSize: '12px' } };

  if (loading) {
    return <div className="flex items-center justify-center h-96"><div className="spinner" /></div>;
  }

  // Calculate average survival
  const avgSurvival = data && data.survivalData ? Math.round(data.survivalData.reduce((s, d) => s + d.survival, 0) / data.survivalData.length) : 0;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
        <p className="text-slate-400">Visualize your plantation impact and environmental data.</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard delay={0.1}>
          <p className="text-xs text-slate-400 uppercase tracking-wider">Total Trees</p>
          <p className="text-3xl font-bold text-emerald-400 mt-1"><AnimatedCounter end={data ? data.totalTrees : 0} /></p>
        </GlassCard>
        <GlassCard delay={0.15}>
          <p className="text-xs text-slate-400 uppercase tracking-wider">Total CO2/year</p>
          <p className="text-3xl font-bold text-green-400 mt-1"><AnimatedCounter end={data ? data.totalCO2 : 0} suffix=" kg" /></p>
        </GlassCard>
        <GlassCard delay={0.2}>
          <p className="text-xs text-slate-400 uppercase tracking-wider">Tree Types</p>
          <p className="text-3xl font-bold text-blue-400 mt-1"><AnimatedCounter end={data && data.carbonByType ? data.carbonByType.length : 0} /></p>
        </GlassCard>
        <GlassCard delay={0.25}>
          <p className="text-xs text-slate-400 uppercase tracking-wider">Avg Survival</p>
          <p className="text-3xl font-bold text-amber-400 mt-1">
            <AnimatedCounter end={avgSurvival} suffix="%" />
          </p>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Plantation Growth */}
        <GlassCard delay={0.3}>
          <h3 className="text-lg font-bold text-white mb-4">Tree Plantation Growth</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data ? data.plantationGrowth : []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} allowDecimals={false} />
              <Tooltip {...chartTooltip} />
              <Bar dataKey="trees" fill="#10b981" radius={[8, 8, 0, 0]} name="Trees Planted" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Carbon by Tree Type */}
        <GlassCard delay={0.4}>
          <h3 className="text-lg font-bold text-white mb-4">Carbon Absorption by Tree Type</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={data ? data.carbonByType : []} cx="50%" cy="50%" outerRadius={100} dataKey="totalCO2" nameKey="name" label={({ name, totalCO2 }) => name + ': ' + totalCO2 + 'kg'}>
                {(data ? data.carbonByType : []).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip {...chartTooltip} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Survival Probability */}
        <GlassCard delay={0.5}>
          <h3 className="text-lg font-bold text-white mb-4">Tree Survival Probability</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data ? data.survivalData : []} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} width={80} />
              <Tooltip {...chartTooltip} />
              <Bar dataKey="survival" radius={[0, 8, 8, 0]} name="Survival %">
                {(data ? data.survivalData : []).map((entry, i) => (
                  <Cell key={i} fill={entry.survival > 85 ? '#10b981' : entry.survival > 70 ? '#3b82f6' : '#f59e0b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* CO2 Rate Comparison */}
        <GlassCard delay={0.6}>
          <h3 className="text-lg font-bold text-white mb-4">CO2 Absorption Comparison</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data ? data.carbonByType : []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} angle={-30} textAnchor="end" height={60} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip {...chartTooltip} />
              <Bar dataKey="co2PerYear" fill="#6366f1" radius={[8, 8, 0, 0]} name="CO2 per Year (kg)" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  );
}
