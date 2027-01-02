---
name: implementar-historia
description: Construye, prueba y revisa una historia o un bug según su plan
---

# Implementar una historia o un bug

**Goal**: entregar la historia funcionando, probada, revisada y aceptada por el usuario.

**Steps**: preparar → construir → revisar → cerrar

## PRINCIPIOS

1. Se construye lo que dice el plan; lo demás se anota.
2. Un resultado que no se vio no existe.
3. Es mejor detenerse a preguntar que avanzar sobre una suposición.

## RULES

- Marcar cada tarea en el plan en cuanto termina y está probada.
- Si el plan necesita un cambio pequeño, hacerlo y anotarlo en "Desviaciones". Si cambia el enfoque, el alcance o las dependencias, detenerse y consultar al usuario.
- Si un documento está equivocado, anotar en el índice una corrección pendiente para el flujo que lo corrige y detenerse. Si el usuario decide seguir, la fila dice antes de qué historia se corrige.
- Si el usuario pide algo que el plan no incluye, no construirlo de inmediato. Si no cambia lo que hace el sistema, agregarlo a `{plan}` como tarea "pedida por el usuario" y construirlo en su turno. Si lo cambia, anotarlo en el índice para `detallar-historia` o `mapear-historias`, según lo que elija el usuario, y seguir con el plan.
- Automatizar lo que se repite en el desarrollo no amplía el alcance: se hace en el step 2, sin tocar el código del sistema.
- No hacer commits ni publicar cambios si el usuario no lo pide.

## INITIALIZATION

1. Adoptar el agente `../../agents/developer.md`.
2. Aplicar `../../data/output-rules.md`.
3. Definir:

| Variable | Valor |
|----------|-------|
| `{carpeta}` | `{output-folder}/domain/stories/US-NNN-<slug>/` o `{output-folder}/domain/bugs/BUG-NNN-<slug>/` |
| `{plan}` | `{carpeta}/plan.md` |
| `{estandares}` | `{output-folder}/architecture/coding-standards.md` |

El estado y los pasos viven en `{carpeta}/index.md`. Los comandos salen de `{estandares}`.

## EXECUTION

Cargar y ejecutar: `./steps/step-01-preparar.md`
