---
estado: borrador
actualizado: {{fecha}}
aprobado:
pasos-completados: []
---

<!--
ENTRADAS
- Definición del sistema (#1), aprobada.
- Respuestas del usuario.

CRITERIOS
- Cada requisito describe una sola capacidad o límite, y se puede comprobar.
- Dice qué debe hacer el sistema, no cómo: sin tecnologías ni detalles de pantalla.
- Cada requisito cita su origen en la definición del sistema.
- Cada regla (REG) y restricción (RES) de la definición está cubierta por al menos un requisito.
- Cada requisito tiene prioridad: esencial o posterior.
- Cada RNF tiene una medida o una condición verificable, y algo que lo justifica.
- Ningún requisito queda fuera de las fronteras del sistema.
- Los términos se usan igual que en el glosario, y los nombres coinciden con los de la definición.
- Los ID no se repiten ni se reutilizan.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Especificación de requisitos: {{nombre_sistema}}

> Traduce la [definición del sistema](./system-definition-document.md) en requisitos que se pueden comprobar.

**Prioridad:** `esencial`, sin él no se cumple la misión; `posterior`, puede esperar.

## 1. Requisitos funcionales

<!-- Qué capacidades debe tener el sistema. Cómo las usa cada persona se detalla en las historias.
     Agrupar por módulo, con numeración continua entre módulos.
     Origen: sección o ID de la definición. Ej.: Misión, 4.2, REG-02.
     Ej.: | RF-01 | **Guardar el progreso:** el sistema debe conservar el avance de la sesión al cerrarla. | 4.2 | esencial | -->

### 1.1. {{modulo}}

| ID | Requisito | Origen | Prioridad |
|----|-----------|--------|-----------|
| RF-01 | **{{nombre_corto}}:** el sistema debe {{capacidad}} | {{origen}} | {{prioridad}} |

## 2. Requisitos no funcionales

<!-- Condiciones de calidad bajo las que operan las capacidades: rendimiento, seguridad, disponibilidad,
     privacidad, portabilidad, accesibilidad u otras.
     Incluir solo las que la definición o el usuario justifican.
     Ej.: | RNF-01 | Rendimiento | Guardar el progreso tarda menos de 1 segundo. | RES-01 | esencial |
     Si no hay ninguno, escribir "No aplica" y el motivo. -->

| ID | Categoría | Requisito | Origen | Prioridad |
|----|-----------|-----------|--------|-----------|
| RNF-01 | {{categoria}} | {{condicion_medible}} | {{origen}} | {{prioridad}} |

## 3. Glosario del dominio

<!-- El lenguaje común del proyecto. Un término definido aquí se usa igual en los documentos, las historias y el código.
     Ej.: | Partida | Estado completo de un jugador en un momento dado. | Juego guardado, sesión | -->

| Término | Definición | No usar |
|---------|------------|---------|
| {{termino}} | {{definicion}} | {{sinonimos}} |

## Dudas abiertas

<!-- Toda hipótesis se registra aquí. Al resolverla, la respuesta pasa a su sección y la fila se borra.
     Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, el documento no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
