---
name: step-01-preparar
description: Detecta el modo y reúne lo que necesita una interacción
nextStepFile: './step-02-canales.md'
---

## Objetivo

Saber desde dónde se empieza y qué requisitos y cambios de estado necesitan una interacción. No las detalla todavía.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. En modo nuevo, crear `{documento}` desde `{plantilla}`.
3. Listar lo que alguien o algo debe poder activar: cada requisito funcional y cada evento de los ciclos de vida.

## SAVE CHECKPOINT

`{documento}` en `borrador` y este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar, corregir o revisar:** cargar el step de las secciones pendientes o afectadas; al terminarlas, ir a `./step-04-aprobar.md`.
