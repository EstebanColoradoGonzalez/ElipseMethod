# Instalar Elipse en un proyecto

## Qué necesitas

- [Node](https://nodejs.org) 18 o superior.
- Una copia de este repositorio en tu equipo.
- Claude Code, GitHub Copilot en Visual Studio Code, o los dos.

## Instalar

Desde la carpeta de tu proyecto:

```
node <ruta-de-Elipse>/install/install.mjs
```

Responde las preguntas y confirma. Después:

- **Claude Code:** escribe `/elipse-po`. Si no aparece, abre una sesión nueva.
- **Copilot:** elige `elipse-po` en el selector de agentes y escribe un mensaje, por ejemplo "hola".

El agente te saluda, muestra su menú y dice qué flujo sigue. También puedes llamar directamente a un flujo, como `/elipse-definir-sistema`.

## Qué queda en tu proyecto

| Qué | Para qué | Va a Git |
|-----|----------|----------|
| `.elipse/` | El método, los skills, la configuración y el registro de la instalación | No |
| `.claude/skills/elipse-*`, `.github/agents/elipse-*`, `.github/skills/elipse-*` | Los comandos y agentes que ves en cada anfitrión | No |
| `elipse.code-workspace` | Abrir el proyecto en VS Code sin ver los archivos del método | No |
| `AGENTS.md` y `CLAUDE.md` | Lo que el agente lee en toda conversación. Se edita `AGENTS.md` | Sí |
| `docs/` | La documentación de tu proyecto | Sí |
| Tus propios skills | Se crean con `elipse-crear-skill`; su nombre no empieza por `elipse-` | Sí |

Como el método no va a Git, al clonar el proyecto en otro equipo hay que ejecutar el instalador.

## Abrir en VS Code

Abre `elipse.code-workspace` con **File > Open Workspace from File**; el instalador también ofrece abrirlo. Si abres la carpeta, VS Code avisa que hay un workspace.

Solo oculta los archivos de Elipse: tus skills y la configuración siguen a la vista. Para ver uno oculto, cambia su valor a `false` en ese archivo; la actualización lo respeta. Es opcional: Elipse funciona igual si abres la carpeta.

## Configurar

Edita `.elipse/metodo-elipse.config.yaml`. Es el único archivo de `.elipse/` que se cambia a mano. Si cambias el modelo de Copilot, ejecuta la actualización.

**Si el modelo de Copilot viene de una extensión,** escribe su nombre y su identificador, porque los modos Local y Copilot lo buscan distinto: `nombre (proveedor), proveedor/identificador`. El modo Copilot necesita además el ajuste `chat.agentHost.byokModels.enabled`.

VS Code pone el modelo al elegir el agente. Antes del primer mensaje, mira que el selector muestre el correcto; si no, vuelve a elegir el agente.

## Actualizar, cambiar de anfitrión o desinstalar

Trae la última versión de este repositorio y ejecuta el mismo comando en tu proyecto: te ofrece las tres opciones.

- **Actualizar** conserva tu configuración, tus documentos y tus skills. Si hay cambios a mano en el método, los lista y pregunta antes de reemplazarlos.
- **Desinstalar** borra `.elipse/`, con su configuración, y las entradas `elipse-*`. El workspace se borra solo si no tiene ajustes tuyos. Lo tuyo se queda.

Los cambios al método se hacen en este repositorio, no en cada proyecto.

## Sin preguntas

```
node <ruta-de-Elipse>/install/install.mjs --host both --user "Ana" --yes
```

`--help` muestra todas las opciones. Con `--yes`, si hay cambios a mano, se detiene; `--overwrite` los reemplaza.

## Programas para los skills de documentos

Elipse funciona sin ellos. Solo hacen falta para trabajar con archivos de Word, PDF, PowerPoint y Excel. El instalador dice cuáles faltan y no instala ninguno.

| Programa | Lo usan | Para qué |
|----------|---------|----------|
| Python 3 | Los cuatro | Ejecutar sus scripts |
| LibreOffice | `docx`, `pptx`, `xlsx` | Convertir archivos y calcular fórmulas |
| Poppler | `docx`, `pdf`, `pptx` | Convertir páginas en imágenes para revisarlas |
| Pandoc | `docx` | Leer documentos de Word |

| Skill | Librerías de Python | Librerías de Node |
|-------|---------------------|-------------------|
| `docx` | `lxml`, `defusedxml` | `docx` |
| `pdf` | `pypdf`, `pdfplumber`, `reportlab`, `pdf2image`, `Pillow` | |
| `pptx` | `python-pptx`, `Pillow`, `lxml`, `defusedxml` | `pptxgenjs` |
| `xlsx` | `openpyxl`, `pandas`, `markitdown`, `lxml`, `defusedxml` | |

Las de Python se instalan con `pip install <nombre>` y las de Node con `npm install -g <nombre>`. Algunas tareas de `pdf`, como leer texto de imágenes, piden además `pytesseract` y Tesseract.
