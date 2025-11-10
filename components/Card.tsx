"use client";

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  title: string;
  description: string;
  link?: string;
  linkText?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export default function Card({
  title,
  description,
  link,
  linkText = 'Les mer →',
  icon,
  children,
  className = '',
}: CardProps) {
  const content = (
    <>
      {icon && (
        <div className="mb-4 text-primary">
          {icon}
        </div>
      )}
      <h3 className="mb-4 font-heading text-2xl font-bold text-foreground">
        {title}
      </h3>
      <p className="mb-6 text-accent/70">
        {description}
      </p>
      {children}
      {link && (
        <span className="text-primary group-hover:text-secondary transition-colors">
          {linkText}
        </span>
      )}
    </>
  );

  const cardClass = `group relative overflow-hidden rounded-2xl border border-border bg-card-bg p-8 shadow-sm transition-all hover:scale-105 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 ${className}`;

  if (link) {
    return (
      <motion.a
        href={link}
        className={cardClass}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div
      className={cardClass}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {content}
    </motion.div>
  );
}

