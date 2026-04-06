'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

export function Gallery() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Resultados que <span className="text-primary">hablan por sí solos</span></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-muted rounded-2xl flex items-center justify-center p-8 border border-border/50 shadow-sm ${
                i === 1 || i === 4 ? 'col-span-2 aspect-[2/1] md:aspect-[4/3]' : 'col-span-2 md:col-span-1 aspect-square'
              }`}
            >
              <span className="text-muted-foreground/60 text-sm font-semibold uppercase tracking-widest text-center">Visual<br/>Placeholder {i}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
