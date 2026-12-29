---
estado: borrador
actualizado: {{fecha}}
aprobado:
pasos-completados: []
---

<!--
ENTRADAS
- Definición del sistema (#1) y especificación de requisitos (#2), aprobadas.
- Respuestas del usuario.

CRITERIOS
- Sin tecnología: ni motores de base de datos, ni librerías, ni sintaxis de una herramienta.
- Cada entidad de la definición está en el modelo, o se explica por qué no.
- Cada entidad cita su origen, y cada campo tiene tipo, obligatoriedad y significado.
- Cada regla (REG) sobre datos está asignada a la entidad que la hace cumplir.
- Toda referencia entre entidades aparece en la tabla de relaciones, con su regla al eliminar.
- Cada estado se puede alcanzar desde el inicial, y todo estado que no es final tiene salida.
- Los nombres coinciden con el glosario.
- Toda sección que no aplica dice "No aplica" y por qué.
- Los comentarios de esta plantilla no pasan al documento; los del bloque de entidades (//) sí.
-->

# Modelo de dominio y estado: {{nombre_sistema}}

> Define qué información maneja el sistema, cómo se relaciona y cómo cambia. Parte de la [definición del sistema](../domain/definition/system-definition-document.md) y de los [requisitos](../domain/definition/requirements-specification.md).

## 1. Convenciones de datos

<!-- Normas que valen para todo el sistema. Agregar otras si hacen falta (idioma, unidades, identificadores). -->

- **Fechas y horas:** {{convencion_fechas}} <!-- Ej.: se guardan en UTC y se muestran en la hora local. -->
- **Valores vacíos:** {{convencion_vacios}} <!-- Ej.: un sí/no nunca queda vacío. -->
- **Valores exactos:** {{convencion_exactos}} <!-- Ej.: el dinero se guarda en centavos, como entero. -->

## 2. Entidades

<!-- Un bloque por entidad. El comentario de cada campo es el diccionario de datos: significado, límites y casos especiales.
     Tipos: identificador, texto, entero, decimal, si-no, fecha, fecha-hora, lista<Tipo>, un catálogo de la sección 4
     o una referencia (-> OtraEntidad).
     Marcas: obligatorio, opcional, único, inicial = valor.
     Ej.:
     entidad Partida {
       id:      identificador  obligatorio, único                  // Identifica la partida.
       jugador: -> Jugador     obligatorio                         // Dueño de la partida.
       estado:  EstadoPartida  obligatorio, inicial = EN_CURSO     // Ver sección 5.
       puntos:  entero         obligatorio, inicial = 0            // Nunca es negativo.
     } -->

### 2.1. {{Entidad}}

- **Qué representa:** {{proposito}}
- **Origen:** {{origen}} <!-- Ej.: definición 3.1, RF-02. -->
- **Reglas que hace cumplir:** {{reglas}} <!-- Ej.: REG-01. Si no hay, "Ninguna". -->

```text
entidad {{Entidad}} {
  id:         identificador  obligatorio, único    // {{significado}}
  {{campo}}:  {{tipo}}       {{marcas}}            // {{significado_y_limites}}
}
```

## 3. Relaciones

<!-- Cómo dependen unas entidades de otras y qué pasa al eliminar.
     Ej.: | Jugador | 1 : N | Partida | tiene | Si se elimina el jugador, se eliminan sus partidas. |
     Si hay una sola entidad, escribir "No aplica" y el motivo. -->

| Entidad origen | Cardinalidad | Entidad destino | Relación | Al eliminar el origen |
|----------------|--------------|-----------------|----------|-----------------------|
| {{origen}} | {{cardinalidad}} | {{destino}} | {{verbo}} | {{regla_al_eliminar}} |

## 4. Catálogos

<!-- Conjuntos cerrados de valores. Incluir los estados que usa la sección 5.
     Si no hay, escribir "No aplica" y el motivo. -->

```text
catálogo {{Catalogo}} {
  {{VALOR}}  // {{significado}}
}
```

## 5. Ciclos de vida

<!-- Solo para las entidades que cambian de estado. Lo que no está en la tabla no está permitido.
     Si ninguna cambia de estado, escribir "No aplica" y el motivo. -->

### 5.1. {{Entidad}}

- **Estado inicial:** {{estado_inicial}}
- **Estados finales:** {{estados_finales}}

| Desde | Evento | Hacia | Condición |
|-------|--------|-------|-----------|
| {{estado_origen}} | {{evento}} | {{estado_destino}} | {{condicion}} |

## 6. Datos iniciales y retención

### 6.1. Datos iniciales

<!-- Lo que debe existir antes del primer uso. Ej.: las categorías base.
     Si no hay, escribir "No aplica" y el motivo. -->

- **{{Entidad}}:** {{registros_iniciales}}

### 6.2. Volumen y retención

<!-- Un orden de magnitud basta: ayuda a elegir la tecnología en el blueprint. -->

- **Volumen esperado:** {{volumen}} <!-- Ej.: decenas de partidas por jugador. -->
- **Retención:** {{retencion}} <!-- Ej.: las partidas se conservan hasta que el jugador las borra. -->

## Dudas abiertas

<!-- Toda hipótesis se registra aquí. Al resolverla, la respuesta pasa a su sección y la fila se borra.
     Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, el documento no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
