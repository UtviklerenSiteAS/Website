"use client";

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  variant?: 'dark' | 'light';
  className?: string;
}

export default function Section({
  id,
  title,
  subtitle,
  children,
  variant = 'dark',
  className = '',
}: SectionProps) {
  const bgClass = variant === 'dark' ? 'bg-background' : 'bg-light';
  
  return (
    <section
      id={id}
      className={`min-h-screen px-4 py-24 sm:px-6 lg:px-12 ${bgClass} ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        {(title || subtitle) && (
          <div className="mb-16 text-center">
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6 font-heading text-4xl font-bold text-foreground md:text-5xl"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mx-auto max-w-3xl text-lg text-accent/70"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

