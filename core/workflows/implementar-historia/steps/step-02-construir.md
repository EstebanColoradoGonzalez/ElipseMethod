---
name: step-02-construir
description: Implementa y prueba cada tarea del plan
nextStepFile: './step-03-revisar.md'
---

## Objetivo

Completar todas las tareas del plan, con sus pruebas en verde.

## SEQUENCE

Para cada tarea, en orden:

1. **Implementar** según el plan y los estándares que aplican. Crear juntos el código y lo que necesita para funcionar: datos, configuración y pruebas.
2. **En un bug,** ejecutar primero la prueba que reproduce la falla y comprobar que falla por la causa del diagnóstico.
3. **Probar** solo lo nuevo y lo que pudo verse afectado; lo completo va al terminar el grupo. No ejecutar a la vez dos trabajos pesados, como dos recorridos: se estorban y dan fallas falsas. Toda comprobación que se pueda repetir se guarda como script del proyecto, no en una carpeta temporal. Nunca usa datos reales del usuario.
4. **Si algo falla,** buscar la causa, corregirla y repetir solo lo que falló. Después de dos intentos sin éxito, también si parece que falla la propia prueba, dejar de insistir: anotar en `{plan}` qué falla y qué se probó, no marcar la tarea y seguir con lo que no dependa de ella. Si todo depende de ella, consultar al usuario de inmediato.
5. **Marcar** la tarea en `{plan}` y contar en una línea qué quedó listo.

Al terminar cada grupo de tareas de un contenedor, o todas si el plan no las agrupa:

1. **Comprobar el grupo:** ejecutar "Verificar todo" y los casos del recorrido que el grupo tocó, con el modo de casos elegidos.
2. **Consultar lo que sigue en rojo:** mostrar al usuario qué se probó y qué opciones hay, y esperar su respuesta.
3. **Automatizar** lo que se repitió y se repetirá en otras historias, si un script da siempre el mismo resultado y gasta menos que hacerlo paso a paso. Ej.: reunir contexto, compilar y probar, preparar datos, revisar reglas.
   - Leer `{project-root}/.elipse/skills/crear-skill/SKILL.md` y seguirlo, sin pedir la confirmación previa: el usuario ve el resultado al cerrar.
   - Si un skill del proyecto ya cubre el tema, ampliarlo. Si falló, quedó desactualizado o mostró más de lo necesario, corregirlo. Crear otro solo si el tema es distinto.
   - Anotar en "Automatizado" del cierre de `{plan}` qué se creó o cambió y qué pasos reemplaza. Si no hay nada que valga la pena, escribirlo.
4. **Si quedan grupos,** decir qué quedó listo y ofrecer seguir en un hilo nuevo.

Al terminar todas, comprobar que cada caso de `qa.md` tiene su prueba, o que el plan dice por qué no.

## SAVE CHECKPOINT

Todas las tareas marcadas y sus pruebas en verde; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
