import React from 'react';
import profileImg from '../assets/profile1.jpeg';

const Hero = ({ personalInfo }) => {
  if (!personalInfo) return null;

  const socialLinks = [
    { 
      name: 'Email', 
      href: `mailto:${personalInfo.email}`, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
      )
    },
    { 
      name: 'GitHub', 
      href: personalInfo.github, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
      )
    },
    { 
      name: 'Instagram', 
      href: personalInfo.instagram, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
      )
    },
    { 
      name: 'TikTok', 
      href: personalInfo.tiktok, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
      )
    },
    { 
      name: 'WhatsApp', 
      href: personalInfo.whatsapp, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-14h.8A8.38 8.38 0 0 1 21 11.5Z"/><path d="M11.8 14.5a2.5 2.5 0 0 0 2.5-2.5V8"/></svg>
      )
    }
  ];

  return (
    <section id="about" className="section-padding flex flex-col md:flex-row items-center gap-12 mt-12 animate-fade-up">
      <div className="flex-1 text-center md:text-left">
        <div className="inline-block px-3 py-1 glass rounded-full text-xs font-semibold text-primary uppercase tracking-widest mb-4">
          Available for Opportunities
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
          Hi, I'm <span className="text-gradient">{personalInfo.name ? personalInfo.name.split(' ')[0] : 'Visitor'}</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 font-medium mb-6">
          {personalInfo.role}
        </p>
        <p className="text-slate-400 max-w-xl leading-relaxed mb-8">
          A passionate vocational student specialized in <span className="text-white">Software & Game Development</span>. 
          Expertise in building robust server-side applications and scalable digital solutions.
        </p>
        
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <a href={socialLinks[0].href} className="glass px-6 py-3 rounded-xl font-bold text-white hover:bg-primary hover:text-dark-950 transition-all">
            Let's Talk
          </a>
          <div className="flex flex-wrap items-center gap-2 px-2">
            {socialLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-800/50 hover:bg-primary hover:text-dark-950 rounded-lg transition-all transform hover:scale-110 group"
                title={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="relative group shrink-0">
        <div className="relative glass p-2 rounded-[2.5rem]">
          <div className="w-56 h-72 md:w-64 md:h-80 overflow-hidden rounded-[2rem]">
            <img 
              src={profileImg} 
              alt={personalInfo.name} 
              className="w-full h-full object-cover transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
