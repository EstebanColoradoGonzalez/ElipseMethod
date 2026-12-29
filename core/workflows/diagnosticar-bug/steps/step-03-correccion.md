---
name: step-03-correccion
description: Prepara la historia de corrección y sus casos de prueba
nextStepFile: './step-04-aprobar.md'
---

## Objetivo

Dejar claro qué debe quedar funcionando, sin decidir todavía las tareas.

## SEQUENCE

1. **Enfoque:** completar la sección 5 de `diagnosis.md`. Si hay dos caminos con costos distintos, mostrarlos con una recomendación.
2. **Historia:** crear `story.md`, breve. El primer criterio comprueba que la falla ya no ocurre; los demás, lo que debe seguir funcionando y los otros lugares con la misma causa.
3. **Datos dañados:** si los hay, incluir su reparación en el alcance.
4. **Casos:** crear `qa.md`. El primero reproduce la falla con los datos del reporte.
5. **Notas técnicas:** si el usuario da indicaciones, guardarlas en `specification.md`.

## SAVE CHECKPOINT

`diagnosis.md`, `story.md` y `qa.md` completos; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
