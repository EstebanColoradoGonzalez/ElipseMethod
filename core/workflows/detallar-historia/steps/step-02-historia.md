---
name: step-02-historia
description: Define la narrativa, el alcance, los criterios y las dependencias
nextStepFile: './step-03-casos.md'
---

## Objetivo

Completar `story.md`: qué se construye, qué no y cómo se sabe que funciona.

## SEQUENCE

1. **Narrativa y alcance:** proponerlos desde el mapa y los requisitos. Decir qué queda fuera, y en qué historia va si ya se sabe.
2. **Criterios:** escribir el camino principal; después, los fallos y los casos extremos.
3. **Buscar vacíos:** quién puede hacerlo, qué datos se aceptan, qué ve la persona en cada caso y qué pasa si algo externo falla. Preguntar solo lo que no está en los documentos.
4. **Interfaz:** si la hay, acordar dónde está, qué muestra y sus estados. Ofrecer un boceto simple en texto si ayuda a decidir.
5. **Dependencias técnicas:** citar los ID aprobados. Si falta alguno, es un error de un documento anterior.
6. **Tamaño:** si tiene más de ocho criterios o varios recorridos distintos, proponer dividirla. Con el sí del usuario, las nuevas toman los números que le siguen y se corren los de las posteriores pendientes. Actualizar el mapa, sus dependencias, el índice y los documentos que las citen. Una historia con carpeta nunca cambia de número, y cambiar números no cambia el estado de ninguna.
7. **Notas técnicas:** si el usuario da indicaciones para construirla, guardarlas en `specification.md`.
8. Aplicar "Trabajar un bloque" de las reglas de documento.

## SAVE CHECKPOINT

`story.md` escrito y confirmado; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
