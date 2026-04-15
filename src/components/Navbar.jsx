import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl glass rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
      <div className="font-bold text-white text-lg tracking-tighter">
        <span className="text-primary">A</span>Y.
      </div>
      <div className="flex gap-6 text-sm font-medium">
        <a href="#about" className="hover:text-primary transition-colors">About</a>
        <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
        <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
        <a href="#education" className="hover:text-primary transition-colors">Education</a>
      </div>
    </nav>
  );
};

export default Navbar;
