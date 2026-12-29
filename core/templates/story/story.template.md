<!--
ENTRADAS
- Mapa de historias (#7): requisitos que cubre y dependencias.
- Requisitos (#2), modelo de dominio (#3), contrato de interfaces (#4) y blueprint (#5), aprobados.
- Historias terminadas de las que depende, incluido el cierre de sus planes.
- En un bug, su report.md y su diagnosis.md.
- Respuestas del usuario.

CRITERIOS
- Entrega valor por sí misma y se puede construir con lo que ya está terminado.
- Cubre los requisitos que el mapa le asigna, y nada más.
- Hay criterios para el camino principal, los fallos y los casos extremos que apliquen.
- En un bug, el primer criterio comprueba que la falla ya no ocurre, y al menos otro, que sigue funcionando lo que ya servía.
- Cada criterio tiene un solo resultado comprobable, sin palabras vagas como "rápido" o "correctamente".
- Las dependencias técnicas citan ID que existen en los documentos aprobados. Si falta algo, no se inventa:
  se corrige el documento de origen.
- Si es muy grande para revisarla de una vez, se propone dividirla.
- Toda sección que no aplica dice "No aplica" y por qué.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Historia {{id}}: {{titulo}}

## 1. Narrativa

- **Como** {{rol}}
- **Quiero** {{accion}}
- **Para** {{beneficio}}

{{descripcion}}

## 2. Alcance

- **Requisitos que cubre:** {{requisitos}}
- **Incluye:** {{incluye}}
- **No incluye:** {{no_incluye}}
- **Depende de:** {{historias}} <!-- Si no hay, "Ninguna". -->

## 3. Criterios de aceptación

<!-- Un bloque por criterio, con numeración continua.
     Ej.: Dado un jugador con una partida en curso, cuando la guarda, entonces la partida queda guardada
     y el jugador ve la fecha y la hora del guardado. -->

### CA-01: {{nombre}}

- **Dado** {{contexto}}
- **Cuando** {{accion}}
- **Entonces** {{resultado}}

## 4. Reglas

<!-- Reglas de negocio que esta historia debe cumplir. Las que ya existen se citan por ID (REG, RES).
     Una regla nueva que valga para todo el sistema se agrega primero a la definición. -->

- {{regla}}

## 5. Dependencias técnicas

<!-- Solo citas de lo ya aprobado. Los RNF transversales del mapa aplican siempre; no se repiten aquí. -->

- **Interacciones:** {{interacciones}} <!-- Ej.: INT-01, INT-03. -->
- **Entidades y cambios de estado:** {{entidades}} <!-- Ej.: Partida, de EN_CURSO a GUARDADA. -->
- **Componentes:** {{componentes}} <!-- Ej.: COM-02. -->
- **Sistemas externos:** {{sistemas}} <!-- Si no hay, "Ninguno". -->
- **RNF propios:** {{rnf}} <!-- Los que aplican a esta historia y no son transversales. Si no hay, "Ninguno". -->

## 6. Interfaz

<!-- Solo si la historia tiene interfaz para personas. Describe el comportamiento, no el código.
     Incluir los estados que apliquen: vacío, cargando, error y éxito. -->

- **Dónde está y cómo se llega:** {{ubicacion}}
- **Qué muestra y qué permite hacer:** {{contenido_y_controles}}
- **Estados y mensajes:** {{estados}}
- **Referencia visual:** {{referencia}} <!-- Boceto o imagen, si existe. -->

## Dudas abiertas

<!-- Incluye las que aparezcan al escribir los casos de prueba. Al resolverla, la respuesta pasa a su sección
     y la fila se borra. Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, la historia no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
