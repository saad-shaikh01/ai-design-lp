'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Rivera',
    role: 'CEO at Lumina',
    text: 'Sarah’s work transformed our product from a functional tool into a premium experience. Her Apple background is evident in every pixel.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Elena Chen',
    role: 'Product Lead at Orbit',
    text: 'V Vortex is not just a studio; they are a strategic partner. Sarah helped us define our design language from scratch.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Marcus Thorne',
    role: 'Founder of Zenith',
    text: 'The speed and quality are unmatched. We received world-class designs in days, not weeks. Highly recommended.',
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Sophie Laurent',
    role: 'Design Director at Flow',
    text: 'Working with Sarah was a masterclass in minimalist design. She has an incredible ability to simplify the complex.',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'David Kim',
    role: 'CTO at Prism',
    text: 'The $25k/month price tag is a steal for the value provided. It’s like having a top-tier design lead for the price of a mid-level hire.',
    avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isInView } = useInViewAnimation();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section 
      ref={ref as any}
      className={cn(
        "max-w-7xl mx-auto px-6 py-24 transition-all duration-1000",
        isInView ? "animate-fade-in-up" : "opacity-0"
      )}
    >
      <div className="relative overflow-hidden mb-12">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {testimonials.map((t, index) => (
            <div key={index} className="w-full flex-shrink-0 flex flex-col items-center text-center">
              <img 
                src={t.avatar} 
                alt={t.name} 
                className="w-20 h-20 rounded-full mb-6 object-cover border-2 border-primary-dark/5"
              />
              <blockquote className="text-xl md:text-2xl font-medium text-primary-dark max-w-3xl mb-6">
                "{t.text}"
              </blockquote>
              <cite className="not-italic">
                <div className="font-semibold text-primary-dark">{t.name}</div>
                <div className="text-primary-dark/60 text-sm">{t.role}</div>
              </cite>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button 
          onClick={handlePrev}
          className="p-3 rounded-full border border-primary-dark/10 hover:bg-primary-dark/5 transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-6 h-6 text-primary-dark" />
        </button>
        <button 
          onClick={handleNext}
          className="p-3 rounded-full border border-primary-dark/10 hover:bg-primary-dark/5 transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-6 h-6 text-primary-dark" />
        </button>
      </div>
    </section>
  );
};
