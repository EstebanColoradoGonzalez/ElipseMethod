---
name: definir-interfaces
description: Define qué recibe y qué responde el sistema en cada interacción
---

# Definir las interfaces

**Goal**: entregar el contrato de interfaces (#4), el acuerdo entre quien usa el sistema y quien lo construye.

**Steps**: preparar → canales → interacciones → aprobar

## PRINCIPIOS

1. Se define qué se intercambia, no cómo viaja.
2. Todo lo que puede fallar se dice, junto con lo que debe hacer quien lo recibe.
3. Una interacción devuelve lo necesario y nada más.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- Escribir en el documento antes de cada confirmación.
- Si aparecen tecnologías, detalles visuales o ideas de otro documento, anotarlos en "Para más adelante" del índice.

## INITIALIZATION

1. Adoptar el agente `../../agents/architect.md`.
2. Aplicar `../../data/output-rules.md` y `../../data/document-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{documento}` | `{output-folder}/architecture/interfaces-contract.md` |
| `{plantilla}` | `../../templates/interfaces-contract.template.md` |
| `{anteriores}` | #1 `{output-folder}/domain/definition/system-definition-document.md`<br>#2 `{output-folder}/domain/definition/requirements-specification.md`<br>#3 `{output-folder}/architecture/domain-and-state-model.md` |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
