---
name: step-02-entidades
description: Define las convenciones, los campos y las relaciones
nextStepFile: './step-03-estados.md'
---

## Objetivo

Completar las secciones 1, 2 y 3: qué información guarda cada entidad y cómo se conectan.

## SEQUENCE

1. **Convenciones:** proponer las de fechas, vacíos y valores exactos, según los datos que maneja el sistema.
2. **Campos:** proponer los de cada entidad a partir de los requisitos. Un campo que ninguno necesita no se agrega.
3. **Límites:** preguntar por los que no se deducen: máximos, valores que no se repiten, qué puede quedar vacío.
4. **Datos privados:** señalar los campos personales o sensibles en su comentario.
5. **Relaciones:** definir la cardinalidad y preguntar qué pasa con lo relacionado al eliminar.
6. **Reglas:** asignar cada REG sobre datos a la entidad que la hace cumplir.
7. Aplicar "Trabajar un bloque" de las reglas de documento. Si hay más de cinco entidades, mostrarlas en grupos.

## SAVE CHECKPOINT

Secciones 1, 2 y 3 escritas y confirmadas; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
