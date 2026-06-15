import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  Printer, 
  Phone, 
  Mail, 
  Award, 
  MapPin, 
  GraduationCap, 
  CodeXml, 
  Layers, 
  Star, 
  Briefcase, 
  Linkedin, 
  Github, 
  Eye, 
  Download 
} from 'lucide-react';
import { personalInfo, skillsData, educationTimeline, projectsData, internshipDetail, certificationsData } from '../data';

interface ResumeModalProps {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'standard' | 'ats-clean'>('standard');

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md no-print">
      {/* Background print custom style injector */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-cv-area, #printable-cv-area * {
            visibility: visible;
          }
          #printable-cv-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
            box-shadow: none;
            background: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <motion.div
        id="resume-modal-overlay"
        initial={{ opacity: 0, scale: 0.97, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 20 }}
        className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[92vh]"
      >
        {/* Modal Action Header Banner */}
        <div className="bg-slate-950 px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between shrink-0 gap-3 text-white border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-1 px-2.5 bg-purple-600/10 border border-purple-500/20 text-purple-400 font-bold rounded-lg text-xs tracking-wider">
              CV
            </div>
            <div>
              <h2 className="font-sans font-black text-sm uppercase tracking-wider text-slate-100 leading-none">
                {personalInfo.name}
              </h2>
              <span className="text-[10px] text-slate-400 font-medium">Professional Student Biography</span>
            </div>
          </div>

          {/* Toggle and Download Actions */}
          <div className="flex items-center flex-wrap justify-center gap-2.5">
            {/* View Mode Segment */}
            <div className="bg-slate-900 p-1 rounded-lg border border-slate-800 flex items-center mr-1">
              <button
                onClick={() => setViewMode('standard')}
                className={`px-3 py-1 text-[10px] font-extrabold uppercase rounded transition-all cursor-pointer ${
                  viewMode === 'standard' 
                    ? 'bg-purple-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Standard Mode
              </button>
              <button
                onClick={() => setViewMode('ats-clean')}
                className={`px-3 py-1 text-[10px] font-extrabold uppercase rounded transition-all cursor-pointer ${
                  viewMode === 'ats-clean' 
                    ? 'bg-purple-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ATS Minimal Mode
              </button>
            </div>

            <button
              id="view-full-resume-btn"
              onClick={triggerPrint}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-purple-500/30 bg-purple-600/10 text-purple-300 hover:text-white hover:bg-purple-600 text-xs font-bold uppercase transition-all duration-200 cursor-pointer"
              title="Open full interactive print options"
            >
              <Eye size={13} />
              <span className="hidden xs:inline">Preview PDF</span>
            </button>

            <button
              id="resume-download-pdf-btn"
              onClick={triggerPrint}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-purple-600 text-white hover:bg-purple-700 text-xs font-bold uppercase transition hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-purple-600/20"
              title="Save as system PDF template"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </button>

            <button
              id="resume-close-icon"
              onClick={onClose}
              className="p-1 px-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable Printable CV Layout */}
        <div className="grow overflow-y-auto p-4 sm:p-10 bg-slate-50 text-slate-900" id="printable-cv-area">
          <div className="max-w-4xl mx-auto bg-white p-6 sm:p-10 rounded-xl shadow-sm border border-slate-200/60 print:border-none print:shadow-none print:p-0">
            
            {/* CV HEADER - With avatar photo integration */}
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between pb-6 border-b-2 border-slate-100 gap-6">
              
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 md:gap-5">
                {/* Profile Avatar Frame */}
                {personalInfo.profileImage && (
                  <div className="shrink-0 relative">
                    <img
                      src={personalInfo.profileImage}
                      alt="Student Profile"
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border-2 border-slate-100 shadow-sm print:w-16 print:h-16"
                    />
                    <div className="absolute inset-0 rounded-xl ring-1 ring-black/5" />
                  </div>
                )}

                <div className="space-y-1">
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 font-sans uppercase">
                    {personalInfo.name}
                  </h1>
                  <p className="text-purple-600 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase">
                    {personalInfo.title} | {personalInfo.subtitles[0]}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-500 max-w-lg font-medium leading-relaxed">
                    Passionate student seeking software opportunities to contribute technical learning and build smart AI projects.
                  </p>
                </div>
              </div>

              {/* Contacts Block */}
              <div className="flex flex-col items-center md:items-end space-y-1.5 text-xs text-slate-600 font-mono font-semibold bg-slate-50 md:bg-transparent p-3 md:p-0 rounded-lg w-full md:w-auto">
                <div className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-purple-600" />
                  <a href={`mailto:${personalInfo.contact.email}`} className="hover:underline">{personalInfo.contact.email}</a>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{personalInfo.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-pink-600" />
                  <span>{personalInfo.contact.location}</span>
                </div>
                <div className="flex items-center space-x-3 pt-1 border-t border-slate-100 w-full justify-center md:justify-end md:w-auto no-print">
                  <a href={personalInfo.contact.linkedin} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-purple-600 transition-colors">
                    <Linkedin size={14} />
                  </a>
                  <a href={personalInfo.contact.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-purple-600 transition-colors">
                    <Github size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* BRIEF PROFESSIONAL SUMMARY SECTION */}
            <div className="mt-6 py-4.5 border-b border-slate-100">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 mb-2 flex items-center space-x-1.5">
                <span className="w-1.5 h-3.5 bg-purple-600 rounded-xs" />
                <span>Professional Summary</span>
              </h3>
              <p className="text-xs font-sans leading-relaxed text-slate-600 font-medium">
                Computer Science (AI) undergraduate with hands-on experience in AI-based projects and Python development. Strong foundation in problem-solving and Object-Oriented Programming concepts, with a keen interest in Artificial Intelligence and real-world application development. Eager to contribute technical skills in a growth-oriented organization.
              </p>
            </div>

            {/* CV BODY GRID */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mt-6">
              
              {/* PRIMARY COLUMN (Education, Experience, Projects) */}
              <div className="md:col-span-8 space-y-6">
                
                {/* INTERNSHIP DETAILS SECTION */}
                <div className="space-y-3.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 flex items-center space-x-2 pb-1.5 border-b border-indigo-100">
                    <Briefcase className="w-4 h-4 text-indigo-600" />
                    <span>Internship Experience</span>
                  </h3>

                  <div className="p-3.5 rounded-xl bg-indigo-50/40 border border-indigo-50/80 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 leading-tight">
                          {internshipDetail.role}
                        </h4>
                        <p className="text-[11px] font-bold text-indigo-600">
                          {internshipDetail.company} • {internshipDetail.location}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-500 leading-none shrink-0 italic">
                        {internshipDetail.duration}
                      </span>
                    </div>

                    <ul className="list-disc pl-4 space-y-1">
                      {internshipDetail.description.map((line, lidx) => (
                        <li key={lidx} className="text-xs text-slate-600 leading-relaxed font-semibold">
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* EDUCATION SECTION */}
                <div className="space-y-3.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 flex items-center space-x-2 pb-1.5 border-b border-purple-100">
                    <GraduationCap className="w-4 h-4 text-purple-600" />
                    <span>Education Chronology</span>
                  </h3>

                  <div className="space-y-3">
                    {educationTimeline.map((edu, itemIdx) => (
                      <div key={itemIdx} className="space-y-1 relative pl-3 border-l-2 border-slate-100 hover:border-purple-300 transition-colors">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="text-xs font-bold font-sans text-slate-800 leading-tight">
                            {edu.qualification}
                          </h4>
                          <span className="text-[10px] font-mono font-bold text-slate-500 leading-none shrink-0">
                            {edu.duration}
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-semibold text-purple-700">
                          <span>{edu.institution}</span>
                          {edu.grade && (
                            <span className="text-[10px] font-extrabold font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 inline-block self-start sm:self-auto mt-1 sm:mt-0">
                              {edu.grade}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PROJECTS SECTION - Renders all 6 projects cleanly */}
                <div className="space-y-3.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 flex items-center space-x-2 pb-1.5 border-b border-indigo-100">
                    <CodeXml className="w-4 h-4 text-indigo-600" />
                    <span>Technical Engineering Projects</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projectsData.map((project, itemIdx) => (
                      <div 
                        key={itemIdx} 
                        className={`p-3 rounded-xl border transition-all flex flex-col justify-between ${
                          itemIdx === 0 
                            ? 'bg-purple-50/40 border-purple-100 sm:col-span-2' 
                            : 'bg-slate-50/50 border-slate-150'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 leading-tight">
                              {project.title}
                            </h4>
                            <span className="text-[9px] font-mono font-bold bg-white text-slate-500 px-1.5 py-0.5 rounded border border-slate-100 max-w-full text-ellipsis overflow-hidden">
                              {project.tags.join(', ')}
                            </span>
                          </div>
                          <p className="text-[11px] leading-relaxed text-slate-600 font-semibold mb-2">
                            {project.description}
                          </p>
                        </div>

                        {project.features && itemIdx === 0 && (
                          <ul className="list-disc pl-4 space-y-0.5 mb-1 text-[10px] text-slate-500 font-semibold">
                            {project.features.map((feat, fidx) => (
                              <li key={fidx}>{feat}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* SIDEBAR COLUMN (Technical Skills, Certifications) */}
              <div className="md:col-span-4 space-y-6">
                
                {/* TECHNICAL SKILLS SECTION */}
                <div className="space-y-3.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 flex items-center space-x-2 pb-1.5 border-b border-indigo-100">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span>Technical Competencies</span>
                  </h3>

                  <div className="rounded-xl border border-slate-100 p-2.5 space-y-3.5 bg-slate-50/30">
                    {/* Programming Languages */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">Languages</span>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">Python</span>
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">Java</span>
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">C</span>
                      </div>
                    </div>

                    {/* Core Concepts */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">Core Concepts</span>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">Data Structures</span>
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">OOP (Object-Oriented)</span>
                      </div>
                    </div>

                    {/* Database */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">Database</span>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">SQL / MySQL (Basics)</span>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">Technologies</span>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">Machine Learning</span>
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">NLP (Natural Language)</span>
                      </div>
                    </div>

                    {/* Tools */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">Editor & Office Tools</span>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">VS Code</span>
                        <span className="text-[10px] font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">Microsoft Word</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CERTIFICATIONS LIST SECTION */}
                <div className="space-y-3.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 flex items-center space-x-2 pb-1.5 border-b border-purple-100">
                    <Award className="w-4 h-4 text-purple-600" />
                    <span>Industry Credentials</span>
                  </h3>

                  <div className="space-y-2">
                    {certificationsData.map((cert, certIdx) => (
                      <div key={certIdx} className="p-2 border border-slate-100 bg-white shadow-xs rounded-lg text-[11px] leading-tight flex items-start space-x-1.5">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-800">{cert.issuer}</strong>
                          <p className="text-slate-500 text-[10px]">{cert.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ACCREDITATIONS & ACHIEVEMENTS PANEL */}
                <div className="space-y-3.5 bg-indigo-50/10 border border-indigo-150 p-3 rounded-lg">
                  <h4 className="text-[11px] uppercase font-extrabold text-indigo-900 tracking-widest">Key Merits</h4>
                  <ul className="text-[10px] text-slate-500 leading-relaxed space-y-1">
                    <li>• Class academic topper with 99.6% score inside SSC Board exams.</li>
                    <li>• Developed a multilingual, translation-ready crop soil advisor web app.</li>
                    <li>• Explored deep transformer systems parsing student semantic essay lines.</li>
                  </ul>
                </div>

              </div>

            </div>

          </div>
        </div>
        
        {/* Footnote guidance */}
        <div className="p-3.5 px-6 bg-slate-950 border-t border-slate-800 text-center text-[10px] text-slate-400 leading-none shrink-0 no-print flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <span>Printed on premium Inter typography template. Optimized for human screening and corporate ATS filters.</span>
          <span className="font-mono text-purple-400 font-bold">TALADA_BHAGYA_LAKSHMI_CV.pdf</span>
        </div>
      </motion.div>
    </div>
  );
}
