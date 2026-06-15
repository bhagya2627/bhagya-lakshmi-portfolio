import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronRight, Linkedin, Github } from 'lucide-react';
import { personalInfo } from '../data';

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate secure network proxy
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Store local inquiries in localStorage for diagnostic/portfolio demo
      try {
        const existing = JSON.parse(localStorage.getItem('messages_log') || '[]');
        existing.push({ ...formData, date: new Date().toISOString() });
        localStorage.setItem('messages_log', JSON.stringify(existing));
      } catch (err) {
        console.error('Storage failed', err);
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 4500);
    }, 1500);
  };

  const contactOptions = [
    {
      icon: <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      label: 'Email Address',
      value: personalInfo.contact.email,
      href: `mailto:${personalInfo.contact.email}`,
    },
    {
      icon: <Phone className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      label: 'Phone Contact',
      value: personalInfo.contact.phone,
      href: `tel:${personalInfo.contact.phone}`,
    },
    {
      icon: <MapPin className="w-5 h-5 text-teal-500 dark:text-teal-400" />,
      label: 'Primary Location',
      value: personalInfo.contact.location,
      href: '#',
    },
  ];

  return (
    <section
      id="contact"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-slate-900/40 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={`absolute bottom-[-10%] right-[-15%] w-[45%] aspect-square rounded-full blur-[120px] opacity-25 transition-all ${
          darkMode ? 'bg-purple-900/20' : 'bg-purple-100/50'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight"
          >
            Get In <span className="text-purple-600 dark:text-purple-400">Touch</span>
          </motion.h2>
          <div className="h-1 w-16 bg-purple-600 dark:bg-purple-400 mx-auto mt-4 rounded-full" />
          <p className={`mt-4 text-sm font-medium uppercase tracking-widest ${
            darkMode ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Let's build intelligent ideas together
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* LEFT: Quick Reach information stats */}
          <div className="col-span-1 lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-sans font-extrabold uppercase tracking-tight">
                Collaborative Opportunities Welcome
              </h3>
              <p className={`text-sm leading-relaxed ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Please feel free to connect if you have academic initiatives, internships, web software requirements, or simply wish to brainstorm interesting Python algorithms.
              </p>
            </div>

            {/* Quick option boxes */}
            <div className="space-y-4">
              {contactOptions.map((opt, oi) => (
                <a
                  id={`contact-opt-${oi}`}
                  key={oi}
                  href={opt.href}
                  className={`flex items-center space-x-4 p-4 rounded-xl border transition-all ${
                    darkMode
                      ? 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-950 hover:border-purple-500/20'
                      : 'bg-slate-50/80 border-slate-200/50 hover:bg-slate-50 hover:border-purple-500/35 shadow-xs'
                  }`}
                >
                  <div className={`p-3 rounded-xl ${
                    darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-100 shadow-xs'
                  }`}>
                    {opt.icon}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest block text-slate-400">
                      {opt.label}
                    </span>
                    <span className={`text-xs sm:text-sm font-semibold truncate ${
                      darkMode ? 'text-slate-200 hover:text-white' : 'text-slate-900 hover:text-purple-600'
                    }`}>
                      {opt.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Social media connections */}
            <div className="space-y-3 pt-4 border-t border-slate-800/10 dark:border-slate-800/30">
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 block">
                Connect and Follow Codebases
              </span>
              <div className="flex items-center space-x-4">
                <a
                  id="contact-linkedin"
                  href={personalInfo.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold font-sans tracking-wide bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/20 hover:bg-[#0077b5] hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  id="contact-github"
                  href={personalInfo.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold font-sans tracking-wide transition-all ${
                    darkMode
                      ? 'bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-300 hover:text-white'
                      : 'bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Professional interactive Mock Form */}
          <div className="col-span-1 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              className={`p-6 sm:p-8 rounded-2xl border ${
                darkMode
                  ? 'bg-slate-950/40 border-slate-800/80 shadow-2xl'
                  : 'bg-slate-50/70 border-slate-200/50 shadow-xs'
              }`}
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className={`text-[10px] uppercase font-bold tracking-widest ${
                      darkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Recruiter Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sandra Bullock"
                      className={`w-full text-xs font-sans px-4 py-3 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-purple-500 transition-colors ${
                        darkMode
                          ? 'bg-slate-950 border border-slate-900 text-slate-100'
                          : 'bg-white border border-slate-200 text-slate-900 shadow-xs'
                      }`}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className={`text-[10px] uppercase font-bold tracking-widest ${
                      darkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sandra@techcorp.com"
                      className={`w-full text-xs font-sans px-4 py-3 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-purple-500 transition-colors ${
                        darkMode
                          ? 'bg-slate-950 border border-slate-900 text-slate-100'
                          : 'bg-white border border-slate-200 text-slate-900 shadow-xs'
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={`text-[10px] uppercase font-bold tracking-widest ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    Subject Matter
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Intern opportunities in Visakhapatnam..."
                    className={`w-full text-xs font-sans px-4 py-3 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-purple-500 transition-colors ${
                      darkMode
                        ? 'bg-slate-950 border border-slate-900 text-slate-100'
                        : 'bg-white border border-slate-200 text-slate-900 shadow-xs'
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <label className={`text-[10px] uppercase font-bold tracking-widest ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    Message Body
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Bhagya, we've reviewed your B.Tech CSE-AI profile..."
                    className={`w-full text-xs font-sans px-4 py-3 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-purple-500 transition-colors resize-none ${
                      darkMode
                        ? 'bg-slate-950 border border-slate-900 text-slate-100'
                        : 'bg-white border border-slate-200 text-slate-900 shadow-xs'
                    }`}
                  />
                </div>

                {/* Submitting Status Toggles */}
                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
                    <span className="text-[10px] font-medium text-slate-400">Mock Network Proxy Active</span>
                  </div>

                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-wider transition-all cursor-pointer shadow-lg active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin text-white">●</span>
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Broadcast Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {/* Secure submission local alert notification feedback */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl flex items-start space-x-3 text-xs leading-relaxed"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500 mt-0.5" />
                      <div>
                        <span className="font-bold block">Transmission Success!</span>
                        <p className="text-[11px] text-slate-400/90 mt-0.5">
                          Recruiter invitation saved securely to your browser's Local Storage ledger. You can inspect your browser console or reload to track details!
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
