# M4 — Conversión

Deps: M1, M3

Leer: brief.md (funcionalidades, WhatsApp, Analytics), copy.md (formulario, CTAs)

## Formulario
- [ ] src/app/api/contact/route.ts
- [ ] Schema zod: nombre, email, teléfono, mensaje
- [ ] Form shadcn + react-hook-form + zod
- [ ] Input + Label shadcn por campo
- [ ] Button submit con loading state
- [ ] Validación client-side (mensajes de copy.md)
- [ ] Envío a email/CRM según brief.md
- [ ] Success: toast o redirect /gracias
- [ ] Error: mensaje amigable

## Página /gracias (opcional)
- [ ] src/app/gracias/page.tsx
- [ ] Confirmación + CTA secundario
- [ ] noindex en metadata

## WhatsApp (conectar componente de M1)
- [ ] fixed bottom-6 right-6 z-50
- [ ] Link: wa.me/[NUM]?text=[MSG_ENCODED]
- [ ] Ícono WhatsApp (lucide o SVG #25D366)
- [ ] hover:scale-110 transition-transform
- [ ] Visible mobile + desktop
- [ ] Si número no está en brief → preguntar

## CTAs
- [ ] CTA Hero (ya en M2)
- [ ] CTA intermedio entre secciones
- [ ] CTA final (ya en M3)
- [ ] Todos → mismo destino (formulario o WhatsApp)

## Tracking (si marcado en brief)
- [ ] GA4 → NEXT_PUBLIC_GA_ID + @next/third-parties
- [ ] FB Pixel → NEXT_PUBLIC_FB_PIXEL_ID
- [ ] Eventos: form_submit, whatsapp_click, cta_click

## Done
- Form envía ok, validación client+server, WhatsApp abre con msg, tracking ok, CTA en 3+ puntos
- → state.md: M4 🟢, M5 🟡
