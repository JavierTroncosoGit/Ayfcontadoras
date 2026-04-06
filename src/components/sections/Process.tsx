'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Auditoría Inicial',
    description: 'Evaluamos a fondo el estado contable y tributario de tu empresa actual, identificando debilidades y oportunidades.'
  },
  {
    num: '02',
    title: 'Plan de Acción Personalizado',
    description: 'Establecemos el mejor camino y organizamos tus recursos acorde a tus necesidades desde 1,5 UTM.'
  },
  {
    num: '03',
    title: 'Crecimiento Constante',
    description: 'Pasamos a una dinámica de gestión mensual donde solo te preocupas de lo más importante: vender y crecer.'
  }
];

export function Process() {
  return (
    <section id="proceso" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Cómo funciona</h2>
          <p className="mt-4 text-lg text-muted-foreground">Un progreso transparente, estructurado para tu tranquilidad.</p>
        </div>

        <div className="max-w-4xl mx-auto border-l md:border-l-0 md:border-t border-primary/20 md:flex relative pt-8 md:pt-0 pl-8 md:pl-0 space-y-12 md:space-y-0 md:space-x-8 lg:space-x-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative flex-1 md:pt-10"
            >
              {/* Dot mapping the timeline */}
              <div className="absolute left-[-2.4rem] md:left-1/2 top-0 transform md:-translate-x-1/2 md:-translate-y-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-[0_0_0_4px_var(--color-background)]">
                <span className="text-primary-foreground text-xs font-bold">{step.num}</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
