---
name: step-01-preparar
description: Comprueba si se puede abrir un bug y recoge lo que pasó
nextStepFile: './step-02-reporte.md'
---

## Objetivo

Entender qué falla y comprobar que corresponde abrir un bug nuevo.

## SEQUENCE

1. **Leer el índice.** Si hay un bug abierto:
   - si su reporte está sin terminar, retomarlo;
   - si no, detenerse, decir cuál es y qué flujo sigue. Terminarlo antes de reportar otro.
2. Si el usuario no lo ha contado, preguntar: "¿Qué hiciste, qué pasó y qué esperabas que pasara? Si tienes una captura o un mensaje de error, compártelo."
3. Si describe varias fallas, acordar cuál se reporta primero y anotar las demás en "Para más adelante" del índice, dirigidas a `reportar-bug`.
4. **Buscar lo esperado** en las historias terminadas y los requisitos:
   - si algún criterio o requisito lo define, seguir;
   - si nada lo define, decirlo y preguntar: puede ser funcionalidad nueva. Si el usuario está de acuerdo, anotarlo para `especificar-requisitos` y terminar sin abrir el bug.
5. **Buscar parecidos** en `{bugs}`. Si uno `terminada` volvió a aparecer, se abre un bug nuevo que lo cita.

## SAVE CHECKPOINT

Nada escrito si no corresponde abrir un bug. Si corresponde, seguir de inmediato al siguiente step.

## NEXT

Cargar: `{nextStepFile}`
