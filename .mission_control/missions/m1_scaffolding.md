# M1 — Scaffolding

Deps: ninguna

## Checklist

### Init
- [ ] `npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`
- [ ] `npx shadcn@latest init`
- [ ] `npx shadcn@latest add button input label form accordion sheet card badge carousel dialog`
- [ ] `npm install framer-motion lenis`

### Carpetas
- [ ] /public/images/
- [ ] /public/videos/ (si hay .mp4/.webm en assets)
- [ ] /public/docs/ (si hay .pdf en assets)
- [ ] Copiar usuario/assets/ → /public/ según tipo (nombre formato: [seccion]--[desc].[ext])
- [ ] /src/components/layout/
- [ ] /src/components/sections/
- [ ] /src/lib/
- [ ] /src/hooks/
- [ ] /src/app/api/contact/

### Tailwind
- [ ] Tokens de design.md → globals.css (@theme)
- [ ] Fuentes vía next/font en layout.tsx
- [ ] Lenis: crear src/components/layout/SmoothScroll.tsx ("use client", wraps children)
- [ ] NO usar scroll-behavior: smooth

### Root Layout
- [ ] layout.tsx: lang, fonts, metadata, body classes
- [ ] Metadata desde copy.md → SEO
- [ ] Envolver con `<SmoothScroll>`
- [ ] `<WhatsAppButton />` flotante base (M4 conecta número real)
- [ ] `<Footer />` con firma DARW → darw.cl

### Verificar
- [ ] `npm run dev` sin errores
- [ ] `npm run build` ok
- [ ] Tokens funcionan (bg-primary)

## Done
- Build ok, shadcn ok, tokens ok, fonts ok, Lenis ok, WhatsApp ok, firma ok
- → state.md: M1 🟢, M2 🟡
