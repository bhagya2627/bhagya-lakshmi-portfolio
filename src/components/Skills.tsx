import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Database, FileSpreadsheet, Terminal, Command, CheckCircle2 } from 'lucide-react';
import { skillsData } from '../data';

interface SkillsProps {
  darkMode: boolean;
}

export default function Skills({ darkMode }: SkillsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Helpfully link icon names from data to real Lucide icons
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'PythonIcon':
        return <Terminal className="w-6 h-6 text-teal-500" />;
      case 'CodeIcon':
        return <Code2 className="w-6 h-6 text-indigo-600 dark:text-indigo-450" />;
      case 'DatabaseIcon':
        return <Database className="w-6 h-6 text-purple-600 dark:text-purple-450" />;
      case 'FileSpreadsheetIcon':
        return <FileSpreadsheet className="w-6 h-6 text-teal-600 dark:text-teal-400" />;
      default:
        return <Command className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <section
      id="skills"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-[40%] right-[-15%] w-[40%] aspect-square rounded-full blur-[100px] opacity-15 transition-all ${
          darkMode ? 'bg-purple-800' : 'bg-purple-200'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            id="skills-heading"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight"
          >
            My Technical <span className="text-purple-600 dark:text-purple-400">Skills</span>
          </motion.h2>
          <div className="h-1 w-16 bg-purple-600 dark:bg-purple-400 mx-auto mt-4 rounded-full" />
          <p className={`mt-4 text-sm font-medium uppercase tracking-widest ${
            darkMode ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Core Competences, Languages & Technologies
          </p>
        </div>

        {/* Responsive Flex / Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skillsData.map((skill, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                id={`skill-card-${index}`}
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`p-6 rounded-2xl border transition-all duration-300 relative ${
                  darkMode
                    ? isHovered
                      ? 'bg-slate-900 border-purple-500/30 shadow-lg shadow-purple-950/20'
                      : 'bg-slate-900/40 border-slate-800/80'
                    : isHovered
                      ? 'bg-white border-purple-500/40 shadow-lg shadow-purple-100/45'
                      : 'bg-white/80 border-slate-200/60 shadow-xs'
                }`}
              >
                {/* Visual Glow Layer */}
                {isHovered && (
                  <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent blur-md transition-opacity duration-300" />
                )}

                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3.5">
                    {/* Circle icon frame */}
                    <div className={`p-3 rounded-xl border ${
                      darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100'
                    }`}>
                      {renderIcon(skill.iconName)}
                    </div>
                    <div>
                      <h3 className="font-sans font-extrabold text-lg">
                        {skill.name}
                      </h3>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        darkMode ? 'bg-purple-950/40 text-purple-400' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {skill.category}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                    {skill.level}% Proficiency
                  </span>
                </div>

                <p className={`mt-4 text-xs font-sans leading-relaxed ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {skill.description}
                </p>

                {/* Animated Horizontal Progress Bar */}
                <div className="mt-5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    <span>Expertise Level</span>
                    <span>{skill.level >= 90 ? 'Mastery' : skill.level >= 80 ? 'Advanced' : 'Intermediate'}</span>
                  </div>
                  <div className={`h-2 w-full rounded-full overflow-hidden ${
                    darkMode ? 'bg-slate-800' : 'bg-slate-200/70'
                  }`}>
                    <motion.div
                      id={`skill-bar-${index}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                      className={`h-full bg-gradient-to-r rounded-full ${
                        index % 3 === 0 
                          ? 'from-purple-500 to-indigo-600' 
                          : index % 3 === 1 
                          ? 'from-indigo-600 to-teal-500' 
                          : 'from-teal-500 to-purple-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Interactive Checks for features */}
                <div className="mt-4 pt-4 border-t border-slate-800/10 dark:border-slate-800/30 flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[10px] font-sans text-slate-500 font-medium">Verified Academic Competence</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Tool Quote / Inspiration */}
        <div className="mt-16 text-center max-w-xl mx-auto">
          <p className={`text-xs italic font-sans ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            "Knowledge is not just coding, it's about structuring data, processing loops, and engineering solution patterns."
          </p>
        </div>
      </div>
    </section>
  );
}
