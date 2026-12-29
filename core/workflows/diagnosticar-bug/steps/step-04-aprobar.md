---
name: step-04-aprobar
description: Verifica el diagnóstico y pide la aprobación del usuario
nextStepFile: null
---

## Objetivo

Dejar el bug listo para planear, o descartado con su motivo.

## SEQUENCE

1. **Verificar** los criterios de las plantillas y `checklist.md`. Con dudas abiertas no se aprueba.
2. **Mostrar** el resultado y pedir la aprobación explícita.
3. **Si hay corrección,** con el sí:
   - pasar el estado a `detallada`, con su fecha, y escribir la historia de origen;
   - agregar el bug a la épica de estabilización del mapa, y crearla si no existe;
   - agregar en el `changelog.md` de la historia de origen una fila con el enlace al bug.
4. **Si se descarta,** con el sí:
   - escribir "No aplica" y el motivo en las secciones 4 y 5 de `diagnosis.md`;
   - pasar el estado a `descartado`, con su fecha y su motivo;
   - si era funcionalidad nueva, anotarla en el índice para `especificar-requisitos`.
5. Vaciar `pasos-completados`, enlazar los archivos nuevos, agregar una fila en el `changelog.md` del bug y actualizar el índice.
6. Decir qué sigue y sugerir un hilo nuevo: `planear-historia` si hay corrección; si no, lo que indique el índice.

## SAVE CHECKPOINT

Bug en `detallada` o `descartado`; mapa, historia de origen e índice actualizados.

## NEXT

Fin del flujo.
