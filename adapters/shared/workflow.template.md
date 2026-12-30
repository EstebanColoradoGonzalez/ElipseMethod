---
name: elipse-{{nombre}}
description: "{{descripcion}}"
disable-model-invocation: true
---

<!-- Generado por Elipse. No editar: se reemplaza al actualizar. -->

Las rutas parten de la raíz del proyecto.

1. Leer completo `.elipse/data/output-rules.md` y seguir su "Arranque": se llamó a un flujo.
2. Leer completo `.elipse/workflows/{{nombre}}/workflow.md` y ejecutarlo. Las rutas que aparecen dentro de cada archivo parten de la carpeta de ese archivo; las que empiezan por `../../` parten de la carpeta del flujo.

Si el usuario agregó algo al comando, como `US-003`, `BUG-001` o una indicación, usarlo como punto de partida. El flujo hace igual todas sus comprobaciones.

Si falta alguno de estos archivos, detenerse y pedir al usuario que ejecute el instalador de Elipse.

Si la conversación se resumió, volver a leer estos archivos y el step en curso antes de seguir.
