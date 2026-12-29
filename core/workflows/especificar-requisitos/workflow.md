---
name: especificar-requisitos
description: Convierte la definición del sistema en requisitos que se pueden comprobar
---

# Especificar los requisitos

**Goal**: entregar la especificación de requisitos (#2), de la que salen el diseño y las historias.

**Steps**: preparar → funcionales → calidad → aprobar

## PRINCIPIOS

1. Todo requisito sale de la definición; si no tiene origen, sobra o falta algo en ella.
2. Un requisito dice qué debe lograrse, nunca cómo.
3. Lo esencial es lo mínimo para cumplir la misión; lo demás puede esperar.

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
| `{documento}` | `{output-folder}/domain/definition/requirements-specification.md` |
| `{plantilla}` | `../../templates/requirements-specification.template.md` |
| `{anteriores}` | #1 `{output-folder}/domain/definition/system-definition-document.md` |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
