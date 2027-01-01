---
name: step-02-historias
description: Define las épicas, las historias y las restricciones transversales
nextStepFile: './step-03-orden.md'
---

## Objetivo

Completar las secciones 1, 2 y 4: en qué historias se divide el sistema y qué deben cumplir todas.

## SEQUENCE

1. **Restricciones transversales:** separar los RNF que valen para todas las historias de los que son de una sola.
2. **Dividir** cada épica en historias que atraviesen el sistema completo, desde quien lo usa hasta los datos. Si varias aplicaciones ofrecen la misma función, preguntar antes de dividir si cada historia las abarca todas o solo una, con sus costos.
3. **Partir** las que sean grandes: por pasos del recorrido, por variantes, o el caso simple primero y las excepciones después.
4. **Dependencias:** anotar solo las reales. Si dos historias dependen una de otra, están mal divididas.
5. **Cobertura:** comprobar que cada requisito tiene una historia y cada historia un requisito.
6. Aplicar "Trabajar un bloque" de las reglas de documento, con el resumen por épica.

## SAVE CHECKPOINT

Secciones 1, 2 y 4 escritas y confirmadas; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
