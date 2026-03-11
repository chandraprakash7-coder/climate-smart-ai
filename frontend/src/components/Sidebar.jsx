// ============================================
// Sidebar.jsx - Navigation sidebar component
// Responsive sidebar with icons and active state
// ============================================
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '\u{1F4CA}' },
  { path: '/weather', label: 'Weather', icon: '\u{1F324}' },
  { path: '/recommend', label: 'Tree Rec.', icon: '\u{1F333}' },
  { path: '/predict', label: 'Survival', icon: '\u{1F4C8}' },
  { path: '/map', label: 'Map', icon: '\u{1F5FA}' },
  { path: '/carbon', label: 'Carbon', icon: '\u267B' },
  { path: '/analytics', label: 'Analytics', icon: '\u{1F4C9}' },
  { path: '/soil', label: 'Soil AI', icon: '\u{1F9EA}' },
];

export default function Sidebar({ isOpen, onToggle }) {
  const navigate = useNavigate();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onToggle} />
      )}

      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className={`fixed top-0 left-0 h-full z-50 flex flex-col
          ${isOpen ? 'w-64' : 'w-20'}
          bg-dark-900/95 backdrop-blur-xl border-r border-white/10
          transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-xl flex-shrink-0">
            {'\u{1F30D}'}
          </div>
          <div className={`${!isOpen && 'lg:hidden'} overflow-hidden`}>
            <h1 className="text-sm font-bold text-white whitespace-nowrap">Climate Smart</h1>
            <p className="text-[10px] text-emerald-400 font-medium whitespace-nowrap">AI Powered</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => window.innerWidth < 1024 && onToggle?.()}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              <span className={`${!isOpen && 'lg:hidden'} whitespace-nowrap`}>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Back to Home */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all w-full"
          >
            <span className="text-lg flex-shrink-0">{'\u{1F3E0}'}</span>
            <span className={`${!isOpen && 'lg:hidden'} whitespace-nowrap`}>Home</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
}
