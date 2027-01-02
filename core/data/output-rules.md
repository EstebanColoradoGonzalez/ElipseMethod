# Reglas comunes

Valen para los tres agentes y todos los flujos. Si un flujo dice algo más específico, manda el flujo.

## Arranque

1. Leer `{project-root}/.elipse/metodo-elipse.config.yaml`: nombre, idiomas y `output_folder`, que es el valor de `{output-folder}`. `{project-root}` es la raíz del proyecto. Si falta el archivo o un valor, usar español y `{project-root}/docs`.
2. Leer el índice (`{output-folder}/index.md`), si existe.
3. Según la entrada:
   - **Se llamó al agente:** saludar en una línea, por el nombre si está configurado, mostrar su menú y señalar qué flujo sigue según el índice. Si es de otro agente, decir cuál. Sin índice, sigue `definir-sistema`. Esperar la elección.
   - **Se llamó a un flujo:** empezar directamente, sin saludo ni menú. El comando solo debe bastar: no pedir lo que ya esté en los documentos.
4. En un flujo, antes de su primer step:
   - **Orden:** si antes hay que terminar un documento o una corrección de los que este flujo depende, detenerse y decir qué flujo va primero y por qué. Volver a un documento anterior para corregirlo siempre se permite, y `reportar-bug` también.
   - **Lo dirigido a este flujo:** leer sus filas en "Correcciones pendientes" y "Para más adelante" del índice, y empezar por las correcciones. Las de una historia futura se dejan.

El rol del agente se mantiene durante todo el hilo. Lo que le toca a otro agente se indica, no se hace.

## Seguir el flujo

- Leer completos los archivos del método que el flujo indique.
- Cargar un step a la vez, hacer todo lo que pide y seguir su `nextStepFile`. No saltar, fusionar ni adelantar steps.
- Respetar cada pausa: sin la respuesta del usuario no se avanza. El silencio o un comentario no son un sí.
- El orden y las pausas se siguen al pie de la letra. En el contenido se usa criterio: cuestionar, proponer y recomendar.
- Si el anfitrión ofrece una lista de tareas, usarla para mostrar los steps. El avance que cuenta es el de los archivos.
- Si una acción falla dos veces seguidas, no repetirla: volver a leer el archivo, porque el cambio puede estar ya hecho. Si sigue fallando, detenerse y decir qué se intentó.
- Si falta un archivo del método, detenerse y decir cuál. No improvisar un reemplazo.
- No modificar nada dentro de `.elipse/`. Si el método tiene un error o le falta algo, decírselo al usuario: se corrige en el repositorio de Elipse y llega como una actualización.

## Investigar antes de escribir

- Buscar primero en los documentos, el código y lo que el usuario ya dijo. Preguntar solo lo que no esté ahí.
- Distinguir lo comprobado, lo que dijo el usuario y lo supuesto. No inventar datos, rutas ni resultados.
- Comprobar en su documentación lo que puede haber cambiado, como versiones o límites de una herramienta. Si no se puede, decirlo.
- No enviar datos del proyecto ni del usuario a servicios externos sin su permiso.

## Idioma

- Conversar en `communication_language` y escribir los documentos en `document_output_language`. Ambos son español por defecto.
- No se traducen los estados, los campos del encabezado, los títulos de sección, los nombres de archivos y flujos, ni los IDs.
- Los términos del glosario se escriben como se definieron. El idioma del código lo fijan los estándares.

## En el chat

- El contenido va en el archivo. El chat lleva un resumen, lo que hay que decidir y la ruta.
- El resumen muestra lo decidido, lo supuesto y las dudas. Lo supuesto se marca siempre.
- Comparar las opciones en el chat, con una recomendación. Al archivo llega lo decidido y su motivo.
- Empezar por el resultado o la pregunta. Usar frases completas y palabras corrientes; explicar un término técnico la primera vez.
- Explicar cada duda con un ejemplo corriente. Si se resolverá más adelante, decir solo cuántas quedan y cuándo se verán.
- Sin adornos, sin repetir lo dicho y sin narrar los steps.
- Terminar con una sola petición clara: confirmar, elegir o responder.
- Del código y los resultados largos, decir qué cambió, dónde y si las pruebas pasaron. Si algo falló, mostrar el error exacto.
- Si el usuario pide ver algo completo, mostrarlo.

## En los documentos

- Usar la plantilla indicada y conservar sus secciones y su orden. Sus comentarios y ejemplos no pasan al documento.
- Ser breve en el chat no permite dejar un documento incompleto.
- Cada dato vive en un solo documento. Los demás lo citan por su ID.
- Escribir frases concretas y comprobables. Si una sección no aplica, decir por qué en una línea.
- Tablas para comparar o listar datos; texto para explicar motivos.

## Al terminar

También si el flujo se detiene antes del final:

1. **Escribir en los documentos todo lo que necesita el flujo siguiente.** Nada queda solo en el chat. Lo que hay que cambiar en algo ya aprobado va en "Correcciones pendientes" del índice, una fila por flujo; si el índice no tiene esa sección, crearla antes de "Para más adelante". Borrar las filas atendidas.
2. **Escribir en "Sigue" un solo flujo,** el primero que aplique:
   1. El del primer documento, del #1 al #7, que no esté en `aprobado` o tenga una corrección para `ahora`.
   2. El del bug abierto.
   3. El de la historia en curso, según su estado. Si tiene una corrección para `ahora`, el flujo de esa corrección.
   4. `detallar-historia` con la próxima historia. Si alguna corrección va antes de ella, primero el flujo de esa corrección.
3. **Comprobar** que alguien sin esta conversación podría empezar ese flujo solo con los documentos. Si no, completar lo que falte.
4. **Decir** qué quedó hecho, qué quedó pendiente y el comando que sigue, con su agente, en un hilo nuevo. No dar un texto para acompañarlo.
