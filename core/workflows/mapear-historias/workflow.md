---
name: mapear-historias
description: Divide los requisitos en historias y las ordena
---

# Mapear las historias

**Goal**: entregar el mapa de historias (#7): en qué partes se construye el sistema y en qué orden.

**Steps**: preparar → historias → orden → aprobar

## PRINCIPIOS

1. Una historia entrega algo que alguien puede usar o comprobar.
2. Primero, un recorrido completo y simple; después, se amplía.
3. Una historia pequeña enseña antes lo que una grande esconde.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- Escribir en el documento antes de cada confirmación.
- No detallar criterios ni crear carpetas de historias: eso es de `detallar-historia`. Lo que el usuario adelante se anota en "Para más adelante" del índice.
- Una historia `terminada` no se modifica. Lo que falte se agrega como historia nueva, con una referencia entre ambas.
- Reflejar el estado de una historia o agregar un bug no es una corrección del mapa.

## INITIALIZATION

1. Adoptar el agente `../../agents/po.md`.
2. Aplicar `../../data/output-rules.md` y `../../data/document-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{documento}` | `{output-folder}/domain/stories/story-mapping-index.md` |
| `{plantilla}` | `../../templates/story-mapping-index.template.md` |
| `{anteriores}` | #1 `{output-folder}/domain/definition/system-definition-document.md`<br>#2 `{output-folder}/domain/definition/requirements-specification.md`<br>#3 `{output-folder}/architecture/domain-and-state-model.md`<br>#4 `{output-folder}/architecture/interfaces-contract.md`<br>#5 `{output-folder}/architecture/architecture-blueprint.md`<br>#6 `{output-folder}/architecture/coding-standards.md` |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
