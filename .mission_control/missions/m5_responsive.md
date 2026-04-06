# M5 — Responsive

Deps: M2, M3, M4

## Breakpoints
| Prefix | Min | Device |
|--------|-----|--------|
| (base) | 0px | Mobile |
| sm: | 640px | Mobile landscape |
| md: | 768px | Tablet |
| lg: | 1024px | Desktop |
| xl: | 1280px | Desktop grande |

## Por sección

### Navbar
- [ ] Mobile: Sheet hamburguesa
- [ ] Desktop: nav horizontal + CTA

### Hero
- [ ] Mobile: stack vertical, text-3xl, CTA full-width
- [ ] Desktop: split/centrado, text-hero, CTAs inline

### Contenido
- [ ] Grids: grid-cols-1 sm:2 lg:3
- [ ] Cards: p-4 lg:p-6
- [ ] next/image con sizes prop
- [ ] Textos: text-base lg:text-lg

### Formulario
- [ ] Mobile: full-width, inputs ≥44px height
- [ ] Desktop: max-width centered

### Footer
- [ ] Mobile: stack vertical, centrado
- [ ] Desktop: grid multi-columna

## Auditoría
- [ ] Sin overflow horizontal
- [ ] Touch targets ≥44x44px
- [ ] Spacing: py-12 lg:py-20
- [ ] next/image object-cover + sizes
- [ ] WhatsApp no tapa contenido
- [ ] Carousel swipeable

## Done
- Perfecto en 375px, 768px, 1440px. Sin overflow. Touch-friendly. LCP <2.5s mobile. CLS <0.1
- → state.md: M5 🟢, M6 🟡
