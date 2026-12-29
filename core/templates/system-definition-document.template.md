---
estado: borrador
actualizado: {{fecha}}
aprobado:
pasos-completados: []
---

<!--
ENTRADAS
- La idea del usuario y sus respuestas.

CRITERIOS
- Lenguaje de negocio: sin bases de datos, frameworks, lenguajes ni otros términos técnicos.
- El problema y la misión se entienden sin conocer el proyecto.
- Cada indicador se puede medir.
- Lo que queda fuera del sistema está dicho de forma explícita.
- Cada entidad, agente y acumulación tiene un solo nombre, usado igual en todo el documento.
- Cada regla y cada restricción tiene ID y se puede comprobar.
- Toda sección que no aplica dice "No aplica" y por qué.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Definición del sistema: {{nombre_sistema}}

<!-- Una sola frase: qué es, para quién y qué logra. -->

> {{sistema_en_una_frase}}

## 1. Visión y propósito

### 1.1. Contexto y problema

<!-- El desorden, la ineficiencia o la necesidad que existe antes del sistema (su entropía inicial). -->

- **Problema actual:** {{problema_actual}}
- **Impacto de no intervenir:** {{impacto}}

### 1.2. Misión

<!-- Lo que el sistema debe lograr o mantener en equilibrio, sin importar con qué medios. -->

{{mision}}

### 1.3. Indicadores de éxito

<!-- Condiciones medibles que muestran que la misión se cumple.
     Ej.: el tiempo para registrar un pedido baja a la mitad. -->

- {{indicador}}

## 2. Entorno y fronteras

### 2.1. Fronteras

<!-- Qué controla el sistema y qué pertenece al exterior. -->

- **Dentro del sistema:** {{dentro}}
- **Fuera del sistema:** {{fuera}}

### 2.2. Agentes y roles

<!-- Personas, organizaciones u otros sistemas que interactúan con este: qué buscan y qué pueden decidir. -->

- **{{agente}}:** {{rol_objetivos_y_autoridad}}

## 3. Entidades centrales

### 3.1. Entidades

<!-- Lo que el sistema maneja, consume o transforma. Ej.: Factura, Partida, Cliente. -->

- **{{entidad}}:** {{que_es_y_que_representa}}

### 3.2. Acumulaciones

<!-- Cantidades que suben o bajan con el tiempo (stocks). Ej.: saldo de una cuenta, puntos de vida.
     Si no hay, escribir "No aplica" y el motivo. -->

- **{{acumulacion}}:** {{que_se_acumula_y_como_se_mide}}

## 4. Dinámica

### 4.1. Flujos y bucles

<!-- Cómo circulan la información y las acciones. Los flujos siempre se describen.
     Refuerzo: algo que se alimenta a sí mismo. Ej.: más victorias dan más experiencia, que facilita más victorias.
     Balance: algo que se compensa. Ej.: si sube el nivel del jugador, sube la dificultad.
     Si no hay bucles, escribir "No aplica" y el motivo. -->

- **Flujos principales:** {{flujos}}
- **Bucles de refuerzo:** {{refuerzo}}
- **Bucles de balance:** {{balance}}

### 4.2. Fallas esperadas y respuesta

<!-- Qué puede perturbar al sistema y cómo recupera el equilibrio.
     Ej.: se pierde la conexión; las acciones se guardan y se envían al volver. -->

- **{{falla}}:** {{respuesta}}

## 5. Reglas y restricciones

### 5.1. Reglas absolutas

<!-- Leyes del negocio que nunca se rompen (invariantes).
     Ej.: una factura emitida no se elimina, solo se anula con otra transacción. -->

- **[REG-01]** {{regla}}

### 5.2. Restricciones

<!-- Límites físicos, de capacidad, de tiempo o legales con los que el sistema debe operar.
     Ej.: una bodega guarda como máximo 10.000 unidades. -->

- **[RES-01]** {{restriccion}}

## Dudas abiertas

<!-- Toda hipótesis se registra aquí. Al resolverla, la respuesta pasa a su sección y la fila se borra.
     Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, el documento no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
