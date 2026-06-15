import { motion } from 'motion/react';
import { Calendar, GraduationCap, School, BookOpen, Star } from 'lucide-react';
import { educationTimeline } from '../data';

interface EducationProps {
  darkMode: boolean;
}

export default function Education({ darkMode }: EducationProps) {
  const getTimelineIcon = (index: number) => {
    switch (index) {
      case 0:
        return <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 1:
        return <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      default:
        return <School className="w-5 h-5 text-teal-500 dark:text-teal-400" />;
    }
  };

  return (
    <section
      id="education"
      className={`py-24 transition-colors duration-300 relative ${
        darkMode ? 'bg-slate-900/40 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            id="education-heading"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight"
          >
            Academic <span className="text-purple-600 dark:text-purple-400">Journey</span>
          </motion.h2>
          <div className="h-1 w-16 bg-purple-600 dark:bg-purple-400 mx-auto mt-4 rounded-full" />
          <p className={`mt-4 text-sm font-medium uppercase tracking-widest ${
            darkMode ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Education Timeline & Qualifications
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-purple-600 via-indigo-600 to-teal-500/30 rounded-full" />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {educationTimeline.map((edu, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  id={`edu-timeline-node-${index}`}
                  key={edu.institution}
                  className="relative flex flex-col md:flex-row items-start md:items-center justify-between"
                >
                  {/* Visual Node Dot Indicator */}
                  <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${
                        darkMode
                          ? 'bg-slate-900 border-slate-950 text-white shadow-lg shadow-purple-950/40'
                          : 'bg-white border-purple-100 text-slate-800 shadow-md shadow-purple-100/30'
                      }`}
                    >
                      {getTimelineIcon(index)}
                    </motion.div>
                  </div>

                  {/* Left Column (Desktop Spacer / Content alignment) */}
                  <div className={`w-full md:w-[45%] pl-20 md:pl-0 ${
                    isEven ? 'md:text-right md:order-1' : 'md:text-left md:order-3'
                  }`}>
                    {/* Time Frame Badge */}
                    <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-4 border ${
                      darkMode
                        ? 'bg-slate-950/80 border-slate-800/80 text-purple-400'
                        : 'bg-purple-50 border-purple-100 text-purple-700'
                    }`}>
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.duration}</span>
                    </div>

                    {/* Educational Card content */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, type: 'spring' }}
                      className={`p-6 rounded-2xl border transition-all ${
                        darkMode
                          ? 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-950 hover:border-purple-500/20 shadow-xl'
                          : 'bg-slate-50/70 border-slate-200/50 hover:bg-slate-50 hover:border-purple-500/30 shadow-xs'
                      }`}
                    >
                      <h3 className={`text-lg font-bold font-sans ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {edu.qualification}
                      </h3>
                      
                      <p className="text-purple-600 dark:text-purple-400 text-sm font-semibold mt-1">
                        {edu.institution}
                      </p>

                      <p className={`mt-3 text-xs font-sans leading-relaxed ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        {edu.description}
                      </p>

                      {/* Grades / GPA presentation */}
                      {edu.grade && (
                        <div className={`mt-4 inline-block px-3 py-1.5 rounded-lg text-xs font-bold font-mono ${
                          darkMode ? 'bg-slate-900 text-emerald-400' : 'bg-emerald-50 text-emerald-700'
                        }`}>
                          {edu.grade}
                        </div>
                      )}

                      {/* Achievements items */}
                      {edu.achievements && edu.achievements.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-800/10 dark:border-slate-800/30 text-left">
                          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">
                            Key Accomplishments:
                          </span>
                          <ul className="space-y-1.5">
                            {edu.achievements.map((ach, ai) => (
                              <li key={ai} className="flex items-start space-x-2 text-xs leading-relaxed">
                                <Star className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5 fill-amber-500" />
                                <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{ach}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column for centering (takes 45% of width) */}
                  <div className="hidden md:block w-[45%] md:order-2" />
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
