// ============================================
// GlassCard.jsx - Glassmorphism card component
// Reusable card with glass effect and hover animation
// ============================================
import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = true, delay = 0, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={`glass-card p-6 ${className || ''}`}
    >
      {children}
    </motion.div>
  );
}
