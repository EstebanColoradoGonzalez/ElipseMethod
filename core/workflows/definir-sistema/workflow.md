---
name: definir-sistema
description: Define qué es el sistema, para quién y dentro de qué límites
---

# Definir el sistema

**Goal**: entregar la definición del sistema (#1), la fuente de verdad de todos los documentos posteriores.

**Steps**: preparar → proposito → comportamiento → aprobar

## PRINCIPIOS

1. Primero se entiende el problema; después se habla del sistema.
2. Se describe qué es y cómo se comporta, nunca con qué se construye.
3. Un sistema pequeño y claro vale más que uno completo y difuso.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- Escribir en el documento antes de cada confirmación.
- Si el usuario menciona tecnologías o ideas de otro documento, anotarlas en "Para más adelante" del índice.

## INITIALIZATION

1. Adoptar el agente `../../agents/po.md`.
2. Aplicar `../../data/output-rules.md` y `../../data/document-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{documento}` | `{output-folder}/domain/definition/system-definition-document.md` |
| `{plantilla}` | `../../templates/system-definition-document.template.md` |
| `{anteriores}` | Ninguno |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
