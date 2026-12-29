---
name: step-02-reporte
description: Escribe el reporte y pide la confirmación del usuario
nextStepFile: null
---

## Objetivo

Dejar el bug registrado y listo para diagnosticar.

## SEQUENCE

1. **Crear** `{bug}` con el siguiente número disponible y `index.md`, `report.md` y `changelog.md` desde sus plantillas. El título describe la falla.
2. **Escribir** en `report.md` lo que ya se sabe.
3. **Preguntar solo lo que falta** para reproducirlo: pasos, datos usados, dónde ocurrió y si pasa siempre. Máximo tres preguntas y dos rondas; lo que no se sepa queda como "Sin confirmar".
4. **Evidencia:** guardar las capturas en la carpeta del bug. Quitar claves y datos personales reales antes de guardar textos o registros; si están en una imagen, avisar.
5. **Verificar** los criterios de la plantilla y `checklist.md`.
6. **Mostrar** el reporte y pedir confirmación.
7. Con el sí: escribir la fecha en `reportado`, vaciar `pasos-completados`, agregar una fila en `changelog.md` y poner el bug abierto en el índice.
8. Decir que sigue `diagnosticar-bug` y sugerir un hilo nuevo.

## SAVE CHECKPOINT

Bug en `reportado`, con su fecha; índice actualizado.

## NEXT

Fin del flujo.
