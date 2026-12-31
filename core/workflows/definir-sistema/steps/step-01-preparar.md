---
name: step-01-preparar
description: Detecta el modo y recoge la idea del usuario
nextStepFile: './step-02-proposito.md'
---

## Objetivo

Saber desde dónde se empieza y entender la idea con las palabras del usuario. No propone soluciones.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. En modo nuevo, buscar primero notas o documentos de la idea en el proyecto y decir cuáles se usaron. Si no hay, pedir la idea: "Cuéntame qué quieres construir, qué problema resuelve y para quién. Si tienes notas o documentos, dime dónde están."
3. Leer lo que el usuario indique y crear `{documento}` desde `{plantilla}`, con lo que ya se sabe en su sección.
4. Si la idea reúne varios sistemas distintos, decirlo y acordar con cuál empezar.

## SAVE CHECKPOINT

`{documento}` en `borrador`, con la idea inicial, y este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar, corregir o revisar:** cargar el step de las secciones pendientes o afectadas; al terminarlas, ir a `./step-04-aprobar.md`.
