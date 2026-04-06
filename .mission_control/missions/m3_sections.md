# M3 — Secciones

Deps: M1, M2

Leer: brief.md (secciones marcadas), copy.md (copy por sección), design.md (tokens)

## Secciones disponibles
| # | Sección | shadcn | Requerida |
|---|---------|--------|-----------|
| 1 | Barra confianza | logos grid | Opcional |
| 2 | Beneficios | Card | ✅ |
| 3 | Proceso | timeline custom | ✅ |
| 4 | Testimonios | Carousel+Card | ✅ |
| 5 | Galería | Carousel/grid | Opcional |
| 6 | Pricing | Card+Badge | Condicional |
| 7 | FAQ | Accordion | ✅ |
| 8 | CTA Final | Button | ✅ |

## Cada sección debe tener
- [ ] `<h2>` título
- [ ] Copy de copy.md
- [ ] py-12 lg:py-20 px-6, container mx-auto max-w-7xl
- [ ] Fondo alternado (bg-bg-primary / bg-bg-secondary)
- [ ] Framer Motion whileInView
- [ ] Responsive: 1col mobile → 2-3col desktop

## Específicos

### Beneficios
- [ ] Grid Card: grid-cols-1 sm:2 lg:3
- [ ] Ícono lucide + título + desc
- [ ] hover:shadow-lg hover:-translate-y-0.5 transition-all

### Testimonios
- [ ] Carousel shadcn + Card + next/image + Badge rating
- [ ] Touch/swipe mobile

### FAQ
- [ ] Accordion type="single" collapsible
- [ ] JSON-LD FAQPage schema
- [ ] 4-6 preguntas de copy.md

### CTA Final
- [ ] bg-gradient from-primary to-accent
- [ ] Headline + CTA prominente, full-width centrado

## Done
- Todas las secciones de brief.md implementadas, copy 100% de copy.md, sin CLS, WCAG AA
- → state.md: M3 🟢, M4 🟡
