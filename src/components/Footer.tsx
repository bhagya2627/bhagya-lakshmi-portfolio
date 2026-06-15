import { GraduationCap, ArrowUp, Linkedin, Github, Mail } from 'lucide-react';
import { personalInfo } from '../data';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`py-12 border-t transition-colors duration-300 no-print ${
        darkMode ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand Badge */}
          <div className="flex items-center space-x-2">
            <div className={`p-1.5 rounded-lg ${
              darkMode ? 'bg-purple-600/10 text-purple-400' : 'bg-purple-50 text-purple-600'
            }`}>
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-sans font-bold text-sm tracking-tight text-slate-800 dark:text-slate-200">
              Bhagya Lakshmi • CSE-AI Developer Portfolio
            </span>
          </div>

          {/* Social Icons inside Footer */}
          <div id="footer-social-group" className="flex items-center space-x-4">
            <a
              id="footer-linkedin"
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-slate-900 hover:text-white' : 'hover:bg-slate-200 hover:text-purple-700'
              }`}
              aria-label="LinkedIn Account Link"
            >
              <Linkedin size={18} />
            </a>
            <a
              id="footer-github"
              href={personalInfo.contact.github}
              target="_blank"
              rel="noreferrer"
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-slate-900 hover:text-white' : 'hover:bg-slate-200 hover:text-purple-700'
              }`}
              aria-label="GitHub Account Link"
            >
              <Github size={18} />
            </a>
            <a
              id="footer-email"
              href={`mailto:${personalInfo.contact.email}`}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-slate-900 hover:text-white' : 'hover:bg-slate-200 hover:text-purple-700'
              }`}
              aria-label="Send Email Form"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Scroll-To-Top trigger */}
          <button
            id="footer-scroll-top"
            onClick={handleScrollToTop}
            className={`p-2 rounded-xl transition-all flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
              darkMode
                ? 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-purple-700'
            }`}
          >
            <span>Scroll To Top</span>
            <ArrowUp size={14} className="animate-bounce" />
          </button>
        </div>

        {/* Legal copy and attribution lines */}
        <div className="mt-8 pt-8 border-t border-slate-800/10 dark:border-slate-800/20 flex flex-col sm:flex-row items-center justify-between text-[11px] font-medium text-slate-500">
          <p>© {new Date().getFullYear()} Bhagya Lakshmi. All Rights Reserved. Crafted for Job Applications & Github.</p>
          <p className="mt-2 sm:mt-0">Academic Merit • Computer Science & Engineering (Artificial Intelligence)</p>
        </div>
      </div>
    </footer>
  );
}
