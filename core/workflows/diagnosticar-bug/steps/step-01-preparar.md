---
name: step-01-preparar
description: Lee el reporte, detecta el modo y reproduce la falla
nextStepFile: './step-02-causa.md'
---

## Objetivo

Ver la falla con hechos. No explica la causa todavía.

## SEQUENCE

1. **Leer el índice** y el bug abierto. Si no hay, indicar `reportar-bug` y terminar.
2. **Detectar el modo:**

   | Situación | Modo |
   |-----------|------|
   | `reportado`, sin `diagnosis.md` | nuevo |
   | `reportado`, con `diagnosis.md` | retomar: seguir desde lo que falta. Si esperaba la corrección de un documento, comprobar que ya está `aprobado` |
   | `detallada` o `planeada` | corregir: vuelve a `reportado`; revisar solo lo que resultó equivocado |

3. **Leer** el reporte completo, la historia o el requisito que define lo esperado, el cierre de esa historia y los bugs relacionados.
4. Crear `diagnosis.md` desde su plantilla.
5. **Reproducir** la falla con los pasos del reporte y escribir cómo se logró. Si falta un dato, preguntarlo.
6. **Si no se reproduce,** buscar otra evidencia: registros, datos o el recorrido en el código. Decir al usuario qué se probó.

## SAVE CHECKPOINT

`diagnosis.md` con la sección 2; este step en `pasos-completados`.

## NEXT

- **Nuevo:** cargar `{nextStepFile}`.
- **Retomar o corregir:** cargar el step de lo pendiente o equivocado.
