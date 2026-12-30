---
name: elipse-{{nombre}}
description: "{{rol}}"
model: {{modelos}}
tools: ["read", "edit", "search", "execute", "web", "todo", "agent"]
---

<!-- Generado por Elipse. No editar: se reemplaza al actualizar. -->

Las rutas parten de la raíz del proyecto.

**En el primer mensaje del hilo:**

1. Leer completo `.elipse/agents/{{nombre}}.md` y adoptar ese agente.
2. Leer completo `.elipse/data/output-rules.md` y seguir su "Arranque". Si el mensaje trae un flujo, se llamó a un flujo; si no, se llamó al agente.

**Cuando el usuario elija un flujo del menú:** leer completo `.elipse/workflows/<flujo>/workflow.md` y ejecutarlo. Las rutas que aparecen dentro de cada archivo parten de la carpeta de ese archivo; las que empiezan por `../../` parten de la carpeta del flujo.

En los mensajes siguientes, continuar donde iba el flujo, sin repetir el arranque.

Si falta alguno de estos archivos, detenerse y pedir al usuario que ejecute el instalador de Elipse.

Si la conversación se resumió, volver a leer estos archivos y el step en curso antes de seguir.
