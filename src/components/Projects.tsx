import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Sparkles, X, CodeXml, ArrowRight } from 'lucide-react';
import { projectsData } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  darkMode: boolean;
}

export default function Projects({ darkMode }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filterTag, setFilterTag] = useState<string>('All');

  // Extract all unique tags
  const allTags = ['All', ...Array.from(new Set(projectsData.flatMap((p) => p.tags)))];

  const filteredProjects = projectsData.filter((p) => {
    if (filterTag === 'All') return true;
    return p.tags.includes(filterTag);
  });

  return (
    <section
      id="projects"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background visual helpers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={`absolute bottom-[20%] left-[-10%] w-[45%] aspect-square rounded-full blur-[120px] opacity-20 transition-all ${
          darkMode ? 'bg-indigo-900' : 'bg-indigo-150'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            id="projects-heading"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight"
          >
            My Featured <span className="text-purple-600 dark:text-purple-400">Projects</span>
          </motion.h2>
          <div className="h-1 w-16 bg-purple-600 dark:bg-purple-400 mx-auto mt-4 rounded-full" />
          <p className={`mt-4 text-sm font-medium uppercase tracking-widest ${
            darkMode ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Engineering Solutions & Tech Demos
          </p>
        </div>

        {/* Filter categories tabs pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {allTags.map((tag) => (
            <button
              id={`project-filter-${tag.toLowerCase()}`}
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filterTag === tag
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-900/10'
                  : darkMode
                    ? 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    : 'bg-white text-slate-600 hover:text-purple-700 border border-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Responsive Desktop & Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                id={`project-card-${index}`}
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className={`flex flex-col h-full rounded-2xl overflow-hidden border transition-all ${
                  darkMode
                    ? 'bg-slate-900/40 border-slate-800/80 hover:border-purple-500/20 shadow-xl'
                    : 'bg-white border-slate-200/50 hover:border-purple-500/30 shadow-xs hover:shadow-lg'
                }`}
              >
                {/* Visual Image / Placeholder */}
                <div className="relative group/img h-48 overflow-hidden bg-slate-900">
                  <img
                    id={`project-img-${index}`}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition duration-500 group-hover/img:scale-105"
                  />
                  
                  {/* Absolute visual overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  
                  {/* Category Pill Tag Overlay */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-purple-600 text-white leading-none shadow-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 flex flex-col grow justify-between">
                  <div className="space-y-3">
                    <h3 className="font-sans font-extrabold text-lg leading-tight uppercase tracking-tight">
                      {project.title}
                    </h3>
                    <p className={`text-xs font-sans leading-relaxed line-clamp-3 ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800/10 dark:border-slate-800/40 flex flex-col space-y-4">
                    {/* Action Triggers */}
                    <div className="flex items-center justify-between">
                      <button
                        id={`project-detail-trigger-${index}`}
                        onClick={() => setSelectedProject(project)}
                        className={`text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer ${
                          darkMode ? 'text-purple-400 hover:text-purple-300' : 'text-purple-700 hover:text-purple-700'
                        }`}
                      >
                        <span>View Details</span>
                        <ArrowRight size={14} className="animate-pulse" />
                      </button>

                      {/* Code Access Links */}
                      <div className="flex items-center space-x-2">
                        {project.links.github && (
                          <a
                            id={`project-gh-${index}`}
                            href={project.links.github}
                            target="_blank"
                            rel="noreferrer"
                            className={`p-1.5 rounded-lg border transition-all ${
                              darkMode
                                ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-purple-700'
                            }`}
                            title="GitHub Repository"
                          >
                            <Github size={15} />
                          </a>
                        )}
                        {project.links.demo && project.links.demo !== '#' && (
                          <a
                            id={`project-demo-${index}`}
                            href={project.links.demo}
                            target="_blank"
                            rel="noreferrer"
                            className={`p-1.5 rounded-lg border transition-all ${
                              darkMode
                                ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-purple-700'
                            }`}
                            title="Preview Demo"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Interactive slide-out or overlay Detail Modal popup */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs no-print">
              <motion.div
                id="project-detail-modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className={`relative w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                {/* Header Image on Modal */}
                <div className="relative h-56 bg-slate-950">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  
                  {/* Close trigger */}
                  <button
                    id="modal-close-btn"
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white border border-white/10 transition-all"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1 text-purple-500">
                      <Sparkles className="w-4.5 h-4.5" />
                      <span className="text-[10px] uppercase font-bold tracking-widest">Selected Academic Project</span>
                    </div>
                    <h2 className="text-2xl font-sans font-extrabold uppercase tracking-tight">
                      {selectedProject.title}
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-400">
                      About the Project
                    </h4>
                    <p className={`text-sm leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Features List */}
                  {selectedProject.features && selectedProject.features.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 flex items-center space-x-1.5">
                        <CodeXml className="w-4 h-4 text-purple-400" />
                        <span>Core Features & Implementation</span>
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {selectedProject.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className={`p-2.5 rounded-xl border leading-relaxed ${
                              darkMode ? 'bg-slate-950/55 border-slate-800' : 'bg-slate-55 border-slate-205'
                            }`}
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* System Tag Checklist */}
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className={`p-4 px-6 border-t flex items-center justify-end space-x-3 ${
                  darkMode ? 'bg-slate-950 border-slate-800/80' : 'bg-slate-50 border-slate-100'
                }`}>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl ${
                      darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Close
                  </button>
                  {selectedProject.links.github && (
                    <a
                      href={selectedProject.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 bg-slate-905 border border-slate-250 dark:bg-slate-800 dark:border-slate-700 hover:opacity-90 text-slate-700 dark:text-slate-100 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs"
                    >
                      <Github size={14} />
                      <span>Repository</span>
                    </a>
                  )}
                  {selectedProject.links.demo && selectedProject.links.demo !== '#' && (
                    <a
                      href={selectedProject.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-xs"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
