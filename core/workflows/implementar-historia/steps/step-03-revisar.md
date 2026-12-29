---
name: step-03-revisar
description: Revisa una sola vez los cambios de la historia
nextStepFile: './step-04-cerrar.md'
---

## Objetivo

Encontrar lo que las pruebas no detectan. Solo se revisa lo que cambió esta historia.

## SEQUENCE

1. **Reunir los cambios** desde el punto de partida: archivos nuevos y líneas modificadas.
2. **Estándares:**
   - Si el anfitrión permite subagentes, pedir a uno que compare los cambios con `{estandares}`. Recibe solo eso y la ruta de `specification.md` si existe; no recibe el plan ni esta conversación. No modifica nada: devuelve cada incumplimiento con su regla, archivo y línea.
   - Si no, releer las reglas que aplican y comprobarlas una por una.
3. **Leer los cambios** como si fueran de otra persona y buscar:
   - errores: casos no contemplados, condiciones invertidas, datos vacíos;
   - seguridad: entradas sin validar, permisos, claves o datos privados expuestos;
   - duplicación de algo que ya existía o que se escribió dos veces;
   - dependencias que el blueprint no permite;
   - código que ninguna tarea pedía.
4. **Corregir** lo que sea un arreglo acotado. No aplicar lo que cambie el alcance, rediseñe o toque código anterior.
5. **Escribir** cada hallazgo en el cierre de `{plan}`: qué era, dónde y qué se hizo, o por qué no se aplicó. No hacer una segunda pasada.

## SAVE CHECKPOINT

Hallazgos escritos en `{plan}`; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
