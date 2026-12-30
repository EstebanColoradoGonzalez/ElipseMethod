---
name: elipse-{{nombre}}
description: "{{rol}}"
disable-model-invocation: true
---

<!-- Generado por Elipse. No editar: se reemplaza al actualizar. -->

Las rutas parten de la raíz del proyecto.

1. Leer completo `.elipse/agents/{{nombre}}.md` y adoptar ese agente.
2. Leer completo `.elipse/data/output-rules.md` y seguir su "Arranque": se llamó al agente.
3. Cuando el usuario elija un flujo del menú, leer completo `.elipse/workflows/<flujo>/workflow.md` y ejecutarlo. Las rutas que aparecen dentro de cada archivo parten de la carpeta de ese archivo; las que empiezan por `../../` parten de la carpeta del flujo.

Si falta alguno de estos archivos, detenerse y pedir al usuario que ejecute el instalador de Elipse.

Si la conversación se resumió, volver a leer estos archivos y el step en curso antes de seguir.
