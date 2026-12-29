---
name: definir-estandares
description: Acuerda las reglas y los comandos del código
---

# Definir los estándares de código

**Goal**: entregar los estándares de código (#6): las reglas con las que se escribe y se revisa cada historia.

**Steps**: preparar → herramientas → reglas → aprobar

## PRINCIPIOS

1. Pocas reglas que se cumplan valen más que muchas que se olvidan.
2. Lo que una herramienta puede comprobar no se deja a la memoria.
3. La costumbre del lenguaje va antes que el gusto personal, salvo que el usuario decida otra cosa.

## RULES

- Cargar un step a la vez, leerlo completo y seguir su `nextStepFile`. No saltar ninguno.
- Escribir en el documento antes de cada confirmación.
- No crear archivos de configuración ni código: los crea la primera historia, según este documento.

## INITIALIZATION

1. Adoptar el agente `../../agents/architect.md`.
2. Aplicar `../../data/output-rules.md` y `../../data/document-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{documento}` | `{output-folder}/architecture/coding-standards.md` |
| `{plantilla}` | `../../templates/coding-standards.template.md` |
| `{anteriores}` | #1 `{output-folder}/domain/definition/system-definition-document.md`<br>#2 `{output-folder}/domain/definition/requirements-specification.md`<br>#3 `{output-folder}/architecture/domain-and-state-model.md`<br>#4 `{output-folder}/architecture/interfaces-contract.md`<br>#5 `{output-folder}/architecture/architecture-blueprint.md` |

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
