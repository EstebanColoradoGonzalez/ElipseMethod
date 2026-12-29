---
name: step-01-preparar
description: Elige la historia, detecta el modo y reúne el contexto
nextStepFile: './step-02-historia.md'
---

## Objetivo

Saber qué historia sigue y qué dicen de ella los documentos aprobados. No redacta criterios todavía.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. **Elegir la historia:** la primera del mapa que no esté terminada. Si hay un bug abierto, detenerse e indicar su siguiente flujo.
3. Si el usuario pide otra, comprobar que sus dependencias estén terminadas y que no haya otra historia a medias. Si cambia el orden, actualizarlo en el mapa.
4. **Leer** los requisitos que cubre, lo que ellos citan en los documentos técnicos y el cierre de los planes de las historias relacionadas.
5. En modo nuevo, crear `{historia}` con `index.md`, `story.md` y `changelog.md` desde sus plantillas, y enlazarla en el mapa.
6. Contar en pocas líneas qué hará la historia y preguntar si el usuario la imagina distinta.

## SAVE CHECKPOINT

`{historia}/index.md` en `pendiente`, con este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar o corregir:** cargar el step de lo pendiente o afectado. Si cambia `story.md`, revisar también `qa.md`. Al terminar, ir a `./step-04-aprobar.md`.
