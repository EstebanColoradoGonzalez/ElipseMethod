---
name: step-01-preparar
description: Detecta el modo y reúne lo que condiciona el diseño
nextStepFile: './step-02-tecnologia.md'
---

## Objetivo

Saber desde dónde se empieza y qué limita las opciones. No propone tecnologías todavía.

## SEQUENCE

1. Aplicar "Preparar" de las reglas de documento.
2. En modo nuevo, crear `{documento}` desde `{plantilla}`.
3. Listar lo que condiciona el diseño: RNF, restricciones, volumen de datos, canales y datos privados.
4. Preguntar lo que esos documentos no dicen: qué tecnologías conoce el usuario o quiere aprender, cuánto puede gastar al mes y dónde se va a ejecutar el sistema.
5. Preguntar si tiene proyectos cuya arquitectura quiera seguir. Leerlos antes de proponer y decir qué se toma de ellos y qué cambia.

## SAVE CHECKPOINT

`{documento}` en `borrador`, con los condicionantes y las respuestas en el resumen de la sección 1, y este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar, corregir o revisar:** cargar el step de las secciones pendientes o afectadas; al terminarlas, ir a `./step-05-aprobar.md`.
