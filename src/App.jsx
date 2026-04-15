import React from 'react';
import { cvData } from './data/cvData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  // Ensure we have default objects if cvData fails
  const data = cvData || {};
  const { personalInfo = {}, education = [], workExperience = [], skills = { soft: [], hard: { frontEnd: [], backEnd: [], gameDev: [] } } } = data;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-400 selection:bg-cyan-500/30 selection:text-cyan-400">
      {/* Background Ambient Light - Removed blue/cyan circles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      </div>

      <Navbar />

      <main className="max-w-6xl mx-auto px-6 pt-24">
        <Hero personalInfo={personalInfo} />
        
        <Experience experience={workExperience} />
        
        <Skills skills={skills} />
        
        <Education education={education} />
        
        {/* Simple Contact CTA */}
        <section id="contact" className="section-padding text-center">
          <div className="glass p-12 rounded-[3rem] border-cyan-500/20">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to collaborate?</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <a 
              href={personalInfo.whatsapp || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-slate-950 px-10 py-4 rounded-full font-bold hover:bg-cyan-400 hover:text-white transition-all transform hover:scale-105 shadow-xl"
            >
              Contact Me
            </a>
          </div>
        </section>

        <Footer name={personalInfo.name || 'Anggara'} />
      </main>
    </div>
  );
}

export default App;
