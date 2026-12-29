# Manifiesto de Elipse

## Por qué existe

El desarrollo de software cambia rápido, y quienes programan también amplían sus habilidades con proyectos personales, casi siempre en su tiempo libre. En una empresa hay estructura, metodología y herramientas de coordinación; en un proyecto personal, no.

Quien desarrolla proyectos personales, solo o en un grupo pequeño, no tiene un marco a su medida: las metodologías ágiles traen roles y ceremonias que le sobran, y sin ellas la planificación es deficiente, las tareas se desorganizan y la ejecución es inconsistente. La IA acelera la escritura de código, pero sin especificaciones claras también acelera ese desorden: el agente supone lo que nadie definió y pierde el contexto entre sesiones. Elipse responde con documentos cortos, construidos en orden y aprobados por el usuario, de los que se deriva el código.

## Qué es

Una metodología personal de desarrollo asistido por IA: guiada por especificaciones, secuencial, dinámica, ágil e incremental.

## Principios

1. **Primero se especifica.** El código se deriva de documentos aprobados.
2. **Un orden fijo.** Ningún documento empieza sin terminar el anterior.
3. **El usuario decide.** El agente propone y pregunta; nada se aprueba sin un sí explícito.
4. **Nada se supone.** Toda hipótesis es una duda registrada, y con dudas abiertas no se aprueba.
5. **Los errores se corrigen en su origen.** Luego se revisan solo los documentos afectados.
6. **Un hilo por flujo.** Lo que el siguiente necesita está en los archivos.
7. **Una historia a la vez.** Lo aprendido en una sirve para la siguiente.
8. **Sin carga de empresa.** No hay sprints, tableros, estimaciones, mediciones ni registro de tiempos.

## Fases

1. **Definir** (qué se construye y por qué): definición del sistema y requisitos.
2. **Diseñar** (cómo será por dentro y con qué reglas): modelo de dominio, contrato de interfaces, blueprint de arquitectura y estándares de código.
3. **Mapear** (en qué historias se divide y en qué orden): mapa de historias.
4. **Construir** (una historia a la vez): detallar → planear → implementar. Si al probar aparece un bug: reportar → diagnosticar → planear → implementar.

## Roles

- **PO**, experto en el negocio: definición, requisitos, mapa e historias; recibe los bugs.
- **Architect**, experto en arquitectura e ingeniería de software: los cuatro documentos de diseño; diagnostica los bugs.
- **Developer**, experto en implementación: planea, implementa y revisa.

## Artefactos

- **Los 8 documentos:** definición del sistema, requisitos, modelo de dominio, contrato de interfaces, blueprint, estándares, mapa de historias e historias de usuario.
- **Plan de cada historia:** tareas aprobadas y cierre de la implementación.
- **Bugs:** reporte, diagnóstico y corrección, en una carpeta por bug.
- **Índice general:** punto de entrada de cualquier hilo; todos los flujos lo actualizan.

## Qué toma del Método Ceiba

- **Conserva:** agentes con contexto profesional, flujos por pasos con avance guardado, aprobaciones, plantillas con checklist, plan previo al código, trazabilidad hasta las pruebas y revisión del código.
- **Deja fuera:** medición, tableros, tiempos, modo autónomo, módulos adicionales y formatos atados a una herramienta.
