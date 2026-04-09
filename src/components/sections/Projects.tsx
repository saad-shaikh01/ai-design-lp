'use client';

import React from 'react';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Lumina Dashboard',
    category: 'Motion Design / UI',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Orbit Mobile App',
    category: 'Brand Identity / UX',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Zenith Platform',
    category: 'Product Strategy / UI',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
];

export const Projects: React.FC = () => {
  const { ref, isInView } = useInViewAnimation();

  return (
    <section 
      ref={ref as any}
      className={cn(
        "max-w-[1200px] mx-auto px-6 py-24 transition-all duration-1000",
        isInView ? "animate-fade-in-up" : "opacity-0"
      )}
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-[32px] md:text-[44px] font-medium leading-tight text-primary-dark">
            Selected <span style={{ fontFamily: "'PP Mondwest', serif" }}>works</span>
          </h2>
          <p className="text-primary-dark/60 mt-4 max-w-md">
            A showcase of recent collaborations where we’ve helped teams redefine their digital presence.
          </p>
        </div>
        <div className="hidden md:block">
          <a href="#" className="flex items-center gap-2 text-sm font-medium hover:opacity-60 transition-opacity">
            View all projects <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <a 
            key={index}
            href={project.link}
            className="group block"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] mb-6">
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary-dark/0 group-hover:bg-primary-dark/5 transition-colors duration-500" />
            </div>
            <h3 className="text-xl font-medium text-primary-dark mb-1 flex items-center justify-between">
              {project.title}
              <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="text-sm text-primary-dark/50">{project.category}</p>
          </a>
        ))}
      </div>

      <div className="md:hidden mt-12 text-center">
        <a href="#" className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-60 transition-opacity">
          View all projects <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
