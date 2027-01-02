# Estructura de documentación

Define qué documentos construye Elipse en un proyecto, en qué orden, dónde viven y cómo se sabe que están terminados. `{output-folder}` es la carpeta de documentación del proyecto y se define en la configuración. Lo que hay dentro es parte del método y no cambia entre proyectos.

## Cadena documental

| # | Documento | Archivo | Se apoya en | Responsable |
|---|-----------|---------|-------------|-------------|
| 1 | Definición del sistema | `domain/definition/system-definition-document.md` | La idea del usuario | PO |
| 2 | Especificación de requisitos | `domain/definition/requirements-specification.md` | 1 | PO |
| 3 | Modelo de dominio y estado | `architecture/domain-and-state-model.md` | 1, 2 | Architect |
| 4 | Contrato de interfaces | `architecture/interfaces-contract.md` | 2, 3 | Architect |
| 5 | Blueprint de arquitectura | `architecture/architecture-blueprint.md` | 1, 2, 3, 4 | Architect |
| 6 | Estándares de código | `architecture/coding-standards.md` | 5 | Architect |
| 7 | Mapa de historias | `domain/stories/story-mapping-index.md` | 2, 5 | PO |
| 8 | Historia de usuario | `domain/stories/US-NNN-<slug>/` | 2 a 7 | PO |

"Se apoya en" indica de dónde sale el contenido; no permite saltarse el orden.

### Reglas

1. **Un flujo por documento**, cada uno en un hilo nuevo.
2. **Orden fijo.** Un flujo no empieza si algún documento anterior no está `aprobado`: se detiene e indica cuál falta.
3. **Manda la definición del sistema.** Si otro documento la contradice, prevalece ella; si está equivocada, se corrige ahí.
4. **Los errores se corrigen en su origen.** Se corrige y aprueba de nuevo ese documento; los posteriores afectados pasan a `por-revisar`.
5. **La plantilla manda sobre la estructura** de cada documento.
6. **Las historias avanzan de una en una:** detallar → planear → implementar. **Los bugs también:** reportar → diagnosticar → planear → implementar. Mientras haya un bug abierto, no empieza otra historia.

## Árbol

```
{output-folder}/
├── index.md
├── domain/
│   ├── definition/
│   │   ├── system-definition-document.md
│   │   └── requirements-specification.md
│   ├── stories/
│   │   ├── story-mapping-index.md
│   │   └── US-NNN-<slug>/
│   │       ├── index.md
│   │       ├── story.md
│   │       ├── qa.md
│   │       ├── specification.md    (opcional)
│   │       ├── changelog.md
│   │       └── plan.md
│   └── bugs/
│       └── BUG-NNN-<slug>/
│           ├── index.md
│           ├── report.md
│           ├── diagnosis.md
│           ├── story.md
│           ├── qa.md
│           ├── specification.md    (opcional)
│           ├── changelog.md
│           └── plan.md
├── architecture/
│   ├── domain-and-state-model.md
│   ├── interfaces-contract.md
│   ├── architecture-blueprint.md
│   └── coding-standards.md
└── temp/                           (fuera de Git)
```

## Archivos de una historia

| Archivo | Propósito |
|---------|-----------|
| `index.md` | Estado de la historia y enlaces |
| `story.md` | Narrativa, criterios de aceptación y dependencias |
| `qa.md` | Casos y datos de prueba |
| `specification.md` | Notas técnicas del usuario para el Developer; se crea solo si hacen falta |
| `changelog.md` | Registro de cambios; lo actualiza cada flujo de la historia |
| `plan.md` | Tareas aprobadas y cierre de la implementación |

## Archivos de un bug

La carpeta reúne el problema y la historia que lo corrige.

| Archivo | Propósito | Responsable |
|---------|-----------|-------------|
| `index.md` | Estado del bug, historia de origen y enlaces | Todos |
| `report.md` | Qué falla, qué se esperaba y cómo reproducirlo | PO |
| `diagnosis.md` | Resultado, causa raíz con evidencia y corrección propuesta | Architect |
| `story.md` | Historia de corrección y sus criterios | Architect |
| `qa.md` | Casos que comprueban la corrección y lo que debe seguir funcionando | Architect |
| `specification.md` | Notas técnicas del usuario; se crea solo si hacen falta | Architect |
| `changelog.md` | Registro de cambios; lo actualiza cada flujo del bug | Todos |
| `plan.md` | Tareas aprobadas y cierre de la implementación | Developer |

- La corrección aparece en el mapa con el ID del bug, en la épica de estabilización, que se crea con el primer bug que la necesite.
- La historia que causó el bug solo recibe una referencia en su `changelog.md`; sigue `terminada`.

## Estados

### Documentos #1 a #7

El estado vive en el encabezado de cada documento.

- **`borrador`:** en construcción o con dudas abiertas.
- **`aprobado`:** terminado, con el sí explícito del usuario y la fecha.
- **`por-revisar`:** estaba aprobado, pero cambió un documento anterior que lo afecta. No cuenta como terminado.

Un documento está terminado cuando no tiene campos por llenar, secciones vacías ni dudas abiertas, es coherente con los anteriores y el usuario lo aprobó. Una sección que no aplica lo dice y explica por qué.

### Historias

El estado vive en el `index.md` de cada historia, y el mapa lo refleja. Mientras la carpeta no exista, la historia está `pendiente` en el mapa.

- **`pendiente`:** sigue detallar.
- **`detallada`:** historia aprobada; sigue planear.
- **`planeada`:** plan aprobado; sigue implementar.
- **`terminada`:** código y pruebas en verde, y el usuario la aceptó; sigue la próxima historia.

Si la corrección de un documento afecta una historia sin terminar, esta vuelve al estado anterior que corresponda.

### Bugs

El estado vive en el `index.md` de cada bug. Desde `detallada`, el mapa lo refleja.

- **`reportado`:** sigue diagnosticar.
- **`detallada`:** causa raíz e historia de corrección aprobadas; sigue planear.
- **`planeada`:** plan aprobado; sigue implementar.
- **`terminada`:** el bug ya no se reproduce, el código y las pruebas están en verde, y el usuario aceptó la corrección.
- **`descartado`:** no era un error, estaba repetido o era funcionalidad nueva. Guarda el motivo y no entra al mapa.

Un bug está abierto mientras no esté `terminada` ni `descartado`. Si el error está en un documento, el bug sigue `reportado` hasta que ese documento se corrija y apruebe.

## Índice general

`index.md` es el punto de entrada de cualquier hilo. Contiene:

- la fase actual (Definir, Diseñar, Mapear o Construir) y qué flujo sigue;
- los documentos #1 a #7, con enlace, estado y fecha de actualización;
- el conteo de historias terminadas, la historia en curso y el bug abierto;
- "Correcciones pendientes": qué hay que cambiar en algo ya aprobado, por qué, en qué flujo y antes de qué historia;
- "Para más adelante": lo que el usuario mencionó antes de tiempo y el flujo al que va dirigido.

Cada flujo borra lo que atiende de las dos últimas.

Se crea al instalar Elipse, y **todos los flujos lo actualizan**. Un documento que aún no existe aparece como `sin iniciar`. Si el índice no coincide con un documento, manda el documento y se corrige el índice.

## Nombres

- **Archivos y carpetas:** minúsculas, guion medio, sin acentos ni espacios.
- **Historias:** `US-NNN-<slug>/`, con tres dígitos y un slug de máximo 5 palabras.
- **Bugs:** `BUG-NNN-<slug>/`, con las mismas reglas.
- **Fechas:** dentro del documento, nunca en el nombre.

## Contenido temporal

- **`temp/`:** notas, investigaciones y salidas intermedias. Se puede borrar en cualquier momento.
- **Documentación permanente:** todo lo que un flujo produce o necesita, incluidos los borradores.
- Ningún documento permanente enlaza a `temp/`; lo que sirva se pasa al documento que corresponda.
