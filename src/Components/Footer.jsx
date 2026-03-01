import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-cyan-500/20 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Shariq Shah. Built with React, Tailwind CSS & Framer Motion.
      </div>
    </footer>
  );
};

export default Footer;