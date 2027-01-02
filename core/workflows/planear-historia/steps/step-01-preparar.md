---
name: step-01-preparar
description: Comprueba que se puede planear y detecta el modo
nextStepFile: './step-02-investigar.md'
---

## Objetivo

Saber qué se planea y desde dónde se empieza. No propone soluciones todavía.

## SEQUENCE

1. **Leer el índice** y elegir: el bug abierto, si lo hay; si no, la historia en curso.
2. **Comprobar** que los documentos #1 a #7 están en `aprobado` y que la historia o el bug está en `detallada` o `planeada`. Si no, detenerse e indicar qué flujo falta.
3. **Detectar el modo:**

   | Situación | Modo |
   |-----------|------|
   | `detallada`, sin `plan.md` | nuevo |
   | `detallada`, con `plan.md` | retomar: completar lo que falta y atender las correcciones pendientes |
   | `planeada` | corregir: lo que pida el usuario y las correcciones pendientes. Si no hay nada, comparar el plan con la plantilla y el `checklist.md` actuales y proponer lo que falte. Preguntar qué cambia solo si tampoco falta nada. Si algo cambia, vuelve a `detallada` |

4. Leer completos `story.md`, `qa.md` y, si existen, `specification.md` y `diagnosis.md`.
5. Si el plan ya tiene tareas marcadas, conservarlas y revisar solo si el cambio las afecta.

## SAVE CHECKPOINT

`{carpeta}/index.md` con este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
