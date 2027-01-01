---
estado: borrador
actualizado: {{fecha}}
aprobado:
pasos-completados: []
---

<!--
ENTRADAS
- Definición del sistema (#1), requisitos (#2), modelo de dominio (#3) y contrato de interfaces (#4), aprobados.
- Respuestas del usuario: preferencias, experiencia y presupuesto.

CRITERIOS
- Es la solución más simple que cumple los requisitos; cada pieza adicional se justifica en un ADR.
- Cada tecnología tiene su versión y un motivo.
- Cada componente tiene una sola responsabilidad, y no hay dependencias circulares.
- Cada contenedor con código propio tiene definida su arquitectura interna, con un ADR.
- Cada interacción (INT) tiene forma técnica y un componente que la atiende.
- Cada entidad del modelo tiene un lugar donde se guarda, o se explica por qué no se guarda.
- Cada RF está asignado a un componente, y cada RNF dice cómo se cumple y cómo se comprueba.
- El diagrama y el texto muestran las mismas piezas con los mismos nombres.
- Cada decisión importante tiene un ADR con alternativas descartadas.
- No detalla clases ni funciones: se deciden en el plan de cada historia.
- Toda sección que no aplica dice "No aplica" y por qué.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Blueprint de arquitectura: {{nombre_sistema}}

> Define con qué se construye el sistema, en qué partes se divide y cómo se conectan. Parte de la [definición](../domain/definition/system-definition-document.md), los [requisitos](../domain/definition/requirements-specification.md), el [modelo de dominio](./domain-and-state-model.md) y el [contrato de interfaces](./interfaces-contract.md).

## 1. Vista general

<!-- En pocas líneas: estilo de arquitectura elegido y por qué encaja con este sistema. -->

{{resumen}}

<!-- Un solo diagrama con agentes, contenedores y sistemas externos. -->

```mermaid
graph TB
    {{diagrama}}
```

## 2. Sistemas externos

<!-- Software, hardware o servicios de terceros de los que depende el sistema.
     Si no hay, escribir "No aplica" y el motivo. -->

| Sistema | Para qué se usa | Qué pasa si falla |
|---------|-----------------|-------------------|
| {{sistema}} | {{proposito}} | {{consecuencia_y_respuesta}} |

## 3. Tecnologías

<!-- Lenguaje, framework, almacenamiento, pruebas, build y despliegue. Solo lo que se va a usar. -->

| Uso | Tecnología | Versión | Motivo |
|-----|------------|---------|--------|
| {{uso}} | {{tecnologia}} | {{version}} | {{motivo}} |

## 4. Contenedores

### 4.1. Inventario

<!-- Piezas que se ejecutan o despliegan por separado: aplicación, servicio, base de datos.
     Un proyecto pequeño puede tener una sola. -->

| ID | Contenedor | Tecnología | Responsabilidad | Dónde se ejecuta |
|----|------------|------------|-----------------|------------------|
| CON-01 | {{contenedor}} | {{tecnologia}} | {{responsabilidad}} | {{entorno}} |

### 4.2. Comunicación

<!-- Cómo se hablan los contenedores entre sí y con los sistemas externos.
     Si hay un solo contenedor y ningún sistema externo, escribir "No aplica" y el motivo. -->

| Desde | Hacia | Qué se envía | Protocolo | Síncrona o asíncrona |
|-------|-------|--------------|-----------|----------------------|
| {{origen}} | {{destino}} | {{datos}} | {{protocolo}} | {{modo}} |

## 5. Componentes

<!-- Un apartado por contenedor con código propio. "Ofrece" es lo que otros componentes pueden usar. -->

### 5.1. CON-01: {{contenedor}}

<!-- Cómo se organiza por dentro, según lo habitual en su tecnología. Si algo no aplica, decirlo. -->

**Arquitectura interna:** {{patron_capas_estado_navegacion_y_conexion}} (ADR-{{numero}})

| ID | Componente | Responsabilidad | Ofrece | Depende de | Requisitos |
|----|------------|-----------------|--------|------------|------------|
| COM-01 | {{componente}} | {{responsabilidad}} | {{que_ofrece}} | {{dependencias}} | {{rf}} |

## 6. Interacciones

<!-- La forma técnica de cada interacción del contrato.
     Ej.: | INT-01 | POST /partidas | COM-02 | 201 | ERR-DATOS-INVALIDOS → 400 |
     Ej.: | INT-04 | comando "exportar" | COM-05 | código de salida 0 | ERR-SIN-DATOS → código de salida 1 | -->

| Interacción | Forma técnica | Componente | Éxito | Errores |
|-------------|---------------|------------|-------|---------|
| INT-01 | {{forma_tecnica}} | {{componente}} | {{resultado}} | {{errores}} |

## 7. Datos

<!-- Dónde y cómo se guarda cada entidad del modelo, incluidas las traducciones de tipos que no son obvias.
     Ej.: | Partida | CON-02 | Tabla "partidas" | Los puntos se guardan como entero. | -->

| Entidad | Contenedor | Cómo se guarda | Notas |
|---------|------------|----------------|-------|
| {{entidad}} | {{contenedor}} | {{forma}} | {{notas}} |

## 8. Seguridad

<!-- Si algo no aplica, decirlo y explicar por qué. -->

- **Identificación:** {{como_se_identifica_cada_rol}}
- **Permisos:** {{donde_y_como_se_comprueban}}
- **Datos sensibles:** {{como_se_protegen}}
- **Secretos:** {{donde_se_guardan_claves_y_credenciales}}

## 9. Requisitos no funcionales

<!-- Ej.: | RNF-01 | El guardado se hace en segundo plano. | Prueba automática que mide el tiempo. |
     Si no hay RNF, escribir "No aplica" y el motivo. -->

| Requisito | Cómo se cumple | Cómo se comprueba |
|-----------|----------------|-------------------|
| RNF-01 | {{solucion}} | {{comprobacion}} |

## 10. Estructura del código

<!-- Carpetas principales y a qué componente corresponde cada una. Es la base de los estándares de código. -->

```text
{{arbol_de_carpetas}}
```

## 11. Decisiones de arquitectura (ADR)

### ADR-001: {{titulo}}

- **Contexto:** {{problema_o_restriccion}}
- **Decisión:** {{decision}}
- **Alternativas descartadas:** {{alternativas_y_motivo}}
- **Consecuencias:** {{ventajas_y_costos_aceptados}}

## Dudas abiertas

<!-- Toda hipótesis se registra aquí. Al resolverla, la respuesta pasa a su sección y la fila se borra.
     Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, el documento no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
