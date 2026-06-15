import { motion } from 'motion/react';
import { Sparkles, BrainCircuit, HeartHandshake, Award } from 'lucide-react';
import { personalInfo } from '../data';

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  const corePillars = [
    {
      icon: <BrainCircuit className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
      title: 'Artificial Intelligence',
      description: 'Interested in machine learning patterns, predictive categorization, and intelligent automation systems.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      title: 'Web Engineering',
      description: 'Building highly responsive, animated interface layers with modular component systems and strict design details.',
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-teal-500 dark:text-teal-400" />,
      title: 'Creative Problem Solving',
      description: 'Formulating neat mathematical models and optimizing code logic to solve practical structural challenges.',
    },
  ];

  return (
    <section
      id="about"
      className={`py-24 transition-colors duration-300 relative ${
        darkMode ? 'bg-slate-900/40 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight"
          >
            About <span className="text-purple-600 dark:text-purple-400">Me</span>
          </motion.h2>
          <div className="h-1 w-16 bg-purple-600 dark:bg-purple-400 mx-auto mt-4 rounded-full" />
          <p className={`mt-4 text-sm font-medium uppercase tracking-widest ${
            darkMode ? 'text-slate-500' : 'text-slate-400'
          }`}>
            My Identity, Passion & Academic Mission
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Detail */}
          <div className="col-span-1 lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h3 className="text-xl sm:text-2xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400">
                Pioneering the Synergy of AI and Modern Engineering
              </h3>
              
              {personalInfo.aboutText.map((paragraph, index) => (
                <p
                  key={index}
                  className={`font-sans leading-relaxed text-sm sm:text-base ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Quick Micro-Credentials Cards */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className={`p-4 rounded-xl border ${
                darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center space-x-2 text-purple-500 mb-1.5">
                  <Award className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Institution</span>
                </div>
                <p className="text-xs font-semibold leading-snug">
                  Vignan's Institute of Engineering for Women
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${
                darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center space-x-2 text-indigo-500 mb-1.5">
                  <BrainCircuit className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Domain Focus</span>
                </div>
                <p className="text-xs font-semibold leading-snug">
                  Artificial Intelligence & Machine Learning
                </p>
              </div>
            </div>
          </div>

          {/* Right Pillar Cards */}
          <div className="col-span-1 lg:col-span-5 space-y-4">
            {corePillars.map((pillar, i) => (
              <motion.div
                id={`about-pillar-${i}`}
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`p-6 rounded-2xl border transition-all ${
                  darkMode
                    ? 'bg-slate-950/50 border-slate-800/60 hover:bg-slate-950 hover:border-purple-500/20'
                    : 'bg-slate-50/80 border-slate-200/50 hover:bg-slate-50 hover:border-purple-500/30 shadow-xs'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl shrink-0 ${
                    darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-100 shadow-sm'
                  }`}>
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className={`text-base font-bold font-sans ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {pillar.title}
                    </h4>
                    <p className={`mt-1.5 text-xs font-sans leading-relaxed ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
