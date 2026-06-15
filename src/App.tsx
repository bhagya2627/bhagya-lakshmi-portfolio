import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { personalInfo } from './data';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showResume, setShowResume] = useState(false);
  const [profileImage, setProfileImage] = useState(personalInfo.profileImage);

  // Synchronize state preferences from and to localStorage
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem('theme_preference');
      if (storedTheme) {
        setDarkMode(storedTheme === 'dark');
      } else {
        // Default to dark mode for premium professional look
        setDarkMode(true);
      }

      const storedAvatar = localStorage.getItem('custom_profile_photo');
      if (storedAvatar) {
        setProfileImage(storedAvatar);
      }
    } catch (e) {
      console.warn('LocalStorage retrieval prevented by iframe parameters', e);
    }
  }, []);

  const handleToggleTheme = () => {
    const nextVal = !darkMode;
    setDarkMode(nextVal);
    try {
      localStorage.setItem('theme_preference', nextVal ? 'dark' : 'light');
    } catch (e) {
      console.warn('LocalStorage setting blocked by sandboxing', e);
    }
  };

  const handleImageChange = (newUrl: string) => {
    setProfileImage(newUrl);
    try {
      localStorage.setItem('custom_profile_photo', newUrl);
    } catch (e) {
      console.warn('LocalStorage avatar storage blocked by iframe', e);
    }
  };

  return (
    <div className={`min-h-screen font-sans antialiased overflow-x-hidden ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`} id="main-portfolio-root">
      
      {/* Universal Headings / Navbar */}
      <Header
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setShowResume(true)}
      />

      {/* Hero section */}
      <Hero
        darkMode={darkMode}
        onOpenResume={() => setShowResume(true)}
        onImageChange={handleImageChange}
        currentImage={profileImage}
      />

      {/* About Me Details */}
      <About darkMode={darkMode} />

      {/* Modular Skills Progress */}
      <Skills darkMode={darkMode} />

      {/* Chronological Education Timeline */}
      <Education darkMode={darkMode} />

      {/* Project Grid & Overlays */}
      <Projects darkMode={darkMode} />

      {/* Certifications Section */}
      <Certifications darkMode={darkMode} />

      {/* Interactive Recruiter Contact Form */}
      <Contact darkMode={darkMode} />

      {/* Universal Footer section */}
      <Footer darkMode={darkMode} />

      {/* Print-Ready Resume Popups */}
      <AnimatePresence>
        {showResume && (
          <ResumeModal onClose={() => setShowResume(false)} />
        )}
      </AnimatePresence>
      
    </div>
  );
}
