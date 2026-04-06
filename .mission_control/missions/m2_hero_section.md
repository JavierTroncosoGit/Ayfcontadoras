# M2 — Hero + Navbar

Deps: M1

Leer: copy.md (H1, CTAs), design.md (colores, fuentes), brief.md (público, tono)

## Layout (elegir 1)
- [ ] Split: texto izq + visual der
- [ ] Centrado: texto centrado + bg visual
- [ ] Full-bleed: imagen/video fondo + overlay
- [ ] Otro

## Contenido
- [ ] H1 → copy.md
- [ ] Subtítulo → copy.md
- [ ] CTA primario → Button shadcn (default, lg)
- [ ] CTA secundario → Button shadcn (outline)
- [ ] Badge social proof (opcional)
- [ ] Visual → next/image (buscar hero--* en usuario/assets/)

## Animaciones (según nivel en brief)
- [ ] N1: hover:scale-105 hover:shadow-lg transition-all
- [ ] N2: Framer Motion stagger (h1→sub→CTA)
- [ ] N3: GSAP parallax, text split (si aprobado)

## Navbar
- [ ] Logo
- [ ] Nav links → scroll via Lenis
- [ ] CTA → Button shadcn (sm)
- [ ] Mobile → Sheet shadcn (hamburguesa)
- [ ] Sticky/transparente sobre Hero

## Responsive
- [ ] Desktop ≥1024: layout completo
- [ ] Tablet 768-1023: ajustar
- [ ] Mobile <768: stack vertical, CTA full-width, min-h-dvh o auto

## Done
- Propuesta clara <5s, CTA above fold, sin CLS, WCAG AA
- → state.md: M2 🟢, M3 🟡
