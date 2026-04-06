'use client';

import * as React from 'react';
import { motion, Variants } from 'framer-motion';
import { FileText, Calculator, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const benefits = [
  {
    title: 'Cumplimiento Tributario',
    description: 'Mantenemos bajo control todos tus deberes fiscales, desde las obligaciones mensuales hasta la operación renta.',
    icon: FileText
  },
  {
    title: 'Orden Financiero Integral',
    description: 'Gestionamos con exactitud tu nómina y los costos, evaluando tus recursos para asegurar la mayor rentabilidad.',
    icon: Calculator
  },
  {
    title: 'Coaching y Visión a Futuro',
    description: 'Planificamos la estrategia ideal de cara y te capacitamos para tomar mejores decisiones administrativas.',
    icon: TrendingUp
  }
];

export function Benefits() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="beneficios" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Soluciones efectivas y personalizadas para el <span className="text-primary">crecimiento de tu negocio</span>.
          </motion.h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((benefit, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="h-full border-border/50 bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
