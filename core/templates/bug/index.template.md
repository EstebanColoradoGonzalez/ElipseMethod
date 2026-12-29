---
id: {{BUG-NNN}}
titulo: {{titulo}}
origen: {{US-NNN}}
estado: reportado
actualizado: {{fecha}}
reportado: {{fecha}}
detallada:
planeada:
terminada:
descartado:
pasos-completados: []
---

<!--
ENTRADAS
- El reporte del usuario; después, el resultado de cada flujo.

CRITERIOS
- El título describe la falla, no la solución. Ej.: La partida guardada pierde el inventario.
- El origen es la historia que causó el bug. Queda vacío hasta el diagnóstico; si no hay, dice "ninguno".
- El estado es reportado, detallada, planeada, terminada o descartado. Desde detallada, el mapa lo refleja.
- Cada fecha es la del sí del usuario; la de terminada, la del cierre en verde.
- Los pasos completados son los del flujo en curso; se vacían al cerrar cada flujo.
- Solo se enlazan archivos que existen.
- Los comentarios de esta plantilla no pasan al documento.
-->

# {{BUG-NNN}}: {{titulo}}

> Un bug es algo que no funciona como dicen los documentos aprobados. Se corrige la causa, no el síntoma.

| Archivo | Contenido |
|---------|-----------|
| [report.md](./report.md) | Qué falla y cómo reproducirlo |
| [changelog.md](./changelog.md) | Registro de cambios |

<!-- Agregar diagnosis.md, story.md, qa.md, specification.md y plan.md cuando existan.
     Si se descarta, agregar aquí: **Descartado:** motivo. -->

Volver al [índice del proyecto](../../../index.md).
