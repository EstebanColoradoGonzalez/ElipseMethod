---
name: step-03-plan
description: Define el enfoque y las tareas, y pide la aprobación del usuario
nextStepFile: null
---

## Objetivo

Dejar un plan completo y aprobado.

## SEQUENCE

1. **Enfoque:** describir la solución y sus piezas. Si hay dos caminos con costos distintos, mostrarlos con una recomendación y esperar la elección.
2. **Tareas:** dividir en pasos ordenados y verificables, con sus archivos, los criterios que cubren y sus pruebas. En un bug, la primera es la prueba que reproduce la falla. Si la historia toca varios contenedores con código propio, agrupar las tareas por contenedor: cada grupo termina probado y se puede construir en un hilo aparte. Al recorrido de la aplicación solo va lo que no se puede probar sin ella; crear un recorrido es un grupo aparte.
3. **Primera historia:** incluir la preparación del proyecto y los comandos de los estándares.
4. **Riesgos y dudas:** escribir lo que podría salir mal. Con dudas abiertas, el plan no se aprueba.
5. **Verificar** los criterios de `{plantilla}` y `checklist.md`, y corregir lo que falle.
6. **Presentar** en pocas líneas: enfoque, tareas, lo que se crea nuevo y los riesgos. Pedir la aprobación explícita.
7. Con el sí: pasar el estado a `planeada` con su fecha, vaciar `pasos-completados`, enlazar `plan.md`, agregar una fila en `changelog.md` actualizar el mapa y el índice, y borrar de este las correcciones atendidas.
8. Aplicar "Al terminar" de las reglas comunes.

## SAVE CHECKPOINT

`{plan}` aprobado; historia o bug en `planeada`; mapa e índice actualizados.

## NEXT

Fin del flujo.
