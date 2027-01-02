---
name: step-02-investigar
description: Lee los documentos técnicos y el código que la historia toca
nextStepFile: './step-03-plan.md'
---

## Objetivo

Conocer lo que ya existe y las reglas que aplican, y dejarlo escrito en el plan.

## SEQUENCE

1. **Documentos:** leer el blueprint y los estándares completos; del modelo y el contrato, lo que cita la historia.
2. **Lo aprendido:** leer el cierre de los planes de las historias relacionadas.
3. **Referencia:** buscar en el código algo parecido ya construido. Si hay varios, usar el más reciente. Si no hay, la referencia es el blueprint.
4. **Reutilización:** buscar por concepto, no solo por nombre, lo que las tareas van a necesitar. Mirar también qué necesitarán varias tareas, para crearlo una sola vez. Incluir los skills y scripts del proyecto.
5. **Estándares:** elegir las reglas que esta historia pone en juego. Si el código existente las contradice, se sigue el estándar y se anota.
6. **En un bug:** comprobar en el código la causa que indica `diagnosis.md`. Si no coincide, detenerse e indicar `diagnosticar-bug`.
7. **Equipo:** comprobar qué herramientas y versiones faltan en el equipo, y anotar en los riesgos qué debe instalar el usuario. El plan y los scripts no llevan rutas propias de un equipo: usan variables de entorno o buscan la herramienta.
8. Crear `{plan}` desde `{plantilla}` y completar las secciones 2 y 3.

## SAVE CHECKPOINT

`{plan}` con las secciones 2 y 3; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
