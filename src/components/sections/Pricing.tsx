'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function Pricing() {
  return (
    <section id="planes" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="text-center max-w-3xl mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Nuestros Planes</h2>
          <p className="mt-4 text-lg text-muted-foreground">Inversión predecible, resultados tangibles para tu negocio.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-auto"
        >
          <Card className="relative border-primary shadow-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300">
            <div className="absolute top-0 right-0 left-0 h-2 bg-primary" />
            <CardHeader className="text-center pb-8 pt-10">
              <Badge variant="secondary" className="w-fit mx-auto mb-4 bg-primary/10 text-primary hover:bg-primary/20">Recomendado</Badge>
              <CardTitle className="text-2xl font-bold">Emprendedores Base</CardTitle>
              <CardDescription className="text-base mt-2">Para empresas en fase de consolidación legal y comercial.</CardDescription>
              <div className="mt-6">
                <span className="text-5xl font-extrabold text-foreground">1,5 UTM</span>
                <span className="text-lg text-muted-foreground font-medium"> /mes</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 text-sm text-foreground mb-8">
                {['Cierre tributario mensual exacto', 'Liquidación de sueldos (base)', 'Integración con plataforma de pago', 'Contabilidad centralizada e informada'].map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-3 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <a href="#contacto" className={cn(buttonVariants({ size: "lg" }), "w-full font-bold h-12 text-lg")}>
                Empieza ahora
              </a>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
