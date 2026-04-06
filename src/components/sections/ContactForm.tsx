'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'El nombre debe tener al menos 2 caracteres.',
  }),
  email: z.string().email({
    message: 'Ingresa un correo electrónico válido.',
  }),
  phone: z.string().min(8, {
    message: 'Ingresa un número de teléfono válido.',
  }),
  message: z.string().min(10, {
    message: 'El mensaje debe tener al menos 10 caracteres.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    // Simular retraso y envío de formulario (API Mock) porque backend no fue priorizado
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    reset();
  }

  return (
    <section id="contacto" className="py-20 lg:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Conversemos</h2>
          <p className="mt-4 text-lg text-muted-foreground">Déjanos tus datos y nos pondremos en contacto contigo a la brevedad.</p>
        </div>

        <div className="bg-card p-8 rounded-3xl border border-border/60 shadow-lg relative overflow-hidden">
          {/* Fondo sutil interno */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />

          {submitStatus === 'success' && (
            <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400 flex items-start animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 className="h-5 w-5 mr-3 mt-0.5 shrink-0" />
              <div>
                <h4 className="font-bold text-base">¡Mensaje enviado exitosamente!</h4>
                <p className="text-sm mt-1">Gracias por contactarnos. Nuestro equipo analizará tus datos y te responderemos pronto.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground/80 font-semibold">Nombre Completo</Label>
                <Input 
                  id="name" 
                  placeholder="Tu nombre" 
                  className="h-12" 
                  {...register("name")} 
                  disabled={isSubmitting} 
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="text-sm font-medium text-destructive">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground/80 font-semibold">Teléfono (Celular)</Label>
                <Input 
                  id="phone" 
                  placeholder="+56 9 1234 5678" 
                  type="tel" 
                  className="h-12" 
                  {...register("phone")} 
                  disabled={isSubmitting} 
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="text-sm font-medium text-destructive">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground/80 font-semibold">Correo Electrónico</Label>
              <Input 
                id="email" 
                placeholder="correo@empresa.com" 
                type="email" 
                className="h-12" 
                {...register("email")} 
                disabled={isSubmitting} 
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="text-sm font-medium text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-foreground/80 font-semibold">Mensaje o Consulta</Label>
              <Textarea 
                id="message" 
                placeholder="Cuéntanos brevemente sobre tu negocio, plan que te interesa o consulta en específico..." 
                className="resize-none min-h-[140px] text-base" 
                {...register("message")} 
                disabled={isSubmitting}
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="text-sm font-medium text-destructive">{errors.message.message}</p>}
            </div>

            <button 
              type="submit" 
              className={cn(buttonVariants({ size: "lg" }), "w-full font-bold h-14 text-lg disabled:opacity-70 transition-all shadow-md")}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Enviando solicitud...
                </>
              ) : 'Enviar Mensaje'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
