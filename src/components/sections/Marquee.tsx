'use client';

import React from 'react';
import { cn } from '@/lib/utils';

const images = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1620121692029-d088224efc74?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000&auto=format&fit=crop',
];

export const ImageMarquee: React.FC = () => {
  return (
    <div className="w-full mt-16 md:mt-20 mb-16 overflow-hidden relative">
      <div className="flex animate-marquee hover:[animation-play-state:paused] w-max">
        {/* First set of images */}
        {images.map((src, index) => (
          <div
            key={`first-${index}`}
            className="flex-shrink-0 mx-3 w-[200px] md:w-[400px]"
          >
            <img
              src={src}
              alt={`Motion design ${index + 1}`}
              className="h-[280px] md:h-[500px] w-full object-cover rounded-2xl shadow-lg"
            />
          </div>
        ))}
        {/* Duplicated set for seamless loop */}
        {images.map((src, index) => (
          <div
            key={`second-${index}`}
            className="flex-shrink-0 mx-3 w-[200px] md:w-[400px]"
          >
            <img
              src={src}
              alt={`Motion design ${index + 1} clone`}
              className="h-[280px] md:h-[500px] w-full object-cover rounded-2xl shadow-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
