'use client';

import React from 'react';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { cn } from '@/lib/utils';

export const Quote: React.FC = () => {
  const { ref, isInView } = useInViewAnimation();

  return (
    <section 
      ref={ref as any}
      className={cn(
        "max-w-2xl mx-auto px-6 py-24 text-center transition-all duration-1000",
        isInView ? "animate-fade-in-up" : "opacity-0"
      )}
    >
      <blockquote className="text-[28px] md:text-[36px] leading-tight font-medium text-primary-dark mb-8">
        "Sarah brings that rare <span style={{ fontFamily: "'PP Mondwest', serif" }}>Apple</span>-level rigor to everything she touches. The clarity she brings to complex problems is simply transformative."
      </blockquote>
      
      <p className="italic text-lg text-primary-dark/70 mb-16">— Sarah Vortex</p>
      
      <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 mb-16 opacity-50 grayscale">
        <span className="text-xl font-semibold tracking-tight">Airbnb</span>
        <span className="text-xl font-semibold tracking-tight">Square</span>
        <span className="text-xl font-semibold tracking-tight">Tesla</span>
      </div>

      <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden rounded-2xl group">
        <img
          src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop"
          alt="Parallax preview"
          className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-700 ease-out group-hover:translate-y-[-10%]"
        />
      </div>
    </section>
  );
};
