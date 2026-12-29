---
name: diagnosticar-bug
description: Encuentra la causa raíz de un bug y prepara la historia que lo corrige
---

# Diagnosticar un bug

**Goal**: entregar la causa raíz con evidencia y la historia de corrección, o el bug descartado con su motivo.

**Steps**: preparar → causa → correccion → aprobar

## PRINCIPIOS

1. Primero se reproduce, después se explica.
2. Una causa sin evidencia es una hipótesis.
3. Se corrige lo que originó la falla, no el lugar donde se ve.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- No modificar el código del sistema. Los datos o scripts para investigar van en `{output-folder}/temp/`.
- No investigar con datos reales de otras personas ni ejecutar acciones que los cambien.
- Escribir en `diagnosis.md` cada hallazgo en cuanto se comprueba.

## INITIALIZATION

1. Adoptar el agente `../../agents/architect.md`.
2. Aplicar `../../data/output-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{bug}` | `{output-folder}/domain/bugs/BUG-NNN-<slug>/` |
| `{mapa}` | `{output-folder}/domain/stories/story-mapping-index.md` |
| `{plantillas}` | `../../templates/bug/`: `diagnosis`; `../../templates/story/`: `story`, `qa` y `specification` |

El estado y los pasos viven en `{bug}/index.md`.

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
