---
name: detallar-historia
description: Prepara la siguiente historia con sus criterios y casos de prueba
---

# Detallar una historia

**Goal**: entregar una historia (#8) que el Developer pueda planear sin adivinar.

**Steps**: preparar → historia → casos → aprobar

## PRINCIPIOS

1. Se detalla solo la siguiente historia, con lo aprendido en las anteriores.
2. Un criterio describe un resultado que se puede comprobar.
3. Si es difícil de explicar, probablemente es muy grande.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- Escribir en los archivos antes de cada confirmación.
- No decidir tecnología ni cómo se programa. Las indicaciones técnicas del usuario van en `specification.md`.
- Una historia `terminada` no se modifica: si faltaba definición, va una historia nueva en el mapa; si algo falla, es un bug.

## INITIALIZATION

1. Adoptar el agente `../../agents/po.md`.
2. Aplicar `../../data/output-rules.md` y `../../data/document-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{mapa}` | `{output-folder}/domain/stories/story-mapping-index.md` |
| `{historia}` | `{output-folder}/domain/stories/US-NNN-<slug>/` |
| `{documento}` | `{historia}/story.md` y `{historia}/qa.md`; el estado y los pasos viven en `{historia}/index.md` |
| `{plantilla}` | `../../templates/story/`: `index`, `story`, `qa`, `specification` y `changelog` |
| `{anteriores}` | Los documentos #1 a #7, en las rutas del índice |

4. En una historia, los modos se detectan por su estado:

| Situación | Modo |
|-----------|------|
| Solo está en el mapa | nuevo |
| `pendiente`, sin fecha en `detallada` | retomar |
| `pendiente`, con fecha en `detallada` | corregir: seguir la corrección interrumpida |
| `detallada` o `planeada` | corregir: vuelve a `pendiente` y conserva su fecha |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
