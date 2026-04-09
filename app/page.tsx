'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { cn } from '@/lib/utils';
import { ImageMarquee } from '@/components/sections/Marquee';
import { Quote } from '@/components/sections/Quote';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { Projects } from '@/components/sections/Projects';
import { PartnerCTA } from '@/components/sections/PartnerCTA';
import { Footer } from '@/components/layout/Footer';
import { FixedNav } from '@/components/layout/FixedNav';

export default function Home() {
  const { ref: heroRef, isInView: heroInView } = useInViewAnimation();

  return (
    <main className="min-h-screen bg-white overflow-x-hidden selection:bg-primary-dark selection:text-white">
      {/* 1. HERO SECTION */}
      <section 
        ref={heroRef as any}
        className={cn(
          "max-w-[440px] mx-auto px-6 pt-24 md:pt-32 text-center transition-all duration-1000",
          heroInView ? "animate-fade-in-up" : "opacity-0"
        )}
      >
        <div className="mb-8">
          <h1 
            style={{ fontFamily: "'PP Mondwest', serif" }}
            className="text-[32px] md:text-[40px] lg:text-[44px] font-semibold text-primary-dark leading-tight"
          >
            V Vortex
          </h1>
          <p className="font-mono text-[10px] md:text-xs text-primary-dark mt-2 tracking-[0.2em] uppercase opacity-70">
            The creative studio of Sarah Vortex
          </p>
        </div>

        <h2 className="text-[36px] md:text-[48px] font-medium leading-[1.1] text-primary-dark mb-10 tracking-tight">
          Build the <span style={{ fontFamily: "'PP Mondwest', serif" }}>next wave</span>, the <span style={{ fontFamily: "'PP Mondwest', serif" }}>bold way.</span>
        </h2>

        <div className="space-y-6 text-primary-dark/80 text-base md:text-lg leading-relaxed mb-12">
          <p>
            After years of shaping products at Apple, I founded V Vortex to bring that same level of design rigor and minimalist aesthetic to the next generation of builders.
          </p>
          <p>
            Our philosophy is rooted in clarity and purpose. We strip away the noise to find the essence of your brand, creating digital experiences that feel both inevitable and extraordinary.
          </p>
          <p>
            We operate on a flat partnership model. One focused relationship, unlimited design requests, and a commitment to excellence. All for a flat <span className="font-semibold text-primary-dark">$25,000/month</span>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" href="#contact">
            Start a chat
          </Button>
          <Button variant="secondary" href="#projects">
            View projects
          </Button>
        </div>
      </section>

      {/* 2. INFINITE IMAGE MARQUEE */}
      <ImageMarquee />

      {/* 3. TESTIMONIAL QUOTE SECTION */}
      <Quote />

      {/* 4. PRICING SECTION */}
      <div id="pricing">
        <Pricing />
      </div>

      {/* 5. TESTIMONIAL CAROUSEL */}
      <Testimonials />

      {/* 6. PROJECTS SECTION */}
      <div id="projects">
        <Projects />
      </div>

      {/* 7. PARTNER CTA SECTION */}
      <div id="contact">
        <PartnerCTA />
      </div>

      {/* 8. FOOTER */}
      <Footer />

      {/* 9. FIXED BOTTOM NAV */}
      <FixedNav />
    </main>
  );
}
