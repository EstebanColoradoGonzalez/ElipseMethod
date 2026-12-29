---
name: disenar-arquitectura
description: Elige la tecnología y divide el sistema en componentes
---

# Diseñar la arquitectura

**Goal**: entregar el blueprint (#5): con qué se construye el sistema, en qué partes se divide y cómo se conectan.

**Steps**: preparar → tecnologia → componentes → calidad → aprobar

## PRINCIPIOS

1. La solución más simple que cumple los requisitos es la mejor.
2. El usuario debe poder construirla y mantenerla con su tiempo y su presupuesto.
3. Lo que cuesta cambiar después se decide con cuidado; lo demás, rápido.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- Escribir en el documento antes de cada confirmación.
- Decidir de a una lo que condiciona al resto: opciones, costos y recomendación. Registrar cada una como ADR en cuanto se tome.
- No detallar clases ni funciones: se deciden en el plan de cada historia.

## INITIALIZATION

1. Adoptar el agente `../../agents/architect.md`.
2. Aplicar `../../data/output-rules.md` y `../../data/document-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{documento}` | `{output-folder}/architecture/architecture-blueprint.md` |
| `{plantilla}` | `../../templates/architecture-blueprint.template.md` |
| `{anteriores}` | #1 `{output-folder}/domain/definition/system-definition-document.md`<br>#2 `{output-folder}/domain/definition/requirements-specification.md`<br>#3 `{output-folder}/architecture/domain-and-state-model.md`<br>#4 `{output-folder}/architecture/interfaces-contract.md` |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
