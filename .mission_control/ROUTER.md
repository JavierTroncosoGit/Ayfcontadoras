# ROUTER — Entrada IA

Lee este archivo primero en cada sesión.

## Modos

| Modo | Qué hacer |
|------|-----------|
| FULL | Flujo M1→M6 completo |
| PROTOTIPO | Solo M1 + M2 |
| HOTFIX | state.md → cambio puntual |
| AGREGAR_SECCIÓN | M3 + design.md + copy.md → nueva sección |
| REVISIONES | usuario/REVISIONES.md → aplicar cambios |

Default: FULL.

## Flujo de Lectura (FULL)

1. usuario/CONTEXTO.md
2. ia/contexto-procesado.md → si no existe o hash cambió → REGENERAR
3. usuario/REVISIONES.md (si hay pendientes → aplicar primero)
4. ia/stack.md
5. ia/state.md → misión activa
6. ia/brief.md (si [PENDIENTE] → generar desde contexto-procesado)
7. ia/design.md (si [PENDIENTE] → generar desde contexto-procesado)
8. ia/copy.md (si [PENDIENTE] → generar desde contexto-procesado)
9. missions/m[N] → solo la misión activa

> **REGLA**: Después del paso 2, NUNCA releer CONTEXTO.md. Usar contexto-procesado.md como fuente única.

## Validación Mínima (antes de generar /ia/)

| Requisito | Sección | Acción si falta |
|-----------|---------|-----------------|
| Descripción cliente ≥30 palabras | §1 | ❌ Preguntar |
| Acción #1 conversión | §2.1 | ❌ Preguntar |
| Diferenciador | §2.2 | ⚠️ Preguntar, continuar |
| ≥1 tipo de landing | §3 | ❌ Preguntar |
| ≥3 secciones | §3 | ⚠️ Sugerir mínimas |
| ≥1 funcionalidad | §3 | ⚠️ Sugerir formulario |
| Número WhatsApp | §3 | ❌ Preguntar |

❌ = Bloquear. ⚠️ = Proponer y confirmar.

## Inicio de Sesión

1. Leer CONTEXTO.md completo
2. **Generar/Actualizar contexto-procesado.md**:
   - Si no existe → generar desde CONTEXTO.md
   - Si existe → comparar hash. Si cambió → regenerar. Si no → saltar.
   - Parsear: extraer solo valores reales (ignorar placeholders)
   - Normalizar: checkboxes → arrays, tablas → key-value
   - Validar: listar campos críticos faltantes en META
3. Leer REVISIONES.md → aplicar pendientes
4. Validación mínima (usar contexto-procesado.md)
5. Generar /ia/ si tienen [PENDIENTE]:
   - Fuente: contexto-procesado.md (NO CONTEXTO.md)
   - §4 tiene valores → usar. §4 vacía → proponer paleta
   - Pedir confirmación antes de continuar
6. Leer state.md → misión activa
7. Confirmar con humano qué ejecutar

## Fin de Sesión

1. Actualizar state.md (estado, resumen 1-3 líneas, próximos pasos)
2. Misión completada → desbloquear siguiente
3. Revisiones aplicadas → marcar ✅ en REVISIONES.md

## Reglas

- NUNCA inventar info → preguntar
- NUNCA cambiar stack → stack.md es LEY
- NUNCA generar copy sin contexto-procesado.md
- NUNCA releer CONTEXTO.md después de generar contexto-procesado.md
- SIEMPRE usar contexto-procesado.md como fuente para brief/design/copy
- SIEMPRE usar tokens de design.md
- SIEMPRE registrar en state.md
- SIEMPRE revisar REVISIONES.md al inicio
- SIEMPRE una misión a la vez (modo FULL)
