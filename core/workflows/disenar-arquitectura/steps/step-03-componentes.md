---
name: step-03-componentes
description: Define los componentes, las interacciones, los datos y la estructura del código
nextStepFile: './step-04-calidad.md'
---

## Objetivo

Completar las secciones 5, 6, 7 y 10: en qué partes se divide el código y quién hace cada cosa.

## SEQUENCE

1. **Componentes:** dividir por responsabilidad del negocio. Asignar cada requisito funcional a uno y revisar que no haya dependencias circulares.
2. **Interacciones:** dar forma técnica a cada INT, con su éxito y sus errores.
3. **Datos:** decidir cómo se guarda cada entidad y dónde se hacen cumplir sus reglas.
4. **Estructura del código:** proponer las carpetas principales y a qué componente corresponde cada una.
5. **Prueba del diseño:** seguir una interacción de principio a fin por los componentes. Si alguno no aporta nada, quitarlo.
6. Aplicar "Trabajar un bloque" de las reglas de documento.

## SAVE CHECKPOINT

Secciones 5, 6, 7 y 10 y los ADR de este bloque, escritos y confirmados; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
