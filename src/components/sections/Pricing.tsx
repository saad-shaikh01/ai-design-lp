'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    title: 'Monthly Partnership',
    price: '$25,000',
    description: 'One request at a time. Pause or cancel anytime.',
    features: [
      'One request at a time',
      'Average 48-hour delivery',
      'Unlimited revisions',
      'Direct access to Sarah',
      'Pause or cancel anytime',
    ],
    variant: 'dark',
  },
  {
    title: 'Custom Project',
    price: '$25,000',
    description: 'Fixed scope projects for specific milestones.',
    features: [
      'Fixed scope and timeline',
      'Comprehensive design system',
      'High-fidelity prototypes',
      'Weekly strategy calls',
      'Dedicated project focus',
    ],
    variant: 'white',
  },
];

export const Pricing: React.FC = () => {
  const { ref, isInView } = useInViewAnimation();

  return (
    <section 
      ref={ref as any}
      className={cn(
        "max-w-7xl mx-auto px-6 py-24 transition-all duration-1000",
        isInView ? "animate-fade-in-up" : "opacity-0"
      )}
    >
      <div className="flex flex-col md:flex-row justify-end gap-6">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={cn(
              "w-full md:w-[400px] rounded-[32px] p-8 md:p-10 flex flex-col",
              plan.variant === 'dark' 
                ? "bg-primary-dark text-white" 
                : "bg-white text-primary-dark border border-light-muted shadow-lg"
            )}
          >
            <h3 className="text-xl font-medium mb-2">{plan.title}</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl md:text-5xl font-semibold tracking-tight">{plan.price}</span>
              <span className={cn(
                "text-sm opacity-60",
                plan.variant === 'dark' ? "text-white/60" : "text-primary-dark/60"
              )}>
                {plan.variant === 'dark' ? '/month' : '/project'}
              </span>
            </div>
            
            <p className={cn(
              "text-sm mb-10",
              plan.variant === 'dark' ? "text-white/70" : "text-primary-dark/70"
            )}>
              {plan.description}
            </p>

            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className={cn(
                    "w-4 h-4",
                    plan.variant === 'dark' ? "text-white" : "text-primary-dark"
                  )} />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              variant={plan.variant === 'dark' ? 'secondary' : 'primary'}
              className="w-full"
            >
              Get started
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};
