import React from 'react';
import { Briefcase, Calendar, Rocket } from 'lucide-react';

const Experience = ({ experience }) => {
  return (
    <section id="experience" className="section-padding animate-fade-up">
      <div className="flex items-center gap-4 mb-12">
        <div className="h-px flex-1 bg-slate-800"></div>
        <h2 className="text-3xl font-bold text-white tracking-tight">Experience</h2>
        <div className="h-px w-8 bg-primary"></div>
      </div>

      <div className="space-y-12">
        {experience.map((exp, idx) => (
          <div key={idx} className="relative pl-8 md:pl-12 border-l border-slate-800">
            {/* Timeline Dot */}
            <div className="absolute left-[-5px] top-0 w-[11px] h-[11px] bg-primary rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
            
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-1">{exp.company}</h3>
              <div className="flex flex-wrap gap-4 items-center text-sm font-medium">
                <span className="text-primary flex items-center gap-2">
                  <Calendar size={14} /> {exp.period}
                </span>
                <span className="text-slate-500 flex items-center gap-2 italic">
                  <Briefcase size={14} /> Internship Project
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {exp.projects.map((project, pIdx) => (
                <div key={pIdx} className="glass glass-hover p-6 rounded-2xl group">
                  <Rocket className="text-primary mb-4 group-hover:scale-110 transition-transform" size={24} />
                  <h4 className="text-white font-bold mb-2">{project}</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Web Development</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
