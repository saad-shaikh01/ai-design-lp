'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

export const FixedNav: React.FC = () => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <nav className="bg-white/80 backdrop-blur-md border border-primary-dark/5 shadow-2xl rounded-full px-2 py-2 flex items-center gap-4">
        <div 
          style={{ fontFamily: "'PP Mondwest', serif" }}
          className="w-10 h-10 bg-primary-dark text-white rounded-full flex items-center justify-center font-bold text-xl"
        >
          V
        </div>
        <div className="flex items-center gap-6 px-4">
          <a href="#projects" className="text-sm font-medium text-primary-dark/60 hover:text-primary-dark transition-colors">Projects</a>
          <a href="#pricing" className="text-sm font-medium text-primary-dark/60 hover:text-primary-dark transition-colors">Pricing</a>
        </div>
        <Button variant="primary" className="px-5 py-2 text-xs">
          Start a chat
        </Button>
      </nav>
    </div>
  );
};
