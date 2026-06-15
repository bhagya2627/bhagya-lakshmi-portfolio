import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ darkMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      id="theme-toggle-btn"
      onClick={onToggle}
      className={`relative inline-flex h-9 w-16 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-hidden focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
        darkMode ? 'bg-slate-700' : 'bg-slate-200'
      }`}
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme Mode</span>
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`pointer-events-none flex h-8 w-8 items-center justify-center rounded-full shadow-md ring-0 transition duration-200 ${
          darkMode ? 'translate-x-7 bg-purple-600 text-purple-100' : 'translate-x-0 bg-white text-amber-500'
        }`}
      >
        {darkMode ? (
          <Moon size={16} className="fill-purple-200" id="theme-icon-moon" />
        ) : (
          <Sun size={16} className="fill-amber-100 animate-pulse" id="theme-icon-sun" />
        )}
      </motion.div>
    </button>
  );
}
