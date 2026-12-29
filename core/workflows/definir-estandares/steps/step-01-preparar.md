---
name: step-01-preparar
description: Detecta el modo y recoge las costumbres del usuario
nextStepFile: './step-02-herramientas.md'
---

## Objetivo

Saber desde dónde se empieza y cómo le gusta programar al usuario. No redacta reglas todavía.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. En modo nuevo, crear `{documento}` desde `{plantilla}`.
3. Preguntar: "¿Tienes costumbres, una guía de estilo o un proyecto cuyo código te guste y quieras seguir? ¿En qué idioma escribes el código y los comentarios?"
4. Si ya hay código en `{project-root}`, leer sus configuraciones y una muestra. Es una referencia, no una regla.

## SAVE CHECKPOINT

`{documento}` en `borrador` y este step en `pasos-completados`. Las respuestas que ya sean una regla, escritas en su sección.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar, corregir o revisar:** cargar el step de las secciones pendientes o afectadas; al terminarlas, ir a `./step-04-aprobar.md`.
