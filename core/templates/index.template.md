<!--
ENTRADAS
- El encabezado de los documentos #1 a #7 y el index.md de cada historia y de cada bug.

CRITERIOS
- Cada estado y fecha coincide con el encabezado del documento. Si no coincide, manda el documento.
- "Sigue" nombra un solo flujo, y es uno que se puede empezar ya.
- "Sigue" apunta a lo primero que haya, en este orden: documentos por revisar, según la cadena; bug abierto; próxima historia.
- Un documento que aún no existe aparece como "sin iniciar", sin enlace ni fecha.
- No repite contenido de los documentos: solo dice dónde están y cómo van.
- Todos los flujos lo actualizan al terminar.
- Cada nota de "Para más adelante" va dirigida a un solo flujo, por su nombre. Si sirve a varios, se escribe una para cada uno. Ese flujo la borra al usarla.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Índice del proyecto: {{nombre_proyecto}}

<!-- Fase: Definir (#1, #2), Diseñar (#3 a #6), Mapear (#7) o Construir (historias). -->

- **Fase:** Definir
- **Sigue:** definir el sistema (documento #1)

## Documentos

<!-- Al crear un documento, su nombre pasa a ser un enlace:
     [Definición del sistema](./domain/definition/system-definition-document.md) -->

| # | Documento | Estado | Actualizado |
|---|-----------|--------|-------------|
| 1 | Definición del sistema | sin iniciar | |
| 2 | Especificación de requisitos | sin iniciar | |
| 3 | Modelo de dominio y estado | sin iniciar | |
| 4 | Contrato de interfaces | sin iniciar | |
| 5 | Blueprint de arquitectura | sin iniciar | |
| 6 | Estándares de código | sin iniciar | |
| 7 | Mapa de historias | sin iniciar | |

## Historias

<!-- El detalle vive en el mapa. En curso: la que está detallada o planeada, con su enlace. Ej.:
     - **Terminadas:** 2 de 9
     - **En curso:** [US-003](./domain/stories/US-003-crear-item/index.md), planeada
     - **Bug abierto:** [BUG-001](./domain/bugs/BUG-001-partida-sin-inventario/index.md), reportado -->

- **Terminadas:** aún no hay mapa de historias
- **En curso:** ninguna
- **Bug abierto:** ninguno

## Pruebas pendientes

<!-- Lo que un script no puede comprobar y el usuario probará más adelante, según los estándares. Al probarlo, la fila se borra.
     Sin filas, escribir "Sin pruebas pendientes". Ej.:
     | Historia | Caso | Dónde se prueba | Pasos |
     |----------|------|-----------------|-------|
     | US-003 | QA-04 | En el teléfono | [plan](./domain/stories/US-003-crear-item/plan.md) | -->

Sin pruebas pendientes

## Para más adelante

<!-- Lo que el usuario menciona antes de tiempo y otro flujo necesitará. Son preferencias o ideas, no decisiones.
     Lo que impide aprobar el documento actual no va aquí, sino en sus dudas abiertas. Sin notas, escribir "Sin notas".
     Ej.:
     | Nota | Para |
     |------|------|
     | Prefiere Angular porque quiere aprenderlo | disenar-arquitectura | -->

Sin notas
