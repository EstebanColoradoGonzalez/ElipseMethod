---
name: step-03-estados
description: Define los catálogos, los ciclos de vida y los datos iniciales
nextStepFile: './step-04-aprobar.md'
---

## Objetivo

Completar las secciones 4, 5 y 6: qué valores son posibles, cómo cambia cada entidad y cuánto se conserva.

## SEQUENCE

1. **Encontrar los estados:** revisar qué entidades se comportan distinto según el momento. Si ninguna lo hace, no forzarlo.
2. **Transiciones:** recorrer la vida de cada una, desde que se crea hasta que termina, con el evento y la condición de cada cambio.
3. **Casos difíciles:** preguntar qué pasa si algo se cancela, se repite o queda a medias.
4. **Catálogos:** definir los conjuntos cerrados de valores, incluidos los estados.
5. **Datos iniciales y retención:** preguntar qué debe existir antes del primer uso, cuánto se espera guardar y por cuánto tiempo.
6. Aplicar "Trabajar un bloque" de las reglas de documento.

## SAVE CHECKPOINT

Secciones 4, 5 y 6 escritas y confirmadas; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
