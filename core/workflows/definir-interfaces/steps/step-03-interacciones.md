---
name: step-03-interacciones
description: Detalla las interacciones, los errores y los límites
nextStepFile: './step-04-aprobar.md'
---

## Objetivo

Completar las secciones 3, 4 y 5: qué entra, qué sale, qué cambia y qué puede fallar.

## SEQUENCE

1. **Detallar** cada interacción con los datos del modelo de dominio. Si necesita un dato que el modelo no tiene, es un error del modelo: tratarlo como error de un documento anterior.
2. **Errores:** revisar en cada una, si aplica: datos inválidos, algo que no existe, sin permiso, estado que no permite el cambio, repetición y sistema externo que no responde.
3. **Repetición:** en las que crean o cambian algo, preguntar qué pasa si se envían dos veces.
4. **Listas largas:** decidir si la respuesta se entrega por partes, se filtra o se ordena, según el volumen esperado.
5. **Diccionario:** unificar los errores repetidos y escribir mensajes que entienda quien usa el sistema.
6. **Límites de uso:** agregar solo los que justifica un RNF.
7. Aplicar "Trabajar un bloque" de las reglas de documento, mostrando el resumen por módulo.

## SAVE CHECKPOINT

Secciones 3, 4 y 5 escritas y confirmadas; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
