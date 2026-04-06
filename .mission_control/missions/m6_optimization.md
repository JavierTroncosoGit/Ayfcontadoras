# M6 — Optimización + Deploy

Deps: todas

## SEO
- [ ] Metadata API en layout.tsx + page.tsx (desde copy.md)
- [ ] Title ≤60ch, description ≤155ch
- [ ] Open Graph: title, description, image, url, type
- [ ] Twitter Card: summary_large_image
- [ ] Canonical URL
- [ ] robots.txt → /public/
- [ ] sitemap.xml (Next.js o manual)
- [ ] JSON-LD: Organization + FAQPage si hay FAQ
- [ ] Un solo h1 por página

## Imágenes
- [ ] Todo next/image (no img)
- [ ] alt descriptivo
- [ ] sizes responsive
- [ ] priority en hero (LCP)
- [ ] Favicon + icon.png + og-image.jpg (buscar favicon.* y og.* en assets/)

## Performance
- [ ] npm run build → JS <100KB gzip
- [ ] Lighthouse >90 perf, >90 a11y, >95 SEO
- [ ] Eliminar "use client" innecesarios
- [ ] Lazy load below the fold
- [ ] Sin console.log en prod

## Accesibilidad
- [ ] WCAG AA contraste
- [ ] aria-label en botones de ícono
- [ ] Focus visible
- [ ] Navegación por teclado

## Deploy
- [ ] GitHub → Vercel conectado
- [ ] Env vars: NEXT_PUBLIC_GA_ID, NEXT_PUBLIC_FB_PIXEL_ID, CONTACT_EMAIL, WHATSAPP_NUMBER
- [ ] Preview deploy ok
- [ ] Dominio custom (si aplica)
- [ ] Merge main → producción

## Post-Deploy
- [ ] Verificar mobile real
- [ ] Analytics recibiendo
- [ ] Formulario enviando
- [ ] WhatsApp abriendo
- [ ] Compartir URL al cliente

## Done
- Lighthouse all green, SEO ok, deploy ok, form+WhatsApp ok en prod
- → state.md: M6 🟢, Estado: 🟢 Completado, URL: [REGISTRAR]
