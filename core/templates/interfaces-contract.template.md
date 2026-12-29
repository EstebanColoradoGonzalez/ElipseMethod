---
estado: borrador
actualizado: {{fecha}}
aprobado:
pasos-completados: []
---

<!--
ENTRADAS
- Especificación de requisitos (#2) y modelo de dominio (#3), aprobados.
- Respuestas del usuario.

CRITERIOS
- Define qué se intercambia, no cómo viaja: sin protocolos, rutas, códigos HTTP ni librerías.
- No describe la apariencia: ni pantallas, ni colores, ni distribución.
- Cada requisito funcional (RF) está cubierto por al menos una interacción, o se explica por qué no la necesita.
- Cada interacción dice quién la usa, qué recibe, qué devuelve, qué cambia y qué errores puede dar.
- Los datos usan los nombres, tipos y límites del modelo de dominio.
- Los cambios de estado que provoca están permitidos en los ciclos de vida del modelo.
- Cada error que cita una interacción está en el diccionario, y cada error del diccionario se usa.
- Toda sección que no aplica dice "No aplica" y por qué.
- Los comentarios de esta plantilla no pasan al documento; los de los bloques de datos (//) sí.
-->

# Contrato de interfaces: {{nombre_sistema}}

> Define cómo se interactúa con el sistema: qué recibe y qué responde. Parte de los [requisitos](../domain/definition/requirements-specification.md) y del [modelo de dominio](./domain-and-state-model.md). La forma técnica de cada interacción se decide en el [blueprint](./architecture-blueprint.md).

## 1. Canales

<!-- Por dónde se interactúa con el sistema.
     Tipos: persona en pantalla, comando, otro sistema, tarea programada, evento.
     Ej.: | Aplicación del jugador | persona en pantalla | Jugador | Jugar y ver su progreso | -->

| Canal | Tipo | Quién lo usa | Para qué |
|-------|------|--------------|----------|
| {{canal}} | {{tipo}} | {{agente}} | {{proposito}} |

## 2. Permisos

<!-- Qué puede hacer cada rol. El mecanismo de identificación se decide en el blueprint.
     Si no hay distinción de permisos, escribir "No aplica" y el motivo. -->

- **{{rol}}:** {{que_puede_hacer}}

## 3. Interacciones

<!-- Un bloque por interacción, agrupadas por los módulos de los requisitos, con numeración continua. -->

### 3.1. {{modulo}}

#### INT-01: {{nombre_interaccion}}

- **Qué hace:** {{descripcion}}
- **Origen:** {{requisitos}} <!-- Ej.: RF-01, RF-04. -->
- **Canal y rol:** {{canal}}, {{rol}}
- **Se activa cuando:** {{disparador}} <!-- Ej.: el jugador guarda la partida; son las 2:00 a. m. -->
- **Cambios en el modelo:** {{cambios}} <!-- Ej.: Partida pasa de EN_CURSO a GUARDADA. Si solo consulta, "Ninguno". -->
- **Errores:** {{errores}} <!-- Códigos de la sección 4. Si no hay, "Ninguno". -->

<!-- Entrada y salida usan los tipos y marcas del modelo de dominio. Si no recibe o no devuelve datos, escribir "nada". -->

```text
entrada {
  {{campo}}: {{tipo}}  {{marcas}}  // {{significado_y_limites}}
}

salida {
  {{campo}}: {{tipo}}  // {{significado}}
}
```

## 4. Errores

### 4.1. Estructura

<!-- Todo error lleva estos datos, sin importar la interacción. -->

```text
error {
  codigo:  texto         obligatorio  // Código del diccionario.
  mensaje: texto         obligatorio  // Explicación para quien usa el sistema.
  detalle: lista<texto>  opcional     // Qué datos fallaron y por qué.
}
```

### 4.2. Diccionario

<!-- Ej.: | ERR-DATOS-INVALIDOS | Falta un dato o no cumple sus límites. | Corregir los datos y reintentar. | -->

| Código | Cuándo ocurre | Qué debe hacer quien lo recibe |
|--------|---------------|--------------------------------|
| {{codigo}} | {{escenario}} | {{accion}} |

## 5. Límites de uso

<!-- Solo los que un requisito no funcional justifica: frecuencia, tamaño o tiempo máximo.
     Ej.: | INT-03 | Máximo 10 archivos por envío. | Se rechaza con ERR-LIMITE. | RNF-02 |
     Si no hay, escribir "No aplica" y el motivo. -->

| Interacción | Límite | Qué pasa al superarlo | Origen |
|-------------|--------|-----------------------|--------|
| {{interaccion}} | {{limite}} | {{consecuencia}} | {{rnf}} |

## Dudas abiertas

<!-- Toda hipótesis se registra aquí. Al resolverla, la respuesta pasa a su sección y la fila se borra.
     Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, el documento no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
