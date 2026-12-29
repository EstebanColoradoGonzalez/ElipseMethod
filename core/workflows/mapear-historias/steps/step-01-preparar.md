---
name: step-01-preparar
description: Detecta el modo y acuerda qué se quiere tener primero
nextStepFile: './step-02-historias.md'
---

## Objetivo

Saber desde dónde se empieza y qué quiere ver funcionando antes el usuario. No divide en historias todavía.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. En modo nuevo, crear `{documento}` desde `{plantilla}`.
3. Contar el recorrido de quien usa el sistema, de principio a fin, y proponer sus etapas como épicas.
4. Preguntar: "¿Qué es lo primero que te gustaría poder usar? ¿Hay algo que te preocupe y convenga probar pronto?"

## SAVE CHECKPOINT

`{documento}` en `borrador`, con las épicas propuestas, y este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar, corregir o revisar:** cargar el step de las secciones pendientes o afectadas; al terminarlas, ir a `./step-04-aprobar.md`.
