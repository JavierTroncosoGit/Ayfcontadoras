# 🚀 PROMPTS — Copia y Pega

> **Copia el prompt que necesites y pégalo en tu IA.**
> Funciona con Gemini, Claude, ChatGPT o cualquier modelo.

---

## 🟢 Iniciar Proyecto Nuevo

*Usa después de completar CONTEXTO.md.*

```
Lee el archivo .mission_control/ROUTER.md para entender el sistema.
Luego lee .mission_control/usuario/CONTEXTO.md con la información del cliente.
Genera los archivos /ia/brief.md, /ia/design.md y /ia/copy.md
basándote en el contexto que escribí.
Muéstrame un resumen de lo que generaste para que lo apruebe antes de continuar.
```

---

## 🔵 Continuar Sesión

*Usa al retomar en otra sesión o con otro modelo.*

```
Lee .mission_control/ROUTER.md y luego .mission_control/ia/state.md
para saber dónde quedamos. Identifica la misión activa y continúa
desde donde se quedó la última sesión.
Si hay algo en .mission_control/usuario/REVISIONES.md, aplica los cambios primero.
```

---

## 🟡 Pedir Cambios

*Usa después de anotar correcciones en REVISIONES.md.*

```
Lee .mission_control/usuario/REVISIONES.md donde anoté los cambios que quiero.
Actualiza los archivos /ia/ correspondientes y aplica las correcciones
en el código. Muéstrame qué cambiaste.
```

---

## ⚡ Prototipo Rápido

*Para mostrarle algo al cliente rápido (solo Hero).*

```
Lee .mission_control/ROUTER.md y opera en MODO PROTOTIPO.
Necesito solo el scaffolding (M1) y el Hero (M2) funcionando.
No hagas todas las secciones, solo lo necesario para tener
algo visual que mostrar al cliente.
```

---

## 🔧 Hotfix

*Cambio puntual sin tocar el flujo completo.*

```
Lee .mission_control/ROUTER.md y opera en MODO HOTFIX.
Necesito que hagas este cambio puntual:
[DESCRIBE TU CAMBIO AQUÍ]
No cambies nada más, solo esto.
```

---

## ➕ Agregar Sección

*El cliente pidió algo nuevo después de tener secciones hechas.*

```
Lee .mission_control/ROUTER.md y opera en MODO AGREGAR_SECCIÓN.
Necesito agregar una sección de [TIPO DE SECCIÓN] a la landing page.
Sigue el mismo estilo y design system que las secciones existentes.
Actualiza el copy.md y state.md cuando termines.
```
