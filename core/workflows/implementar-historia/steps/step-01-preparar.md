---
name: step-01-preparar
description: Comprueba que se puede implementar y fija el punto de partida
nextStepFile: './step-02-construir.md'
---

## Objetivo

Empezar desde un punto conocido. No escribe código todavía.

## SEQUENCE

1. **Leer el índice** y elegir: el bug abierto, si lo hay; si no, la historia en curso.
2. **Comprobar** que está en `planeada` y que los documentos #1 a #7 están en `aprobado`. Si no, detenerse e indicar qué flujo falta.
3. **Leer** completos `{plan}`, `story.md`, `qa.md`, `{estandares}` y, si existen, `specification.md` y `diagnosis.md`. Ver también qué skills tiene el proyecto y usar sus scripts en vez de repetir esos pasos a mano.
4. **Punto de partida:** revisar si hay cambios sin guardar en el control de versiones. Si no son de esta historia, avisar y acordar qué hacer con ellos antes de seguir.
5. **Comprobar que todo funciona:** si ya hay código, ejecutar las pruebas. Si algo falla antes de empezar, avisar y esperar indicaciones.
6. **Si se retoma:** comprobar que lo marcado en el plan existe y funciona, y seguir desde la primera tarea sin marcar.

## SAVE CHECKPOINT

`{carpeta}/index.md` con este step en `pasos-completados`.

## NEXT

- **Con tareas pendientes:** cargar `{nextStepFile}`.
- **Con todas marcadas:** cargar el primer step que no esté en `pasos-completados`.
