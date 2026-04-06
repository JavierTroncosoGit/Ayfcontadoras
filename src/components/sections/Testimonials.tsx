'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: 'Águeda Gusto',
    role: 'Emprendedora',
    text: 'Gracias a AYFCONTADORAS, he logrado llevar mi negocio al siguiente nivel. Su asesoría en contabilidad y gestión financiera ha sido fundamental para mi crecimiento como emprendedora. ¡Totalmente recomendadas!'
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-primary/5 border-y border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Historias de <span className="text-primary">éxito</span></h2>
        </div>
        
        <div className="max-w-4xl mx-auto px-12 md:px-0">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/1 lg:basis-1/1">
                  <motion.div
                     initial={{ opacity: 0, scale: 0.95 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5 }}
                  >
                    <Card className="border-border bg-card shadow-sm h-full mx-2">
                      <CardContent className="flex flex-col items-center text-center p-8 md:p-12">
                        <Quote className="h-12 w-12 text-primary/20 mb-6" />
                        <p className="text-xl md:text-2xl font-medium leading-relaxed text-foreground italic mb-8">
                          "{testimonial.text}"
                        </p>
                        <div className="flex flex-col items-center">
                          <div className="h-14 w-14 rounded-full bg-muted border-2 border-primary/20 mb-3" /> {/* Avatar Placeholder */}
                          <p className="font-bold text-foreground text-lg">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
               <CarouselPrevious className="left-0 md:-left-12" />
               <CarouselNext className="right-0 md:-right-12" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
