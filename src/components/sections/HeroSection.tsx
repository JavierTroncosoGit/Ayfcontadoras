'use client';

import * as React from 'react';
import { motion, Variants } from 'framer-motion';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-16 md:pt-48 md:pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start text-left"
          >
            <motion.div variants={itemVariants} className="mb-4 inline-flex items-center rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground border border-border">
              <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              Asesoría Integral en Santiago
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Optimiza tu contabilidad <span className="text-primary">con nosotros.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="mb-8 max-w-lg text-lg text-muted-foreground sm:text-xl">
              Somos expertas en auditoría y coaching financiero en Santiago de Chile. Ordenamos tus finanzas para que puedas escalar tu emprendimiento de forma segura y transparente.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto">
              <a href="#contacto" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto h-14 px-8 font-semibold text-lg hover:scale-105 transition-transform")}>
                Agendar una reunión
              </a>
              <a href="#planes" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full sm:w-auto h-14 px-8 font-semibold text-lg hover:scale-105 transition-transform")}>
                Ver nuestros planes
              </a>
            </motion.div>
          </motion.div>

          {/* Visual Placeholder (Split layout) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-square rounded-3xl bg-muted relative overflow-hidden flex items-center justify-center border border-border shadow-2xl">
              {/* Decorative elements representing a placeholder */}
              <div className="absolute inset-0 bg-gradient-to-tr from-muted/50 to-muted-foreground/5" />
              <div className="flex flex-col items-center justify-center p-6 text-center text-muted-foreground/60">
                <div className="h-20 w-20 mb-4 rounded-full bg-background/50 flex items-center justify-center shadow-sm">
                  <svg className="w-10 h-10 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold tracking-widest uppercase">Visual Placeholder</span>
              </div>
            </div>
            {/* Soft decorative blob behind */}
            <div className="absolute -inset-4 -z-10 rounded-full bg-primary/20 blur-3xl opacity-60" />
            <div className="absolute -inset-4 bottom-0 top-auto h-1/2 -z-10 rounded-full bg-secondary/10 blur-3xl opacity-60" />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
