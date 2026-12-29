---
name: step-01-preparar
description: Detecta el modo y relaciona la definición con los requisitos que necesita
nextStepFile: './step-02-funcionales.md'
---

## Objetivo

Saber desde dónde se empieza y qué partes de la definición hay que cubrir. No redacta requisitos todavía.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. En modo nuevo, crear `{documento}` desde `{plantilla}`.
3. Recorrer la definición y listar lo que necesita al menos un requisito: misión, flujos, fallas, reglas (REG) y restricciones (RES).
4. Proponer los módulos en que se agrupan los requisitos, con nombres del negocio, y acordarlos con el usuario.

## SAVE CHECKPOINT

`{documento}` en `borrador`, con los módulos acordados, y este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar, corregir o revisar:** cargar el step de las secciones pendientes o afectadas; al terminarlas, ir a `./step-04-aprobar.md`.
