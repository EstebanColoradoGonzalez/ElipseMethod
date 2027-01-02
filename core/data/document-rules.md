# Reglas de los flujos de documento

Se aplican en los flujos que producen los documentos #1 a #8. Cada flujo define `{documento}`, `{plantilla}` y `{anteriores}`.

## Preparar

1. **Leer el índice** (`{output-folder}/index.md`). Si no existe, crearlo desde su plantilla.
2. **Comprobar los anteriores.** Todos los de `{anteriores}` deben estar en `aprobado`. Si alguno no lo está, detenerse e indicar cuál falta y qué flujo ejecutar.
3. **Detectar el modo** según el encabezado de `{documento}`:

   | Situación | Modo | Qué se hace |
   |-----------|------|-------------|
   | No existe | nuevo | Todos los bloques |
   | `borrador`, sin fecha en `aprobado` | retomar | Desde el primer bloque que no esté en `pasos-completados` |
   | `aprobado` | corregir | Lo que pida el usuario y las correcciones pendientes; solo las secciones afectadas. Si no hay nada, comparar el documento con la plantilla y el `checklist.md` actuales y proponer lo que falte. Preguntar qué cambia solo si tampoco falta nada |
   | `por-revisar` | revisar | Solo lo que indican sus dudas abiertas |
   | `borrador`, con fecha en `aprobado` | corregir | Seguir la corrección interrumpida |

   Que una sección esté escrita no significa que esté confirmada: solo cuenta `pasos-completados`. Al retomar, cargar el step del primer bloque que falte, resumir lo que ya tiene escrito y pedir su confirmación antes de seguir.

4. **Leer** la plantilla, las entradas que ella indica y lo que el índice dirige a este flujo: correcciones pendientes y notas.
5. **Contar al usuario** en pocas líneas el modo, lo que ya se sabe y lo que falta.

Al empezar una corrección, el documento pasa a `borrador`, conserva su fecha en `aprobado` y registra en "Dudas abiertas" qué se cambia y por qué.

Al crear `{documento}` o cambiar su estado, actualizar su fila en el índice en ese momento: enlace, estado y fecha.

## Trabajar un bloque

1. Escribir en el documento lo que ya se sabe por las entradas y las respuestas anteriores.
2. Preguntar solo lo que falta, con un máximo de tres preguntas por mensaje. Si hay varias respuestas razonables, ofrecer opciones y una recomendación. Si una opción obliga a corregir otro documento, decirlo en ella; cuando el usuario elija, decir si hace falta o no.
3. Registrar en "Dudas abiertas" lo que el usuario no sabe o lo que es una hipótesis. No inventar.
4. Antes de pedir la confirmación, resolver las dudas del bloque que el usuario pueda responder, aunque haga falta otra ronda de preguntas. Si cada pregunta tiene una recomendación y el resto del bloque ya se mostró, ofrecer responder "acepto y confirmo".
5. Mostrar un resumen del bloque, pedir confirmación y terminar el mensaje ahí. Responder preguntas no es confirmar, tampoco con un "acepto": si las respuestas cambian el bloque, actualizarlo y volver a pedirla. Única excepción: el usuario acepta todo lo recomendado y escribe además que confirma. Entonces se aplica lo aceptado, el bloque queda confirmado y se sigue.
6. Solo cuando el usuario confirme, agregar el step a `pasos-completados`. Nunca en el mismo turno en que se escribió el bloque.

**Si aparece un error en un documento anterior:** guardar el avance y revisar uno por uno todos los documentos, desde el que tiene el error hasta el actual. Anotar en el índice una corrección pendiente por cada uno, con lo que falta y por qué, y detenerse. Los flujos se siguen en el orden de su número, cada uno en un hilo nuevo.

## Aprobar

1. Verificar los criterios de la plantilla y el `checklist.md` del flujo. Corregir lo que falle y mostrar solo lo que necesita al usuario.
2. Resolver las dudas abiertas con el usuario, una por una. El agente no las cierra por su cuenta. Si queda alguna, el documento sigue en `borrador`: decir cuál falta y terminar.
3. Si fue una corrección o una revisión, mostrar qué cambió.
4. Si la revisión cambió algo ya confirmado, pedir primero la confirmación de ese cambio, en un mensaje aparte.
5. Pedir la aprobación explícita del documento completo en un mensaje titulado **Aprobación final**, que diga qué pasa al aprobar. Si el usuario pide cambios, aplicarlos y volver a preguntar.
6. Con el sí: poner `aprobado` y las fechas, y vaciar `pasos-completados`.
7. **Si algo ya aprobado cambió,** revisar cada documento posterior, sin guiarse por las notas de otro flujo. Preguntar si algo lo contradice y también si le falta algo: un dato que recordar, incluso tras un cierre inesperado, un estado, una interacción, un error o un componente. Mostrar la lista de lo afectado con su motivo. Con la confirmación del usuario:
   - **Documentos posteriores afectados:** pasan a `por-revisar`, con el cambio registrado en sus dudas abiertas.
   - **Historias sin terminar:** vuelven al estado anterior que corresponda, con una corrección pendiente que diga qué ajustar y por qué.
   - **Historias terminadas:** el mapa pasa a `por-revisar` para agregar una historia nueva. Si el código no cambia, solo se anota en el `changelog.md` de la historia. Si la corrección viene de un bug abierto, no se crea otra historia: el ajuste se hace en la del bug.
8. Actualizar el índice: estado, fecha y fase. Borrar las correcciones y notas ya atendidas.
9. Aplicar "Al terminar" de las reglas comunes.
