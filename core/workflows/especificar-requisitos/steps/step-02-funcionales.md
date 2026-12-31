---
name: step-02-funcionales
description: Define qué debe poder hacer el sistema
nextStepFile: './step-03-calidad.md'
---

## Objetivo

Completar la sección 1: las capacidades del sistema, con su origen y su prioridad.

## SEQUENCE

1. **Redactar** los requisitos de cada módulo a partir de la definición. Si uno reúne dos capacidades, separarlo.
2. **Buscar vacíos:** qué pasa con los datos al crearlos, consultarlos, cambiarlos y eliminarlos; qué hace cada agente; cómo se responde a cada falla y cómo se vuelve después a la normalidad. Si algo debe ser único, preguntar qué pasa cuando aparece un segundo.
3. **Comprobar las fronteras:** si algo queda fuera del sistema, decirlo. El usuario decide si se descarta o si se corrige la definición.
4. **Priorizar:** proponer como `esencial` solo aquello sin lo cual no se cumple la misión, y pedir al usuario que lo ajuste.
5. Aplicar "Trabajar un bloque" de las reglas de documento, con el resumen agrupado por módulo.

## SAVE CHECKPOINT

Sección 1 escrita y confirmada; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
