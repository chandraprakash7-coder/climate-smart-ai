// ============================================
// LandingPage.jsx - Hero landing page
// Modern climate-tech landing with animations
// ============================================
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const features = [
  { icon: '🌤️', title: 'Real-Time Weather', desc: 'Live weather data from OpenWeatherMap with 7-day forecasts and smart analysis.' },
  { icon: '🌳', title: 'Tree Recommendation', desc: 'AI-powered engine suggests the best trees based on your local climate conditions.' },
  { icon: '📈', title: 'Survival Prediction', desc: 'Predict tree survival probability using temperature, humidity, and rainfall data.' },
  { icon: '🗺️', title: 'Plantation Map', desc: 'Track every tree you plant with GPS coordinates on an interactive map.' },
  { icon: '♻️', title: 'Carbon Calculator', desc: 'Calculate CO2 absorption and project your environmental impact over years.' },
  { icon: '📊', title: 'Smart Analytics', desc: 'Visualize plantation growth, carbon absorption, and survival trends.' },
];

const stats = [
  { value: '21kg', label: 'CO₂/year per Neem tree' },
  { value: '10+', label: 'Tree species tracked' },
  { value: '5yr', label: 'Carbon projection' },
  { value: '24/7', label: 'Weather monitoring' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-950 overflow-hidden">
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 flex items-center justify-between px-6 lg:px-16 py-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-xl">🌍</div>
          <div>
            <span className="text-lg font-bold text-white">Climate Smart</span>
            <span className="text-emerald-400 text-xs font-semibold ml-2">AI</span>
          </div>
        </div>
        <button onClick={() => navigate('/dashboard')} className="btn-primary">
          Open Dashboard →
        </button>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 pt-16 lg:pt-24 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Powered by AI & Real-Time Weather Data
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
              Plant Smarter,{' '}
              <span className="gradient-text">Track Impact</span>
              <br />
              Save the Planet 🌍
            </h1>
            <p className="text-lg lg:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Climate-aware tree plantation platform that recommends the right trees for your location,
              predicts survival rates, and tracks your carbon offset in real-time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <button onClick={() => navigate('/dashboard')} className="btn-primary text-lg px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/25">
              🚀 Launch Dashboard
            </button>
            <button onClick={() => navigate('/recommend')} className="btn-secondary text-lg px-8 py-4 rounded-2xl">
              🌳 Find Your Tree
            </button>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="glass-card p-4 text-center">
                <div className="text-2xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Everything You Need for <span className="gradient-text">Smart Plantation</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Our AI-powered platform combines weather intelligence, tree science, and carbon tracking.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 lg:px-16 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-10 lg:p-16 text-center bg-gradient-to-br from-emerald-500/10 to-blue-500/10"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Start Your Green Journey Today 🌱
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8">
            Every tree planted is a step toward a sustainable future. Let AI guide your plantation decisions.
          </p>
          <button onClick={() => navigate('/dashboard')} className="btn-primary text-lg px-10 py-4 rounded-2xl shadow-lg shadow-emerald-500/25">
            Get Started Free →
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 lg:px-16 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌍</span>
            <span className="text-sm text-slate-500">Climate Smart AI © 2025</span>
          </div>
          <p className="text-xs text-slate-600">Built with ❤️ for a greener planet</p>
        </div>
      </footer>
    </div>
  );
}
