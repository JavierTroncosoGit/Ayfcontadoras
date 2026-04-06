'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MessageCircle } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="bg-gradient-to-br from-primary to-primary/80 py-24 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-black/10 blur-3xl"></div>
      </div>
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl mb-6">
            ¿Lista(o) para organizar tus finanzas empresariales?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Escríbenos para agendar un diagnóstico de tu situación o contáctanos por WhatsApp para resolver tus dudas ahora mismo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <a href="#contacto" className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "h-14 px-8 text-lg font-bold hover:scale-105 transition-transform text-secondary-foreground")}>
               Agendar diagnóstico
             </a>
             <a 
               href="https://wa.me/56926341222?text=Hola,%20me%20gustar%C3%ADa%20agendar%20una%20reuni%C3%B3n%20con%20ustedes." 
               target="_blank" 
               rel="noopener noreferrer" 
               className={cn(buttonVariants({ size: "lg" }), "bg-green-500 hover:bg-green-600 text-white h-14 px-8 text-lg font-bold hover:scale-105 transition-transform border-0")}
             >
               <MessageCircle className="mr-2 h-5 w-5" />
               Hablemos por WhatsApp
             </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
