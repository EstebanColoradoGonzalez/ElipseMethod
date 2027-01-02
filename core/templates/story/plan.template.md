<!--
ENTRADAS
- story.md y qa.md de esta historia, aprobados, y specification.md si existe.
- En un bug, su diagnosis.md.
- Blueprint (#5) y estándares (#6), aprobados; modelo de dominio (#3) y contrato (#4) en lo que la historia cita.
- Código existente y cierre de las historias terminadas relacionadas.

CRITERIOS DEL PLAN
- Se basa en código y documentos leídos, con rutas reales; no supone lo que no se revisó.
- Cada criterio (CA) está cubierto por al menos una tarea, y cada caso (QA) por una prueba.
  Un caso queda a mano solo si un script no puede comprobarlo: se dice por qué y cómo se comprueba.
  Crear o ampliar esos scripts es parte de las tareas.
- Las tareas están en orden, y cada una deja algo que se puede verificar.
- Ninguna tarea deja una decisión para quien implementa: los formatos, valores fijos y textos exactos están escritos en el plan.
- En un bug, la primera tarea es una prueba que reproduce la falla; si no se puede automatizar, se dice por qué.
- Cada pieza nueva explica por qué no sirve una existente.
- Lo que varias tareas necesitan se crea una sola vez.
- Respeta el blueprint y los estándares. Si alguno está equivocado, se corrige primero ese documento.
- Cada nota de specification.md está reflejada en una tarea.
- No agrega nada que la historia no pida, salvo lo que pidió el usuario sin cambiar lo que hace el sistema. Esas tareas dicen "pedida por el usuario".

CRITERIOS DEL CIERRE
- Todas las tareas están marcadas, y las pruebas, el lint y el build terminaron en verde.
- Los resultados son los de la última ejecución real.
- Cada desviación tiene su motivo, y cada hallazgo de la revisión dice si se corrigió o por qué no.

Los comentarios de esta plantilla no pasan al documento.
-->

# Plan: {{id}} {{titulo}}

> Cómo se construye [story.md](./story.md). Se aprueba antes de escribir código.

## 1. Enfoque

<!-- En pocas líneas: cómo se resuelve la historia y qué recorrido hacen los datos. -->

{{enfoque}}

**Piezas principales:**

<!-- Clases, módulos o funciones que importan para entender la solución; no todas. -->

| Pieza | Componente | Responsabilidad | Nueva o existente |
|-------|------------|-----------------|-------------------|
| {{pieza}} | {{componente}} | {{responsabilidad}} | {{estado}} |

## 2. Reutilización

<!-- Lo que ya existe y se usa, y lo que se crea porque no hay equivalente.
     En la primera historia puede no haber nada que reutilizar: escribir "No aplica" y el motivo. -->

| Elemento | Decisión | Motivo |
|----------|----------|--------|
| {{ruta_o_nombre}} | {{se_usa_o_se_crea}} | {{motivo}} |

## 3. Estándares que aplican

<!-- Los que esta historia pone en juego, no la lista completa. -->

| Regla | Aplica a |
|-------|----------|
| {{EST-NN}} | {{tarea_o_archivo}} |

## 4. Tareas

<!-- En orden de ejecución; las pruebas son parte de cada tarea o una tarea propia. La casilla se marca al terminarla.
     Si la historia toca varios contenedores con código propio, un subtítulo por contenedor, con numeración continua.
     Ej.: ### CON-01: Aplicación de escritorio
     Ej.: - [ ] **T1. Guardar la partida**: `src/partidas/guardar.ts`. Cubre: CA-01. Pruebas: QA-01, QA-02. -->

- [ ] **T1. {{tarea}}**: {{archivos}}. Cubre: {{criterios}}. Pruebas: {{casos}}.

## 5. Riesgos y decisiones

<!-- Lo que podría salir mal y lo que se decidió entre varias opciones. Si no hay, escribir "No aplica" y el motivo. -->

- {{riesgo_o_decision}}

## Dudas abiertas

<!-- Al resolverla, la respuesta pasa a su sección y la fila se borra. Sin filas, escribir "Sin dudas abiertas".
     Con dudas abiertas, el plan no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |

## Cierre

<!-- Mientras la historia no esté implementada, esta sección solo dice "Pendiente de implementar".
     Al implementar, se llena con lo siguiente. -->

- **Qué se hizo:** {{resumen}}
- **Desviaciones del plan:** {{desviaciones}} <!-- Si no hay, "Ninguna". -->
- **Aprendido para las siguientes historias:** {{aprendizaje}} <!-- Si no hay, "Nada que destacar". -->
- **Automatizado:** {{skills_y_scripts}} <!-- Qué se creó o mejoró y qué pasos reemplaza. Si no hay, "Nada" y el motivo. -->

| Comprobación | Comando | Resultado |
|--------------|---------|-----------|
| Pruebas | {{comando}} | {{resultado}} |
| Lint | {{comando}} | {{resultado}} |
| Build | {{comando}} | {{resultado}} |

**Casos sin prueba automática:** {{casos_y_motivo}} <!-- Si no hay, "Ninguno". -->

**Hallazgos de la revisión:**

<!-- Si no hubo, escribir "Sin hallazgos". -->

| Hallazgo | Archivo | Qué se hizo |
|----------|---------|-------------|
| {{hallazgo}} | {{archivo}} | {{correccion_o_motivo}} |
