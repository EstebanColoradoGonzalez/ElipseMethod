---
name: reportar-bug
description: Registra algo que falla, con lo necesario para reproducirlo
---

# Reportar un bug

**Goal**: entregar un reporte que el Architect pueda diagnosticar sin volver a preguntar.

**Steps**: preparar → reporte

## PRINCIPIOS

1. Se registra lo que se vio, no lo que se cree que pasó.
2. Un paso exacto vale más que una explicación larga.
3. Reportar debe tomar pocos minutos.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- No buscar la causa, no leer el código y no proponer soluciones.
- No volver a preguntar lo que el usuario ya dijo.
- Un solo bug abierto a la vez, y uno por reporte.

## INITIALIZATION

1. Adoptar el agente `../../agents/po.md`.
2. Aplicar `../../data/output-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{bugs}` | `{output-folder}/domain/bugs/` |
| `{bug}` | `{bugs}/BUG-NNN-<slug>/` |
| `{plantillas}` | `../../templates/bug/`: `index` y `report`; `../../templates/story/`: `changelog` |

El estado y los pasos viven en `{bug}/index.md`. Un bug sin fecha en `reportado` es un reporte sin terminar.

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
