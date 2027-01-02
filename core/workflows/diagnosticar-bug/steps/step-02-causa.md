---
name: step-02-causa
description: Encuentra la causa raíz y decide el resultado del diagnóstico
nextStepFile: './step-03-correccion.md'
---

## Objetivo

Explicar por qué ocurre la falla y qué corresponde hacer.

## SEQUENCE

1. **Seguir el recorrido** desde donde se ve la falla hacia atrás, hasta el punto en que el dato o el comportamiento deja de ser correcto.
2. **Preguntar "por qué"** en cada punto y anotar la evidencia. Lo que no la tenga va a "Dudas abiertas".
3. **Comprobar la causa:** debe explicar todos los síntomas. Si es posible, mostrar que sin ella la falla no ocurre.
4. **Alcance:** buscar la misma causa en otras partes, los datos que ya se dañaron y los documentos equivocados.
5. **Origen:** identificar qué historia la introdujo y por qué no se detectó.
6. **Resultado:** elegir uno de los cuatro de la plantilla.
7. **Mostrar** la causa, la evidencia y el resultado en pocas líneas, y pedir confirmación.

## SAVE CHECKPOINT

`diagnosis.md` con las secciones 1, 3 y 4, confirmadas; este step en `pasos-completados`.

## NEXT

- **Error de código:** cargar `{nextStepFile}`.
- **Error en un documento:** anotar en el índice una corrección pendiente para `ahora`, dirigida al flujo que lo corrige, detenerse y decir que, al aprobarse, se retome `diagnosticar-bug`. Si el documento ya se corrigió, cargar `{nextStepFile}`.
- **Funcionalidad nueva o no es un error:** cargar `./step-04-aprobar.md`.
