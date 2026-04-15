import React from 'react';
import { GraduationCap } from 'lucide-react';

const Education = ({ education }) => {
  return (
    <section id="education" className="section-padding animate-fade-up">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-white tracking-tight">Education</h2>
        <div className="h-px flex-1 bg-slate-800"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {education.map((edu, idx) => (
          <div key={idx} className="glass p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 text-primary/10 group-hover:text-primary/20 transition-colors">
              <GraduationCap size={80} />
            </div>
            <div className="relative z-10">
              <span className="text-primary font-mono text-sm mb-2 block">{edu.period}</span>
              <h3 className="text-xl font-bold text-white mb-2">{edu.institution}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
