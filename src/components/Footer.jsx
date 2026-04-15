import React from 'react';

const Footer = ({ name }) => {
  return (
    <footer className="py-12 border-t border-slate-900 text-center">
      <p className="text-sm text-slate-500 mb-2">
        &copy; {new Date().getFullYear()} {name}. Built with React & Tailwind.
      </p>
      <div className="flex justify-center gap-6 mt-4 text-xs font-semibold uppercase tracking-widest text-slate-600">
        <a href="#about" className="hover:text-primary transition-colors">Home</a>
        <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
        <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
      </div>
    </footer>
  );
};

export default Footer;
