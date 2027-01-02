---
name: step-02-tecnologia
description: Define el estilo, las tecnologías, los sistemas externos y los contenedores
nextStepFile: './step-03-componentes.md'
---

## Objetivo

Completar las secciones 1 a 4: con qué se construye el sistema y en qué piezas se ejecuta.

## SEQUENCE

1. **Estilo:** proponer el más simple que sirva. Partir de un solo contenedor con código propio y separar solo si un requisito lo exige.
2. **Decisiones principales:** lenguaje y framework, almacenamiento y lugar de ejecución. De a una, con dos o tres opciones reales.
3. **Lo demás** (pruebas, build y librerías principales): proponerlo junto, como consecuencia de lo anterior.
4. **Versiones y costos:** comprobar en la fuente oficial que cada versión tiene soporte, que es compatible con las demás elegidas y que los límites gratuitos siguen vigentes. Si no se puede, registrarlo como duda.
5. **Sistemas externos:** para cada uno, qué pasa cuando falla.
6. **Contenedores y diagrama:** mostrar agentes, contenedores y sistemas externos, con los mismos nombres del texto.
7. Aplicar "Trabajar un bloque" de las reglas de documento. En el resumen, mostrar las versiones principales; si ya hay código, compararlas con las que usa.

## SAVE CHECKPOINT

Secciones 1 a 4 y los ADR de este bloque, escritos y confirmados; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
