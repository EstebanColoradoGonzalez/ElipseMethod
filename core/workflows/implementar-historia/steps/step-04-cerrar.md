---
name: step-04-cerrar
description: Ejecuta la comprobación final y pide la aceptación del usuario
nextStepFile: null
---

## Objetivo

Cerrar la historia con resultados reales y el sí del usuario.

## SEQUENCE

1. **Ejecutar** todas las pruebas, el lint, el build y el recorrido completo de la aplicación, y esperar a que terminen. Si el proyecto tiene integración continua que ejecuta el recorrido, usar su resultado sobre estos mismos cambios; el envío lo hace el usuario. Un comando que tarda no es un error: esperar su resultado. Si algo falla, corregirlo y repetir solo lo que falló; cuando pase, ejecutar todo una vez más. Con algo en rojo, la historia no se cierra.
2. **Completar el cierre** de `{plan}`: resumen, desviaciones, lo aprendido, resultados y casos sin prueba automática.
3. **Verificar** los criterios del cierre en la plantilla del plan y `checklist.md`.
4. **Mostrar al usuario:** qué se construyó, los resultados, los hallazgos que no se aplicaron, los skills creados o mejorados, los archivos que conviene revisar y cómo probarlo a mano. Pedirle solo lo que los scripts no pueden comprobar, con los pasos de la herramienta que usa. Si el usuario prueba más adelante, lo que quede a mano pasa a "Pruebas pendientes" del índice y no impide cerrar.
5. **Pedir la aceptación explícita,** con los resultados de los scripts. Si algo no cumple los criterios, corregirlo y volver al punto 1. Si pide algo nuevo, anotarlo en "Para más adelante" del índice.
6. Con el sí: pasar el estado a `terminada` con su fecha, vaciar `pasos-completados`, agregar una fila en `changelog.md` y actualizar el mapa y el índice.
7. **Decir qué sigue** y sugerir un hilo nuevo:
   - Si llegó el momento de probar que fijan los estándares, o terminó un bug, proponer las pruebas pendientes y usar `reportar-bug` si algo falla.
   - Si quedan historias, `detallar-historia`.
   - Si no quedan, probar el sistema completo, con las pruebas pendientes.

## SAVE CHECKPOINT

Historia o bug en `terminada`; plan con su cierre; mapa e índice actualizados.

## NEXT

Fin del flujo.
