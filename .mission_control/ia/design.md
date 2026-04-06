# Design System & Tokens
*Referencia Visual Base: https://ezam.cl/*

## 1. Paleta de Colores

| Token | Hex | Uso recomendado |
|-------|-----|-----------------|
| `primary` | `#b3688e` | Botones CTA principales, destacados, iconos clave. |
| `secondary` | `#171b1e` | Headers oscuros, secciones de alto contraste corporativo. |
| `accent` | `#ffffff` | Elementos de ruptura sobre fondos oscuros. |
| `background` | `#ffffff` | Fondo principal de las secciones claras para respiración del diseño. |
| `text` | `#171b1e` | Color principal de los párrafos y tipografías sobre fondos claros. |
| `muted` | `#f0f0f0` | (*Sugerido*) Para fondos de tarjetas, inputs o divisores. |

## 2. Tipografía & Layout (Sugeridos)
- **Headings:** Fuente geométrica o sans-serif corporativa (ej. Inter o Roboto). Estilo moderno y limpio.
- **Cuerpo:** Fuente altamente legible, estilo formal y neutral.
- **Radio de bordes:** Esquinas levemente redondeadas (e.g. `rounded-xl` o `rounded-2xl`) para una apariencia moderna y un look "Wow" suave.

## 3. Comportamiento Visual & Animaciones (Categoría: Wow)
- Uso intensivo de **Framer Motion**:
  - `fade-up` o `reveal` al hacer scroll de cada sección bajando por el embudo de ventas.
  - Efectos `stagger` moderados en áreas de cuadrículas (Servicios, Beneficios, Testimonios).
  - Hover effects fluidos en las Cards y Botones CTA (ej. cambio a escala `scale: 1.05` y cambio dinámico de color o sombra).

## 4. Lineamientos Gráficos Estrictos
> "No uses imagenes, deja los placeholders para luego inyectarlas."

- Cuando una sección requiera una imagen estructural (Hero image, Galería de equipo, o imágenes de paso explicativo), se deben incluir bloques de color gris/suave (`bg-gray-200`) e íconos universales representativos o skeleton loaders en vez de incrustrar etiquetas de imágenes (`<img src.../>` definitivos o genéricos).
