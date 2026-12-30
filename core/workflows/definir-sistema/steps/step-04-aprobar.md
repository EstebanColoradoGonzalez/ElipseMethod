---
name: step-04-aprobar
description: Verifica la definición y pide la aprobación del usuario
nextStepFile: null
---

## Objetivo

Dejar la definición aprobada y el índice al día.

## SEQUENCE

1. Escribir la frase que resume el sistema, al inicio del documento.
2. Aplicar "Aprobar" de las reglas de documento.
3. Si existe `{project-root}/AGENTS.md`, poner esa misma frase en su descripción.

## SAVE CHECKPOINT

`{documento}` en `aprobado` y el índice actualizado. Sigue `especificar-requisitos`.

## NEXT

Fin del flujo.
