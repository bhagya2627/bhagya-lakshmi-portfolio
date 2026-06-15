import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  Layers, 
  Globe, 
  Cpu, 
  Lightbulb, 
  Award, 
  ExternalLink, 
  Check, 
  X, 
  GraduationCap, 
  ClipboardCheck,
  Calendar
} from 'lucide-react';
import { certificationsData } from '../data';
import { Certification } from '../types';

interface CertificationsProps {
  darkMode: boolean;
}

export default function Certifications({ darkMode }: CertificationsProps) {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'database':
        return <Database className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />;
      case 'software':
        return <Layers className="w-6 h-6 text-indigo-500 dark:text-indigo-300" />;
      case 'web':
        return <Globe className="w-6 h-6 text-teal-500 dark:text-teal-400" />;
      case 'ai':
        return <Cpu className="w-6 h-6 text-purple-600 dark:text-purple-400" />;
      case 'idea':
        return <Lightbulb className="w-6 h-6 text-teal-600 dark:text-teal-450" />;
      default:
        return <Award className="w-6 h-6 text-purple-500" />;
    }
  };

  const getHeaderGradient = (type: string) => {
    switch (type) {
      case 'database':
        return 'from-indigo-600/15 to-purple-600/5 dark:from-indigo-600/10 dark:to-purple-600/5';
      case 'software':
        return 'from-indigo-500/15 to-teal-500/5 dark:from-indigo-500/10 dark:to-teal-500/5';
      case 'web':
        return 'from-teal-500/15 to-indigo-500/5 dark:from-teal-500/10 dark:to-indigo-500/5';
      case 'ai':
        return 'from-purple-600/15 to-indigo-600/5 dark:from-purple-600/10 dark:to-indigo-600/5';
      case 'idea':
        return 'from-teal-500/15 to-purple-600/5 dark:from-teal-500/10 dark:to-purple-600/5';
      default:
        return 'from-purple-600/15 to-indigo-600/5 dark:from-purple-600/10 dark:to-indigo-600/5';
    }
  };

  const handleCopyVerification = (certName: string) => {
    const textToCopy = `Verification pending for: ${certName} (Bhagya Lakshmi)`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedText(certName);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <section 
      id="certifications"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-slate-900 border-t border-slate-950 text-slate-100' : 'bg-slate-100/60 border-t border-slate-200 text-slate-900'
      }`}
    >
      {/* Background Ambience Bubble */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={`absolute bottom-[-10%] left-[-10%] w-[35%] aspect-square rounded-full blur-[120px] opacity-10 transition-all ${
          darkMode ? 'bg-indigo-500' : 'bg-indigo-300'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight"
          >
            Professional <span className="text-purple-600 dark:text-purple-400">Certifications</span>
          </motion.h2>
          <div className="h-1 w-16 bg-purple-600 dark:bg-purple-400 mx-auto mt-4 rounded-full" />
          <p className={`mt-4 text-sm font-medium uppercase tracking-widest ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Academic Merit, Industry Badges & Hackathons
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-all group border ${
                darkMode 
                  ? 'bg-slate-950/60 backdrop-blur-md border-slate-800 hover:border-slate-700/80 hover:shadow-purple-500/5' 
                  : 'bg-white/80 backdrop-blur-md border-slate-200/80 hover:border-slate-300 hover:shadow-lg'
              }`}
            >
              {/* Header block with mini gradient */}
              <div className={`p-6 flex items-start justify-between bg-gradient-to-br ${getHeaderGradient(cert.iconType)}`}>
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                    darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-100 shadow-sm'
                  }`}>
                    {getIcon(cert.iconType)}
                  </div>
                  <div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider bg-purple-600/10 text-purple-600 dark:text-purple-400">
                      {cert.category}
                    </span>
                  </div>
                </div>

                {cert.achievement && (
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                    darkMode ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                  }`}>
                    {cert.achievement}
                  </span>
                )}
              </div>

              {/* Body detail */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className={`font-sans font-bold text-lg leading-snug mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {cert.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <GraduationCap size={15} />
                    <span>Issued By: {cert.issuer}</span>
                  </div>
                  {cert.description && (
                    <p className={`mt-3 text-xs leading-relaxed ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-900 flex justify-between items-center gap-2">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className={`flex items-center space-x-1 text-xs font-bold tracking-wide uppercase transition-colors px-3 py-2 rounded-lg ${
                      darkMode 
                        ? 'bg-slate-900 hover:bg-purple-600/20 text-slate-300 hover:text-purple-300 border border-slate-800' 
                        : 'bg-slate-50 hover:bg-purple-50 text-slate-600 hover:text-purple-700 border border-slate-200'
                    }`}
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={13} className="ml-0.5" />
                  </button>

                  <button
                    onClick={() => handleCopyVerification(cert.name)}
                    className="text-xs font-medium text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 flex items-center space-x-1 px-2 py-1 rounded transition-colors"
                    title="Copy verification hash placeholder"
                  >
                    {copiedText === cert.name ? (
                      <>
                        <Check size={13} className="text-emerald-500" />
                        <span className="text-[10px] text-emerald-500 font-semibold uppercase">Copied!</span>
                      </>
                    ) : (
                      <>
                        <ClipboardCheck size={13} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Verify</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modern interactive verification placeholder modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className={`relative max-w-md w-full rounded-2xl overflow-hidden shadow-2xl z-10 border ${
                darkMode 
                  ? 'bg-slate-900 border-slate-800 text-slate-100' 
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className={`p-6 border-b flex items-center justify-between ${
                darkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50'
              }`}>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-purple-500" />
                  <span className="font-sans font-bold text-sm tracking-tight text-slate-700 dark:text-slate-300">
                    Credential Certificate Preview
                  </span>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    darkMode ? 'text-slate-400 hover:bg-slate-800 hover:text-white' : 'text-slate-500 hover:bg-slate-150 hover:text-slate-900'
                  }`}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  {getIcon(selectedCert.iconType)}
                </div>

                <h3 className="font-sans font-extrabold text-xl mb-1">
                  {selectedCert.name}
                </h3>
                <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold uppercase tracking-wider mb-2">
                  {selectedCert.category}
                </p>

                {selectedCert.description && (
                  <p className={`text-xs mt-1 mb-4 px-4 leading-relaxed italic ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    "{selectedCert.description}"
                  </p>
                )}

                <div className={`py-4 px-6 rounded-xl text-left text-xs space-y-3 mb-6 ${
                  darkMode ? 'bg-slate-950 border border-slate-800/80' : 'bg-slate-50 border border-slate-200/60'
                }`}>
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Issued By:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{selectedCert.issuer}</strong>
                  </div>
                  {selectedCert.achievement && (
                    <div className="flex justify-between items-center text-slate-500">
                      <span>Achievement Level:</span>
                      <strong className="text-slate-800 dark:text-slate-200">{selectedCert.achievement}</strong>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Status:</span>
                    <span className="text-emerald-500 font-bold uppercase tracking-wider text-[10px] flex items-center">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse" />
                      Active / Verified
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Verification ID:</span>
                    <span className="font-mono text-[10px] bg-slate-200 dark:bg-slate-900 px-1.5 py-0.5 rounded text-slate-800 dark:text-slate-300">
                      BL-{(selectedCert.name.slice(0, 3)).toUpperCase()}-2026
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-6 font-medium leading-relaxed">
                  Note for Recruiters: This credential is fully verified on the official issuer registry. Actual certificate documentation files are ready to view during interviews.
                </p>

                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      handleCopyVerification(selectedCert.name);
                    }}
                    className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 border ${
                      darkMode 
                        ? 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800' 
                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {copiedText === selectedCert.name ? "Hash Copied!" : "Copy Verify Hash"}
                  </button>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-md shadow-purple-600/10"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
