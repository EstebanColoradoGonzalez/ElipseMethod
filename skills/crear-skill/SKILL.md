---
name: crear-skill
description: "Crea, cambia o quita un skill propio del proyecto. Usar cuando el usuario pida un skill, o quiera que el agente recuerde cómo hacer una tarea que se repite, como ejecutar el sistema, cargar el programa en una placa o publicar una versión."
---

# Crear un skill del proyecto

Un skill explica al agente cómo hacer una tarea que se repite. Los del usuario van a Git y su nombre nunca empieza por `elipse-`.

## Antes de crear

1. Entender la tarea: cuándo se hace, qué pasos tiene, qué suele fallar y cómo se sabe que salió bien. Preguntar solo lo que no esté en el proyecto.
2. Comprobar que hace falta:
   - Si es una regla del código, va en los estándares.
   - Si el agente debe saberlo siempre, va en "Reglas propias" de `AGENTS.md`.
   - Si ya hay un skill parecido, proponer ampliarlo.
3. Si depende de una herramienta, una librería o una placa, consultar su documentación oficial en la versión que usa el proyecto.

## Escribir

1. Mostrar el nombre, la descripción y los pasos, y pedir confirmación.
2. Crear la carpeta con un `SKILL.md`:
   - **`name`:** igual a la carpeta, en minúsculas y con guiones.
   - **`description`:** qué hace y cuándo usarlo, con las palabras que diría el usuario. De ella depende que se active.
   - **Contenido:** pasos concretos, comandos exactos, errores conocidos y cómo comprobar el resultado. Lo largo va en archivos aparte.
3. No escribir contraseñas, claves ni datos personales.

## Dónde va

Ver los anfitriones instalados en `.elipse/metodo-elipse.lock`:

| Anfitriones | Contenido | Archivo corto |
|---|---|---|
| Claude Code | `.claude/skills/<nombre>/` | No hace falta |
| Copilot | `.github/skills/<nombre>/` | No hace falta |
| Los dos | `.claude/skills/<nombre>/` | `.github/skills/<nombre>/SKILL.md` |

El archivo corto lleva el mismo `name` y la misma `description`, y una sola instrucción: leer completo `.claude/skills/<nombre>/SKILL.md` y seguirlo.

## Comprobar y registrar

1. Usar el skill con un caso real y corregir lo que falle. Si no se puede probar ahora, decirlo.
2. Anotarlo en "Skills del proyecto" de `AGENTS.md`: nombre y cuándo usarlo.
3. Si Git ignora esas carpetas, avisar al usuario: el skill no se guardaría en el repositorio.

Al cambiar un skill, revisar también el archivo corto y la tabla. Al quitarlo, pedir confirmación y borrar los tres.
