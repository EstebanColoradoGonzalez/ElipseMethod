---
name: planear-historia
description: Convierte una historia o un bug en un plan de tareas
---

# Planear una historia o un bug

**Goal**: entregar un plan aprobado que se pueda implementar sin improvisar.

**Steps**: preparar → investigar → plan

## PRINCIPIOS

1. Un plan se basa en lo que se leyó, no en lo que se supone.
2. Lo que ya existe se reutiliza; lo nuevo se justifica.
3. El plan más corto que cumple la historia es el mejor.

## RULES

- No escribir ni modificar código en este flujo.
- El plan se escribe en `{plan}` con la plantilla completa desde el paso 2. Un resumen o borrador en otro lugar no lo reemplaza.
- Si un documento está equivocado o incompleto, guardar el avance, anotar en el índice una corrección pendiente para el flujo que lo corrige y detenerse.
- Si una nota de `specification.md` contradice un estándar o el blueprint, se corrige primero ese documento.
- Si el usuario pide algo que la historia no incluye, decirlo. Si no cambia lo que hace el sistema, como un logo o un color, agregarlo como tarea "pedida por el usuario", con su prueba. Si lo cambia, no planearlo: proponer corregir la historia con `detallar-historia` o crear otra con `mapear-historias`, y esperar la elección. Lo que el usuario elija se anota en "Correcciones pendientes" del índice.

## INITIALIZATION

1. Adoptar el agente `../../agents/developer.md`.
2. Aplicar `../../data/output-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{carpeta}` | `{output-folder}/domain/stories/US-NNN-<slug>/` o `{output-folder}/domain/bugs/BUG-NNN-<slug>/` |
| `{plan}` | `{carpeta}/plan.md` |
| `{plantilla}` | `../../templates/story/plan.template.md` |

El estado y los pasos viven en `{carpeta}/index.md`.

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
