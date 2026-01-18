'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, MapPin, Linkedin, Briefcase, GraduationCap,
  Code, User, ExternalLink, ChevronRight, Download, Menu, X,
  Compass, HardHat, Ruler, Layers, Move, Square, Activity
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function HomePage() {
  const [data, setData] = useState<any>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/portfolio');
      const d = await res.json();
      setData(d);
    };
    fetchData();

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  if (!data) return (
    <div className="min-h-screen bg-engineering-950 flex items-center justify-center font-mono overflow-hidden relative">
      <div className="absolute inset-0 grid-drafting opacity-10" />
      <div className="flex flex-col items-center gap-6 relative z-10">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-2 border-blueprint-500/20 rounded-full" />
          <div className="absolute inset-0 border-t-2 border-blueprint-500 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-blueprint-500 animate-pulse" />
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.4em] text-blueprint-500 uppercase">SYS_INITIALIZE</span>
          <div className="w-40 h-[1px] bg-engineering-800 relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute top-0 left-0 h-full bg-blueprint-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const sections = [
    { id: 'about', label: 'Analysis' },
    { id: 'skills', label: 'Arsenal' },
    { id: 'experience', label: 'Timeline' },
    { id: 'projects', label: 'Blueprint' },
    { id: 'education', label: 'Credentials' },
    { id: 'contact', label: 'Node' },
  ];

  return (
    <div className="min-h-screen bg-engineering-50 font-sans selection:bg-blueprint-100 selection:text-blueprint-900 leading-normal">
      {/* Structural Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 grid-drafting opacity-40" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blueprint-500/5 blur-[120px] rounded-full -mr-96 -mt-96" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-engineering-600/5 blur-[100px] rounded-full -ml-48 -mb-48" />

        {/* Coordination Lines */}
        <div className="absolute top-0 left-1/4 h-full w-[1px] bg-engineering-200/50 dashed" />
        <div className="absolute top-0 left-3/4 h-full w-[1px] bg-engineering-200/50 dashed" />
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-engineering-200/50 dashed" />
      </div>

      {/* Navigation - Structural Header */}
      <nav className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-engineering-200" : "bg-transparent border-transparent"
      )}>
        <div className="max-w-[1440px] mx-auto flex justify-between items-center h-20 px-6 sm:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-4 py-2 border-l-2 border-engineering-900 pl-4"
          >
            <div>
              <h1 className="text-base sm:text-lg font-display font-bold uppercase tracking-tight text-engineering-900 leading-none">
                {data.profile.name}
              </h1>
              <p className="text-[9px] sm:text-[10px] font-mono font-bold text-blueprint-600 uppercase tracking-widest mt-1 whitespace-nowrap">
                CIV-ENG // {data.profile.title}
              </p>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center gap-10">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="group relative text-[11px] font-bold text-engineering-500 hover:text-engineering-900 transition-colors uppercase tracking-[0.2em] font-mono"
              >
                {s.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blueprint-500 transition-all group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2.5 bg-engineering-900 text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-blueprint-600"
            >
              Initialize Node
            </a>
          </div>

          <button
            className="lg:hidden text-engineering-900 p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Engineering Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[60] bg-engineering-900 p-8 flex flex-col items-center justify-center text-white"
          >
            <button
              className="absolute top-8 right-8 text-white p-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8">
              <div className="w-px h-16 bg-blueprint-500 mb-4" />
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold uppercase tracking-widest hover:text-blueprint-400 transition-colors"
                >
                  {s.label}
                </a>
              ))}
              <div className="w-px h-16 bg-blueprint-500 mt-4" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - The Blueprint Stage */}
      <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 px-6 sm:px-12 lg:px-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-[1.2fr,1fr] gap-12 lg:gap-20 items-center">
            {/* Image Section - First on Mobile, Right on Desktop */}
            <motion.div
              className="relative order-first lg:order-last"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              {/* Mobile Portrait Mode: Premium Circular Design */}
              <div className="lg:hidden flex flex-col items-center mb-8">
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 group">
                  <div className="absolute -inset-2 border-2 border-blueprint-500/20 rounded-full animate-[spin_10s_linear_infinite]" />
                  <div className="absolute -inset-4 border border-engineering-200 border-dashed rounded-full" />
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-technical z-10">
                    {data.profile.profilePicture ? (
                      <img
                        src={data.profile.profilePicture}
                        alt={data.profile.name}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-engineering-100 flex items-center justify-center text-engineering-300">
                        <HardHat className="w-16 h-16" />
                      </div>
                    )}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-engineering-900 rounded-full border-2 border-white flex items-center justify-center z-20 shadow-lg">
                    <div className="w-2 h-2 rounded-full bg-blueprint-400 animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Desktop Blueprint Mode: Large Technical Frame */}
              <div className="hidden lg:block relative aspect-[4/5] max-w-[500px] ml-auto w-full group">
                <div className="absolute -inset-3 sm:-inset-4 border border-engineering-200 border-dashed pointer-events-none" />
                <div className="corner-accent corner-tl" />
                <div className="corner-accent corner-tr" />
                <div className="corner-accent corner-bl" />
                <div className="corner-accent corner-br" />

                <div className="absolute top-1/2 -left-12 -translate-y-1/2 font-mono text-[8px] sm:text-[9px] vertical-text text-engineering-300 tracking-[1em] uppercase hidden xl:block">
                  PROFILE.SYSTEMSET.V2
                </div>

                <div className="relative w-full h-full bg-white p-1.5 sm:p-2 border border-engineering-200">
                  <div className="absolute inset-0 bg-blueprint-500 opacity-0 group-hover:opacity-5 transition-opacity" />
                  {data.profile.profilePicture ? (
                    <img
                      src={data.profile.profilePicture}
                      alt={data.profile.name}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover transition-all duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-engineering-100 flex items-center justify-center text-engineering-300">
                      <HardHat className="w-20 md:w-32 h-20 md:h-32" />
                    </div>
                  )}

                  <div className="absolute top-4 left-4 sm:top-8 sm:left-8 p-2 sm:p-3 bg-engineering-900/10 backdrop-blur-md border border-white/20 scale-90 sm:scale-100 origin-top-left">
                    <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-mono text-white">
                      <div className="w-1.5 h-1.5 rounded-full bg-blueprint-400 animate-pulse" />
                      STATUS: ACTIVE_SYNC
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Information Section */}
            <div className="relative z-10 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-center lg:justify-start gap-3 mb-6 md:mb-8"
              >
                <div className="w-8 md:w-12 h-[1px] bg-blueprint-500" />
                <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-blueprint-600">
                  Sector: Structural Analysis
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-6xl md:text-8xl lg:text-[100px] font-display font-bold text-engineering-950 leading-[0.9] tracking-tight mb-8 md:mb-10"
              >
                DIMENSIONING <br />
                <span className="text-engineering-400 font-normal italic">THE FUTURE.</span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col md:flex-row gap-6 md:gap-8 items-center lg:items-start mb-10 md:mb-16"
              >
                <p className="text-base md:text-lg text-engineering-600 max-w-xl leading-relaxed border-l-0 md:border-l-2 border-engineering-200 md:pl-6 text-center lg:text-left">
                  Systematic approach to <span className="font-bold text-engineering-900 uppercase tracking-wider">{data.profile.title}</span>.
                  Integrating structural integrity with high-fidelity modeling for intelligent infrastructure.
                </p>
                <div className="hidden lg:block w-px h-20 bg-engineering-200" />
                <div className="font-mono text-[9px] md:text-[10px] space-y-2 uppercase tracking-widest text-engineering-400 flex flex-row lg:flex-col gap-4 lg:gap-2">
                  <div className="flex items-center gap-2 lg:mt-0"><div className="w-1.5 h-1.5 bg-blueprint-500" /> Lat: 30.7333° N</div>
                  <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent-orange" /> Lon: 76.7794° E</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6"
              >
                <a href="#projects" className="btn-blueprint group px-6 py-3 text-[10px]">
                  EXPLORE BLUEPRINTS <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href={data.profile.resumeUrl || "/Lubna-dxb.pdf"} target="_blank" rel="noopener noreferrer" className="btn-eng px-6 py-3 text-[10px] flex items-center">
                  DOWNLOAD RESUME <Download className="w-4 h-4 ml-2" />
                </a>
                <a href="#contact" className="btn-eng px-6 py-3 text-[10px]">
                  START ENQUIRY
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Analysis Component */}
      <section id="about" className="py-20 md:py-32 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-12 lg:px-20">
          <div className="grid lg:grid-cols-[1fr,2fr] gap-12 lg:gap-20">
            <div>
              <div className="inline-block px-3 py-1 border border-engineering-900 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                CORE PHILOSOPHY
              </div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-engineering-900 tracking-tight leading-none mb-8 md:mb-10">
                CORE <br className="hidden md:block" /> PHILOSOPY.
              </h3>
              <div className="space-y-4">
                <div className="dim-line" />
                <div className="flex justify-between font-mono text-[10px] text-engineering-400">
                  <span>SPEC_0.0</span>
                  <span>SPEC_1.0</span>
                </div>
              </div>
            </div>
            <div className="relative pt-6 md:pt-10">
              <span className="absolute top-0 left-0 text-[60px] sm:text-[100px] md:text-[120px] font-display font-black text-engineering-50 opacity-[0.03] select-none -translate-y-1/2 overflow-hidden whitespace-nowrap">
                ANALYSIS
              </span>
              <p className="text-xl sm:text-2xl md:text-3xl text-engineering-800 font-display font-medium leading-[1.4] mb-8 md:mb-12">
                "{data.profile.bio}"
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 font-mono text-[10px] md:text-xs uppercase tracking-widest text-engineering-500 font-bold border-t border-engineering-100 pt-8">
                <div className="flex items-center gap-3">
                  <Ruler className="w-4 h-4 md:w-5 md:h-5 text-blueprint-500" />
                  PRECISE COORDINATION
                </div>
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4 md:w-5 md:h-5 text-blueprint-500" />
                  INTEGRATED MODELLING
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Systematic Arsenal */}
      <section id="skills" className="py-20 md:py-32 bg-engineering-50 border-y border-engineering-200">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-start mb-16 md:mb-20 gap-8 border-l-4 border-engineering-900 pl-6 md:pl-8">
            <div className="max-w-xl">
              <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-blueprint-600 block mb-4">
                Capability Matrix
              </span>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-engineering-950">Technical Arsenal.</h3>
            </div>
            <p className="text-engineering-500 font-mono text-[9px] md:text-[11px] uppercase tracking-widest bg-white p-4 border border-engineering-200 shadow-sm max-w-sm">
              Standardized stack for industrial grade structural engineering and project management.
            </p>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[2px] bg-engineering-200 border border-engineering-200">
            {data.skills.map((skill: string, i: number) => (
              <motion.div
                key={i}
                whileHover={{ backgroundColor: '#fff' }}
                className="p-6 md:p-8 bg-engineering-50/50 flex flex-col justify-between group h-40 md:h-48 transition-all"
              >
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[9px] md:text-[10px] font-bold text-engineering-300 group-hover:text-blueprint-400">#{String(i + 1).padStart(2, '0')}</span>
                  <Square className="w-2.5 h-2.5 md:w-3 md:h-3 text-engineering-200 group-hover:text-blueprint-500 rotate-45" />
                </div>
                <div>
                  <div className="w-6 md:w-8 h-[1px] bg-engineering-200 mb-4 group-hover:w-full group-hover:bg-blueprint-200 transition-all duration-500" />
                  <h4 className="font-display font-bold text-engineering-800 text-base md:text-lg uppercase tracking-tight group-hover:text-engineering-950 leading-tight">{skill}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section - Vertical Timeline */}
      <section id="experience" className="py-20 md:py-32 px-6 sm:px-12 lg:px-20 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-10 md:p-20 opacity-[0.02] pointer-events-none select-none">
          <Compass className="w-[300px] md:w-[600px] h-[300px] md:h-[600px]" />
        </div>

        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-16 md:mb-24">
            <h3 className="text-4xl md:text-5xl font-display font-bold text-engineering-950 whitespace-nowrap">Career Timeline_</h3>
            <div className="dim-line flex-1 hidden sm:flex" />
            <span className="font-mono text-[10px] md:text-[11px] font-bold text-engineering-400">PROJECT DATA</span>
          </div>

          <div className="space-y-px bg-engineering-100 border border-engineering-100">
            {data.experience.map((exp: any, i: number) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="group grid lg:grid-cols-[250px,1fr] bg-white p-8 md:p-12 hover:bg-engineering-50/50 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-blueprint-500 transition-all" />
                <div className="mb-6 lg:mb-0">
                  <div className="font-mono text-[11px] md:text-[13px] font-bold bg-engineering-900 text-white inline-block px-3 py-1 mb-4 md:mb-6">
                    {exp.startDate} — {exp.endDate}
                  </div>
                  <h4 className="text-2xl md:text-3xl font-display font-bold text-engineering-900 leading-tight mb-2 pr-4">{exp.role}</h4>
                  <div className="flex items-center gap-2 text-blueprint-600 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">
                    <div className="w-2 h-[2px] bg-blueprint-400" /> {exp.company}
                  </div>
                </div>
                <div className="lg:border-l lg:border-engineering-100 lg:pl-12 xl:pl-16 flex flex-col justify-center">
                  <p className="text-engineering-600 text-base md:text-lg leading-relaxed max-w-2xl font-display italic">
                    {exp.description}
                  </p>
                  <div className="mt-6 md:mt-8 flex gap-4">
                    <div className="w-8 h-8 rounded-sm bg-engineering-50 border border-engineering-200 flex items-center justify-center">
                      <Move className="w-4 h-4 text-engineering-300" />
                    </div>
                    <div className="w-8 h-8 rounded-sm bg-engineering-50 border border-engineering-200 flex items-center justify-center">
                      <Activity className="w-4 h-4 text-engineering-300" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - The Catalog */}
      <section id="projects" className="py-20 md:py-32 bg-engineering-950 text-white relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8 md:gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 border border-blueprint-500 rounded-sm flex items-center justify-center">
                  <Layers className="w-4 h-4 md:w-5 md:h-5 text-blueprint-400" />
                </div>
                <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-blueprint-500">Master Catalog</span>
              </div>
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight">Project Blueprints_</h3>
            </div>
            <p className="text-engineering-400 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] max-w-md border-l border-engineering-700 pl-6 md:pl-8 pb-2">
              Documentation of structural fidelity, multi-level coordination, and high-fidelity building systems across international sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px] bg-engineering-800 border border-engineering-800">
            {data.projects.map((project: any) => (
              <motion.div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                whileHover={{ backgroundColor: '#141c24' }}
                className="bg-engineering-900 group p-6 sm:p-8 md:p-10 transition-all duration-700 border border-transparent hover:border-blueprint-500/30 cursor-pointer overflow-hidden"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-6 md:mb-10">
                      <div className="font-mono text-[9px] md:text-[10px] font-bold bg-blueprint-600 text-white px-3 py-1.5 uppercase tracking-widest shadow-technical">
                        PROJECT LOG
                      </div>
                    </div>

                    <h4 className="text-2xl md:text-3xl font-display font-bold mb-4 tracking-tight leading-tight group-hover:text-blueprint-400 transition-colors">
                      {project.name}
                    </h4>
                    <div className="font-mono text-[10px] md:text-[12px] font-bold text-accent-cyan uppercase tracking-widest mb-6 pb-4 border-b border-engineering-800 group-hover:border-blueprint-500 transition-all">
                      CORE ROLE: {project.role}
                    </div>

                    <p className="text-engineering-400 leading-relaxed text-sm md:text-base mb-6 font-display font-medium line-clamp-3">
                      {project.description}
                    </p>

                    <div className="mt-auto flex justify-between items-center">
                      <div className="flex gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-engineering-700 group-hover:bg-blueprint-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-engineering-700 group-hover:bg-blueprint-500 delay-75" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-engineering-700 group-hover:text-blueprint-400 group-hover:translate-x-2 transition-all" />
                    </div>
                  </div>

                  {project.image_url && (
                    <div className="w-full md:w-48 lg:w-56 xl:w-64 aspect-video md:aspect-square bg-engineering-950 border border-engineering-800 flex-shrink-0 relative overflow-hidden group-hover:border-blueprint-500 transition-all shadow-technical">
                      <div className="absolute inset-0 bg-blueprint-500/5 mix-blend-overlay z-10" />
                      <img
                        src={project.image_url}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                        alt={project.name}
                      />
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-blueprint-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education - Academic Specs */}
      <section id="education" className="py-20 md:py-32 bg-white px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid lg:grid-cols-[1.4fr,1fr] gap-16 md:gap-24 items-start">
            <div>
              <div className="flex items-center gap-4 mb-12 md:mb-16">
                <div className="flex-1 h-px bg-engineering-200" />
                <h3 className="text-xl md:text-2xl font-mono font-bold uppercase tracking-[0.4em] text-engineering-400">Credentials</h3>
                <div className="flex-1 h-px bg-engineering-200" />
              </div>
              <div className="space-y-12 md:space-y-16">
                {data.education.map((edu: any) => (
                  <div key={edu.id} className="relative group pl-2">
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2">
                      <h4 className="text-2xl md:text-3xl font-display font-bold text-engineering-950 group-hover:text-blueprint-600 transition-colors leading-tight">{edu.degree}</h4>
                      <span className="font-mono text-[10px] md:text-sm font-bold text-engineering-400 sm:pt-2">{edu.year}</span>
                    </div>
                    <p className="font-mono text-[10px] md:text-xs font-bold text-engineering-500 uppercase tracking-widest border-l-4 border-engineering-900 pl-4 md:pl-6 py-1">
                      {edu.institution}
                    </p>
                    <div className="absolute -left-4 sm:-left-12 top-0 text-[40px] sm:text-[60px] font-display font-black text-engineering-50 opacity-[0.03] select-none pointer-events-none group-hover:opacity-[0.06] transition-opacity">
                      {edu.id}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="technical-border bg-engineering-50/50 p-6 sm:p-8">
              <div className="corner-accent corner-tl" />
              <div className="corner-accent corner-tr" />
              <div className="corner-accent corner-bl" />
              <div className="corner-accent corner-br" />

              <h4 className="text-lg md:text-xl font-display font-bold text-engineering-900 mb-6 md:mb-8 border-b-2 border-engineering-900 pb-4 flex items-center gap-3">
                <HardHat className="w-5 md:w-6 h-5 md:h-6" /> READY_FOR_SYNC
              </h4>
              <p className="text-engineering-600 font-medium leading-relaxed mb-8 md:mb-10 text-sm md:text-base">
                Open for industrial collaboration in high-precision structural engineering and modern architecture workflows.
              </p>
              <a href={`mailto:${data.contact.email}`} className="btn-eng w-full py-4 text-[10px]">
                ESTABLISH PROTOCOL
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Network Node - Contact Component */}
      <footer id="contact" className="bg-engineering-950 pt-20 md:pt-32 pb-12 px-6 sm:px-12 lg:px-20 text-white relative">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start mb-24 md:mb-40">
            <div>
              <div className="flex items-center gap-4 mb-12 md:mb-20">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-blueprint-600 flex items-center justify-center font-display font-bold text-3xl md:text-4xl shadow-technical">
                  {data.profile.name[0]}
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-1">{data.profile.name}</h3>
                  <p className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-blueprint-400 font-bold opacity-75">{data.profile.title}</p>
                </div>
              </div>
              <div className="dim-line mb-8 md:mb-10" />
              <p className="text-engineering-400 text-base md:text-lg max-w-sm leading-relaxed font-display font-medium">
                Currently available for <br />
                <span className="text-white font-bold uppercase tracking-widest text-[10px] md:text-sm bg-white/5 px-2 py-1">Structural Analysis & BIM Consulting</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 md:gap-16">
              <div>
                <h4 className="text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-blueprint-500 mb-6 md:mb-10">Direct Nodes</h4>
                <ul className="space-y-8 md:space-y-10">
                  <a href={`mailto:${data.contact.email}`} className="block group">
                    <span className="text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-widest text-engineering-600 group-hover:text-blueprint-400 block mb-2">Protocol: SMTP</span>
                    <span className="text-base md:text-lg font-display font-bold text-engineering-200 group-hover:text-white transition-colors border-b border-engineering-800 pb-1">{data.contact.email}</span>
                  </a>
                  <a href={`tel:${data.contact.phone}`} className="block group">
                    <span className="text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-widest text-engineering-600 group-hover:text-blueprint-400 block mb-2">Protocol: VOIP</span>
                    <span className="text-base md:text-lg font-display font-bold text-engineering-200 group-hover:text-white transition-colors border-b border-engineering-800 pb-1">{data.contact.phone}</span>
                  </a>
                </ul>
              </div>

              <div>
                <h4 className="text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-blueprint-500 mb-6 md:mb-10">Geographical Node</h4>
                <div className="group mb-10 md:mb-12">
                  <span className="text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-widest text-engineering-600 block mb-2">Coord: SITE_BASE</span>
                  <span className="text-base md:text-lg font-display font-bold text-engineering-200">{data.contact.location}</span>
                </div>
                <h4 className="text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-blueprint-500 mb-6 md:mb-8">Digital Relay</h4>
                <a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-mono font-bold text-[10px] md:text-[11px] uppercase tracking-widest text-blueprint-400 hover:text-white transition-all group"
                >
                  LINKEDIN_RELAY <div className="w-8 h-8 rounded-full border border-engineering-800 flex items-center justify-center group-hover:bg-blueprint-600 group-hover:border-blueprint-600 group-hover:text-white transition-all"><ChevronRight className="w-4 h-4" /></div>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10 pt-16 border-t border-engineering-800/50 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <span className="font-mono text-[9px] font-bold text-engineering-600 uppercase tracking-[0.3em]">LUBNA HAKEEM</span>
              <div className="hidden sm:block w-px h-4 bg-engineering-800" />
              <span className="font-mono text-[9px] font-bold text-engineering-600 uppercase tracking-[0.3em]">ACTIVE STATUS</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 opacity-40">
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest">NEXT.JS/V.15</span>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest">TW.CONFIG.V3</span>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest">FM.CORE.V11</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-engineering-950/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl bg-white border border-blueprint-500 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden technical-border"
            >
              <div className="corner-accent corner-tl" />
              <div className="corner-accent corner-tr" />

              {/* Modal Header */}
              <div className="p-4 sm:p-6 md:p-10 border-b border-engineering-100 flex justify-between items-start bg-engineering-50">
                <div className="pr-4">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2">
                    <span className="font-mono text-[9px] sm:text-[10px] font-bold text-blueprint-600 uppercase tracking-widest">Blueprint_0{selectedProject.id}</span>
                    <div className="w-4 sm:w-8 h-px bg-engineering-200" />
                    <span className="font-mono text-[9px] sm:text-[10px] font-bold text-engineering-400 uppercase tracking-widest">{selectedProject.lod}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-engineering-950 uppercase tracking-tight leading-none break-words">
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 sm:p-3 bg-engineering-900 text-white hover:bg-blueprint-600 transition-all shadow-technical flex-shrink-0"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 md:p-10 space-y-8 sm:space-y-12 overscroll-contain">
                {/* Description & Metadata */}
                <div className="flex flex-col lg:grid lg:grid-cols-[2fr,1fr] gap-8 sm:gap-12">
                  <div className="space-y-4 sm:space-y-6">
                    <h4 className="font-mono text-[10px] sm:text-[11px] font-bold text-engineering-300 uppercase tracking-[0.3em]">ANALYSIS_REPORT</h4>
                    <p className="text-lg sm:text-xl md:text-2xl text-engineering-800 font-display leading-relaxed italic border-l-2 sm:border-l-4 border-blueprint-500 pl-4 sm:pl-8">
                      {selectedProject.description}
                    </p>
                  </div>
                  <div className="bg-engineering-50 p-4 sm:p-6 border border-engineering-200 space-y-4 h-fit">
                    <h4 className="font-mono text-[9px] sm:text-[10px] font-bold text-engineering-500 uppercase tracking-widest border-b border-engineering-200 pb-2">Technical_Specs</h4>
                    <div className="space-y-3 sm:space-y-4 font-mono text-[10px] sm:text-[11px] font-bold uppercase">
                      <div className="flex justify-between gap-4">
                        <span className="text-engineering-400 whitespace-nowrap">Strategic Role:</span>
                        <span className="text-engineering-900 text-right">{selectedProject.role}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-engineering-400 whitespace-nowrap">Fidelity Level:</span>
                        <span className="text-engineering-900 text-right">{selectedProject.lod}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-engineering-400 whitespace-nowrap">Project ID:</span>
                        <span className="text-engineering-900 text-right">{selectedProject.project_code || `CIV-LUB-${selectedProject.id}`}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Image Gallery */}
                <div className="space-y-6">
                  <h4 className="font-mono text-[11px] font-bold text-engineering-300 uppercase tracking-[0.3em]">VISUAL_DOCUMENTATION</h4>
                  <div className="flex gap-6 overflow-x-auto pb-6 snap-x custom-scrollbar-horizontal">
                    {/* Main Image */}
                    <div className="min-w-[85%] md:min-w-[75%] space-y-3 snap-center">
                      {selectedProject.image_name && (
                        <div className="text-[9px] font-mono font-bold text-engineering-400 uppercase tracking-widest px-1">
                          {selectedProject.image_name}
                        </div>
                      )}
                      <div className="aspect-video bg-engineering-950 border border-engineering-800 group relative overflow-hidden shadow-technical flex items-center justify-center">
                        <img
                          src={selectedProject.image_url}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-0 pointer-events-none border border-white/5 z-20" />
                      </div>
                    </div>

                    {/* Gallery Images */}
                    {selectedProject.gallery?.map((asset: any, i: number) => (
                      <div key={i} className="min-w-[85%] md:min-w-[75%] space-y-3 snap-center">
                        {asset.name && (
                          <div className="text-[9px] font-mono font-bold text-engineering-400 uppercase tracking-widest px-1">
                            {asset.name}
                          </div>
                        )}
                        <div className="aspect-video bg-engineering-950 border border-engineering-800 group relative overflow-hidden shadow-technical flex items-center justify-center">
                          <img
                            src={asset.url}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                          <div className="absolute inset-0 pointer-events-none border border-white/5 z-20" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Documents */}
                {selectedProject.documents?.length > 0 && (
                  <div className="space-y-6 pb-10">
                    <h4 className="font-mono text-[11px] font-bold text-engineering-300 uppercase tracking-[0.3em]">ENGINEERING_SPECIFICATIONS</h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {selectedProject.documents.map((doc: any, i: number) => (
                        <a
                          key={i}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-6 bg-engineering-50 border border-engineering-200 hover:border-blueprint-500 hover:bg-white transition-all group"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white flex items-center justify-center border border-engineering-200 text-blueprint-500 group-hover:scale-110 transition-transform">
                              <Download className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="text-[10px] font-mono text-engineering-400 uppercase tracking-widest mb-1">DOC_TYPE: PDF_SPEC</p>
                              <p className="text-sm font-display font-bold text-engineering-900">
                                {doc.name || (doc.url ? doc.url.split('/').pop()?.split('_').slice(1).join('_') : 'UNNAMED_SPEC')}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-engineering-300 group-hover:text-blueprint-500" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
