import { useState, useRef, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CodeXml, Github, Linkedin, Mail, Upload, Link, Check, RefreshCw, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';

interface HeroProps {
  darkMode: boolean;
  onOpenResume: () => void;
  onImageChange: (newUrl: string) => void;
  currentImage: string;
}

export default function Hero({ darkMode, onOpenResume, onImageChange, currentImage }: HeroProps) {
  const [showPhotoPopup, setShowPhotoPopup] = useState(false);
  const [pastedUrl, setPastedUrl] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File Upload Handler
  const handleLocalImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageChange(event.target.result as string);
          setUploadSuccess(true);
          setTimeout(() => {
            setUploadSuccess(false);
            setShowPhotoPopup(false);
          }, 1500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pastedUrl.trim()) {
      onImageChange(pastedUrl.trim());
      setUploadSuccess(true);
      setPastedUrl('');
      setTimeout(() => {
        setUploadSuccess(false);
        setShowPhotoPopup(false);
      }, 1500);
    }
  };

  const resetToDefault = () => {
    onImageChange(personalInfo.profileImage);
    setShowPhotoPopup(false);
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden transition-colors duration-300 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full blur-[120px] opacity-40 transition-colors duration-550 ${
          darkMode ? 'bg-purple-900/40' : 'bg-purple-200/50'
        }`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full blur-[120px] opacity-40 transition-colors duration-550 ${
          darkMode ? 'bg-indigo-900/40' : 'bg-indigo-200/50'
        }`} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        {/* Main responsive grid: Image Left, Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Profle Image Section */}
          <div className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              id="hero-profile-container"
              className="relative group cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: 'spring' }}
            >
              {/* Outer Decorative Rings */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-400 opacity-75 blur-md group-hover:scale-102 transition duration-500 animate-spin-slow" />
              
              <div className={`relative p-2 rounded-full ${
                darkMode ? 'bg-slate-950' : 'bg-white'
              }`}>
                {/* Circular Profile Frame */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-transparent bg-slate-900">
                  <img
                    id="profile-img"
                    src={currentImage}
                    alt={personalInfo.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  
                  {/* Photo Replacement Overlay */}
                  <div
                    id="photo-replace-overlay"
                    onClick={() => setShowPhotoPopup(true)}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300"
                  >
                    <Upload className="w-8 h-8 text-white mb-2 animate-bounce" />
                    <span className="text-white text-xs font-bold uppercase tracking-wider">Change Photo</span>
                    <span className="text-gray-300 text-[10px] mt-1">(Replaceable Mockup)</span>
                  </div>
                </div>
              </div>

              {/* Tag overlay for guidance */}
              <motion.div
                id="photo-tag-overlay"
                onClick={() => setShowPhotoPopup(true)}
                className="absolute -bottom-2 right-4 bg-slate-900 border border-purple-500/30 text-white px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center space-x-1 shadow-md hover:bg-slate-800"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                <span>Replace Photo</span>
              </motion.div>
            </motion.div>

            {/* Quick interactive uploader card popup */}
            <AnimatePresence>
              {showPhotoPopup && (
                <motion.div
                  id="uploader-popup"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className={`mt-6 p-5 w-full max-w-sm rounded-2xl shadow-xl border ${
                    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                      Upload Your Photo Here
                    </h4>
                    <button
                      onClick={() => setShowPhotoPopup(false)}
                      className="text-xs text-slate-500 hover:text-slate-400"
                    >
                      Close
                    </button>
                  </div>

                  <div className="space-y-4">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 border border-dashed transition-all cursor-pointer ${
                        darkMode
                          ? 'border-slate-700 bg-slate-950/50 hover:bg-slate-950 text-slate-300 hover:text-white'
                          : 'border-slate-300 bg-slate-50 hover:bg-indigo-50/50 text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      <Upload className="w-4 h-4 text-purple-500" />
                      <span>Choose local image file</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleLocalImageUpload}
                      className="hidden"
                    />

                    <div className="flex items-center space-x-2 text-slate-500">
                      <div className="h-[1px] bg-slate-800/10 dark:bg-slate-800 w-full" />
                      <span className="text-[10px] uppercase font-bold shrink-0 tracking-wider">or paste link</span>
                      <div className="h-[1px] bg-slate-800/10 dark:bg-slate-800 w-full" />
                    </div>

                    <form onSubmit={handleUrlSubmit} className="flex space-x-2">
                      <input
                        type="url"
                        placeholder="https://example.com/avatar.jpg"
                        value={pastedUrl}
                        onChange={(e) => setPastedUrl(e.target.value)}
                        className={`grow text-xs px-3 py-2 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-purple-500 ${
                          darkMode ? 'bg-slate-950 border border-slate-800 text-slate-200' : 'bg-slate-50 border border-slate-200 text-slate-900'
                        }`}
                      />
                      <button
                        type="submit"
                        className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white"
                      >
                        <Link className="w-3.5 h-3.5" />
                      </button>
                    </form>

                    {currentImage !== personalInfo.profileImage && (
                      <button
                        onClick={resetToDefault}
                        className="w-full flex items-center justify-center space-x-1.5 text-[11px] font-medium text-slate-500 hover:text-purple-500 transition-colors py-1 cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Reset to default illustration</span>
                      </button>
                    )}

                    {uploadSuccess && (
                      <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 py-1.5 rounded-xl text-center text-xs flex items-center justify-center space-x-1.5"
                      >
                        <Check className="w-4 h-4" />
                        <span>Image applied successfully!</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: Name and Introduction */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-indigo-500 to-indigo-600 dark:from-purple-400 dark:via-indigo-400 dark:to-purple-300">
                  {personalInfo.name}
                </span>
              </h1>

              {/* Decorative pill */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border bg-purple-500/10 text-purple-500 border-purple-500/20 text-xs font-semibold mx-auto lg:mx-0">
                <CodeXml className="w-4 h-4 animate-pulse" />
                <span className="tracking-wide">AI Research & Engineering</span>
              </div>

              {/* Roles Typewriter-like Presentation */}
              <div className={`text-lg sm:text-xl md:text-2xl font-mono font-medium flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                <span>{personalInfo.title}</span>
                <span className="hidden sm:inline text-purple-500">•</span>
                <span className="text-purple-600 dark:text-purple-400">{personalInfo.subtitles[0]}</span>
                <span className="hidden sm:inline text-purple-500">•</span>
                <span className="text-indigo-600 dark:text-indigo-400">{personalInfo.subtitles[1]}</span>
              </div>

              {/* Tagline */}
              <p id="hero-tagline" className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                {personalInfo.tagline}
              </p>
            </motion.div>

            {/* Quick CTAs */}
            <motion.div
              id="hero-ctas"
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <a
                id="hero-go-projects"
                href="#projects"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-7 py-3.5 rounded-xl font-bold uppercase text-xs tracking-wider shadow-lg hover:shadow-purple-500/20 active:translate-y-0.5 transform -translate-y-0.5 transition"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-go-contact"
                href="#contact"
                className={`inline-flex items-center space-x-2 px-7 py-3.5 rounded-xl font-bold uppercase text-xs tracking-wider border transition ${
                  darkMode
                    ? 'border-slate-800 bg-slate-900/40 text-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-700'
                    : 'border-slate-300 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <span>Contact Me</span>
              </a>

              <button
                id="hero-open-resume"
                onClick={onOpenResume}
                className={`inline-flex items-center space-x-2 px-7 py-3.5 rounded-xl font-bold uppercase text-xs tracking-wider border cursor-pointer border-transparent transition ${
                  darkMode
                    ? 'bg-slate-800/80 text-purple-400 hover:bg-slate-800'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                <span>Download Resume</span>
              </button>
            </motion.div>

            {/* Micro Social Bar */}
            <motion.div
              id="hero-socials"
              className="flex items-center justify-center lg:justify-start space-x-5 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className={`text-xs uppercase font-bold tracking-wider ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>Follow:</span>
              <a
                id="hero-linkedin-link"
                href={personalInfo.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`transition-colors p-1.5 rounded-lg ${
                  darkMode ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-900/60' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-205/60'
                }`}
              >
                <Linkedin size={20} />
              </a>
              <a
                id="hero-github-link"
                href={personalInfo.contact.github}
                target="_blank"
                rel="noreferrer"
                className={`transition-colors p-1.5 rounded-lg ${
                  darkMode ? 'text-slate-400 hover:text-purple-400 hover:bg-slate-900/60' : 'text-slate-600 hover:text-purple-600 hover:bg-slate-205/60'
                }`}
              >
                <Github size={20} />
              </a>
              <a
                id="hero-email-link"
                href={`mailto:${personalInfo.contact.email}`}
                className={`transition-colors p-1.5 rounded-lg ${
                  darkMode ? 'text-slate-400 hover:text-indigo-400 hover:bg-slate-900/60' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-205/60'
                }`}
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
