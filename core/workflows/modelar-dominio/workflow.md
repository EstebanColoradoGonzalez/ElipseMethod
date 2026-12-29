---
name: modelar-dominio
description: Define la información del sistema, sus relaciones y sus estados
---

# Modelar el dominio

**Goal**: entregar el modelo de dominio y estado (#3), del que parten el contrato de interfaces y el diseño técnico.

**Steps**: preparar → entidades → estados → aprobar

## PRINCIPIOS

1. Se modela el negocio, no la base de datos.
2. Una entidad existe porque un requisito la necesita.
3. Un estado que no se puede alcanzar, o del que no se puede salir, es un error de diseño.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- Escribir en el documento antes de cada confirmación.
- Si aparecen tecnologías o ideas de otro documento, anotarlas en "Para más adelante" del índice.

## INITIALIZATION

1. Adoptar el agente `../../agents/architect.md`.
2. Aplicar `../../data/output-rules.md` y `../../data/document-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{documento}` | `{output-folder}/architecture/domain-and-state-model.md` |
| `{plantilla}` | `../../templates/domain-and-state-model.template.md` |
| `{anteriores}` | #1 `{output-folder}/domain/definition/system-definition-document.md`<br>#2 `{output-folder}/domain/definition/requirements-specification.md` |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
