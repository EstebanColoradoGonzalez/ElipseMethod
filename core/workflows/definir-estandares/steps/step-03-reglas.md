---
name: step-03-reglas
description: Define las reglas de nombres, organización, arquitectura y pruebas
nextStepFile: './step-04-aprobar.md'
---

## Objetivo

Completar las secciones 2 a 6: las reglas que las herramientas no aplican solas, o que conviene tener claras.

## SEQUENCE

1. **Nombres y organización:** partir de la convención del lenguaje y agregar solo lo que ella deja abierto.
2. **Arquitectura en el código:** convertir los límites entre componentes del blueprint en reglas de dependencias. Definir cómo se manejan los errores del contrato, el estado y las entradas externas.
3. **Pruebas:** acordar qué se prueba siempre, qué se puede simular y cómo se nombran.
4. **Filtrar:** quitar cada regla que ya aplica una herramienta, que no se puede comprobar o que no evita un problema real.
5. **Ejemplos:** agregarlos solo donde la regla se presta a confusión.
6. Aplicar "Trabajar un bloque" de las reglas de documento.

## SAVE CHECKPOINT

Secciones 2 a 6 escritas y confirmadas; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
