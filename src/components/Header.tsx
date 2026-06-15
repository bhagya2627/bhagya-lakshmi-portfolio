import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, GraduationCap } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export default function Header({ darkMode, onToggleTheme, onOpenResume }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link checking
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
        scrolled
          ? darkMode
            ? 'bg-slate-950/70 backdrop-blur-md border-b border-slate-900/60 shadow-lg'
            : 'bg-white/70 backdrop-blur-md border-b border-slate-200/40 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <motion.a
            id="nav-logo"
            href="#home"
            className="flex items-center space-x-2 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className={`p-2 rounded-xl transition-colors ${
              darkMode ? 'bg-purple-600/20 text-purple-400' : 'bg-purple-100 text-purple-600'
            }`}>
              <GraduationCap className="w-6 h-6 group-hover:rotate-6 transition-transform" />
            </div>
            <span className="font-sans font-bold text-xl tracking-tight">
              <span className={darkMode ? 'text-white' : 'text-slate-900'}>Bhagya</span>
              <span className="text-purple-600 dark:text-purple-400">Lakshmi</span>
            </span>
          </motion.a>

          {/* Desktop Nav Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                id={`nav-link-${link.id}`}
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? darkMode
                      ? 'text-white font-semibold'
                      : 'text-purple-700 font-semibold'
                    : darkMode
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-purple-600'
                }`}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeNavBackground"
                    className={`absolute inset-0 rounded-lg -z-10 ${
                      darkMode ? 'bg-slate-900/80' : 'bg-purple-50'
                    }`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right utility buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
            <motion.button
              id="nav-resume-btn"
              onClick={onOpenResume}
              className="flex items-center space-x-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:opacity-90 shadow-xs"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              <span>Get Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center space-x-3">
            <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg focus:outline-hidden ${
                darkMode ? 'text-slate-200 hover:bg-slate-900' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`md:hidden border-t ${
              darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
            }`}
          >
            <div className="px-4 py-4 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  id={`mobile-nav-link-${link.id}`}
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    activeSection === link.id
                      ? darkMode
                        ? 'bg-slate-900 text-purple-400 font-semibold'
                        : 'bg-purple-50 text-purple-700 font-semibold'
                      : darkMode
                        ? 'text-slate-300 hover:bg-slate-900'
                        : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-900/10 dark:border-slate-100/10 font-sans">
                <button
                  id="mobile-resume-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-bold text-center transition-all bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:opacity-90 shadow-xs"
                >
                  <span>Download Resume</span>
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
