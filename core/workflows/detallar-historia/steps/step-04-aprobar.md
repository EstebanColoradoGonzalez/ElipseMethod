---
name: step-04-aprobar
description: Verifica la historia y pide la aprobación del usuario
nextStepFile: null
---

## Objetivo

Dejar la historia lista para planear.

## SEQUENCE

1. Aplicar "Aprobar" de las reglas de documento, con estas diferencias:
   - El estado pasa a `detallada` en `index.md`, con su fecha, y se refleja en el mapa.
   - Se agrega una fila en `changelog.md`.
2. Si fue una corrección y ya existe `plan.md`, avisar que hay que revisarlo en `planear-historia`.
3. En el índice, actualizar la historia en curso.

## SAVE CHECKPOINT

Historia en `detallada`; mapa, `changelog.md` e índice actualizados. Sigue `planear-historia`.

## NEXT

Fin del flujo.
