---
name: step-04-calidad
description: Define la seguridad y cómo se cumplen los requisitos no funcionales
nextStepFile: './step-05-aprobar.md'
---

## Objetivo

Completar las secciones 8 y 9: cómo se protege el sistema y cómo se comprueba su calidad.

## SEQUENCE

1. **Seguridad:** definir la identificación, los permisos, la protección de los datos sensibles del modelo y dónde se guardan los secretos. Preferir lo que ya ofrece la tecnología elegida a construirlo.
2. **RNF:** decir cómo se cumple cada uno y con qué prueba o medición se comprueba.
3. **Fallas:** revisar las de la definición y las de los sistemas externos, y comprobar que el diseño responde a cada una.
4. Si algo obliga a cambiar un bloque anterior, corregirlo y mostrar el cambio.
5. Aplicar "Trabajar un bloque" de las reglas de documento.

## SAVE CHECKPOINT

Secciones 8 y 9 y los ADR de este bloque, escritos y confirmados; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
