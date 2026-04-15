import React from 'react';
import { Code2, Server, Smartphone, Cpu } from 'lucide-react';

const Skills = ({ skills }) => {
  const SkillCategory = ({ title, icon: Icon, items, color }) => (
    <div className="glass p-6 rounded-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg bg-slate-800/50 ${color}`}>
          <Icon size={20} />
        </div>
        <h3 className="font-bold text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map(skill => (
          <span key={skill} className="px-3 py-1.5 bg-slate-900/50 border border-slate-800 rounded-lg text-xs font-medium hover:border-primary/50 transition-colors">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="section-padding animate-fade-up">
      <div className="flex items-center gap-4 mb-12">
        <div className="h-px w-8 bg-primary"></div>
        <h2 className="text-3xl font-bold text-white tracking-tight">Technical Skills</h2>
        <div className="h-px flex-1 bg-slate-800"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SkillCategory 
          title="Front-End" 
          icon={Code2} 
          items={skills.hard.frontEnd} 
          color="text-primary"
        />
        <SkillCategory 
          title="Back-End" 
          icon={Server} 
          items={skills.hard.backEnd} 
          color="text-secondary"
        />
        <SkillCategory 
          title="Game Dev" 
          icon={Cpu} 
          items={skills.hard.gameDev} 
          color="text-accent"
        />
      </div>

      <div className="mt-12 glass p-8 rounded-2xl border-l-4 border-primary">
        <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-tighter">Soft Skills</h3>
        <div className="flex flex-wrap gap-3">
          {skills.soft.map(s => (
            <span key={s} className="text-slate-400 flex items-center gap-2 text-sm">
              <span className="w-1 h-1 bg-primary rounded-full"></span>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
