---
id: {{US-NNN}}
titulo: {{titulo}}
epica: {{EPIC-NN}}
estado: pendiente
actualizado: {{fecha}}
detallada:
planeada:
terminada:
pasos-completados: []
---

<!--
ENTRADAS
- Mapa de historias (#7), aprobado.

CRITERIOS
- El ID, el título y la épica coinciden con el mapa.
- El estado es pendiente, detallada, planeada o terminada, y el mapa lo refleja.
- Cada fecha es la del sí del usuario; terminada exige además el cierre en verde.
- Los pasos completados son los del flujo en curso; se vacían al cerrar cada flujo.
- Solo se enlazan archivos que existen.
- Los comentarios de esta plantilla no pasan al documento.
-->

# {{US-NNN}}: {{titulo}}

> Una historia es una unidad de valor. Solo se construye lo que describen sus criterios de aceptación.

| Archivo | Contenido |
|---------|-----------|
| [story.md](./story.md) | Narrativa, alcance, criterios y dependencias |
| [qa.md](./qa.md) | Casos y datos de prueba |
| [changelog.md](./changelog.md) | Registro de cambios |

<!-- Agregar specification.md y plan.md cuando existan. -->

Volver al [mapa de historias](../story-mapping-index.md).
