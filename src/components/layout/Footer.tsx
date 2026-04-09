'use client';

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-primary-dark/5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
        <div>
          <h2 
            style={{ fontFamily: "'PP Mondwest', serif" }}
            className="text-2xl font-semibold text-primary-dark mb-2"
          >
            V Vortex
          </h2>
          <p className="text-sm text-primary-dark/50">The creative studio of Sarah Vortex.</p>
        </div>
        
        <div className="flex flex-wrap gap-x-12 gap-y-4 text-sm font-medium">
          <a href="#" className="hover:text-primary-dark/60 transition-colors">Twitter / X</a>
          <a href="#" className="hover:text-primary-dark/60 transition-colors">Instagram</a>
          <a href="#" className="hover:text-primary-dark/60 transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary-dark/60 transition-colors">Read CV</a>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-primary-dark/5 text-[10px] md:text-xs uppercase tracking-widest text-primary-dark/40 font-medium">
        <div>© 2026 V Vortex Studio. All rights reserved.</div>
        <div>Built with Precision in San Francisco</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary-dark transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary-dark transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
