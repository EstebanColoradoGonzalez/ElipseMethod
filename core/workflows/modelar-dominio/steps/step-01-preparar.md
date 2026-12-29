---
name: step-01-preparar
description: Detecta el modo y acuerda qué entidades tiene el sistema
nextStepFile: './step-02-entidades.md'
---

## Objetivo

Saber desde dónde se empieza y acordar el mapa general de entidades. No define campos todavía.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. En modo nuevo, crear `{documento}` desde `{plantilla}`.
3. Partir de las entidades de la definición y buscar en los requisitos las que falten.
4. Descartar lo que no es una entidad: un simple dato de otra, un cálculo o un valor de un catálogo.
5. Mostrar la lista de entidades y cómo se relacionan, con una línea por cada una, y acordarla con el usuario.

## SAVE CHECKPOINT

`{documento}` en `borrador`, con las entidades acordadas y su propósito, y este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar, corregir o revisar:** cargar el step de las secciones pendientes o afectadas; al terminarlas, ir a `./step-04-aprobar.md`.
