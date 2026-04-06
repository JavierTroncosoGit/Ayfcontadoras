'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

export function TrustBar() {
  return (
    <section className="py-12 bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-8"
        >
          Impulsando emprendedores y empresas chilenas
        </motion.p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60">
          {/* Logo Placeholders */}
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-center h-12 w-32 bg-muted rounded-md text-xs text-muted-foreground/50 border border-border/50"
            >
              Logo Cliente {i}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
