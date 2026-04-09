'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/Button';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { cn } from '@/lib/utils';

interface TrailImage {
  id: number;
  x: number;
  y: number;
  url: string;
}

const previewImages = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=200&auto=format&fit=crop',
];

export const PartnerCTA: React.FC = () => {
  const [trail, setTrail] = useState<TrailImage[]>([]);
  const { ref, isInView } = useInViewAnimation();

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const section = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - section.left;
    const y = e.clientY - section.top;
    
    // Only spawn if moving fast enough or every few pixels
    if (Math.random() > 0.85) {
      const newImage: TrailImage = {
        id: Date.now(),
        x,
        y,
        url: previewImages[Math.floor(Math.random() * previewImages.length)],
      };
      
      setTrail((prev) => [...prev.slice(-10), newImage]);
      
      // Remove after animation
      setTimeout(() => {
        setTrail((prev) => prev.filter((img) => img.id !== newImage.id));
      }, 1000);
    }
  }, []);

  return (
    <section 
      ref={ref as any}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative max-w-7xl mx-auto px-6 py-32 text-center transition-all duration-1000 overflow-hidden rounded-[40px] bg-primary-dark/5 mb-12",
        isInView ? "animate-fade-in-up" : "opacity-0"
      )}
    >
      {/* Mouse Trail Images */}
      {trail.map((img) => (
        <div
          key={img.id}
          className="absolute pointer-events-none animate-out fade-out zoom-out duration-1000 fill-mode-forwards"
          style={{
            left: img.x,
            top: img.y,
            transform: 'translate(-50%, -50%)',
            width: '120px',
            height: '160px',
            zIndex: 0,
          }}
        >
          <img
            src={img.url}
            alt=""
            className="w-full h-full object-cover rounded-lg shadow-xl"
          />
        </div>
      ))}

      <div className="relative z-10 pointer-events-none">
        <h2 className="text-[40px] md:text-[64px] font-medium text-primary-dark mb-8 leading-tight">
          Ready to build the <br />
          <span style={{ fontFamily: "'PP Mondwest', serif" }}>next wave?</span>
        </h2>
        <p className="text-primary-dark/60 text-lg md:text-xl max-w-xl mx-auto mb-12">
          Limited availability for Q3. Secure your spot in the studio and let’s create something extraordinary.
        </p>
        <div className="pointer-events-auto">
          <Button variant="primary" className="px-10 py-4 text-base">
            Start a chat
          </Button>
        </div>
      </div>
    </section>
  );
};
