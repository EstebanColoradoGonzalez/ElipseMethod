---
estado: borrador
actualizado: {{fecha}}
aprobado:
pasos-completados: []
---

<!--
ENTRADAS
- Blueprint de arquitectura (#5), aprobado: tecnologías, componentes y estructura del código.
- Glosario de los requisitos (#2), para los nombres del dominio.
- Respuestas del usuario: costumbres y preferencias.

CRITERIOS
- Todas las reglas son obligatorias, y cada una se puede comprobar leyendo el código o con una herramienta.
- Cada regla tiene un ID que no se repite ni se reutiliza.
- Lo que una herramienta aplica sola no se repite como regla.
- Las reglas siguen las convenciones habituales del lenguaje elegido, o se explica por qué no.
- Si varios programas comparten datos, como archivos o mensajes, sus nombres exactos están fijados.
- Las reglas de dependencias coinciden con los componentes del blueprint.
- Los comandos corresponden a las tecnologías del blueprint, y hay al menos uno para pruebas y uno para build,
  o se explica por qué no.
- Hay ejemplos solo donde la regla se presta a confusión.
- Toda sección que no aplica dice "No aplica" y por qué.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Estándares de código: {{nombre_sistema}}

> Reglas obligatorias para escribir y revisar el código. Parten del [blueprint de arquitectura](./architecture-blueprint.md). El plan de cada historia cita las que aplican, y la revisión comprueba que se cumplan.

## 1. Herramientas y comandos

### 1.1. Herramientas

<!-- Las que formatean y analizan el código. La configuración vive en su archivo, no aquí. -->

| Uso | Herramienta | Archivo de configuración | Ajustes acordados |
|-----|-------------|--------------------------|-------------------|
| Formato | {{herramienta}} | {{archivo}} | {{ajustes}} |
| Lint | {{herramienta}} | {{archivo}} | {{ajustes}} |

### 1.2. Comandos

<!-- Se ejecutan desde la raíz del proyecto y terminan solos, salvo el de ejecutar.
     "Verificar todo" ejecuta formato, lint, pruebas y build. "Recorrer la aplicación" la usa como lo haría una persona.
     Son scripts del proyecto: muestran solo fallas y un resumen, guardan el registro en un archivo
     y terminan con error si algo falla. El recorrido permite elegir casos y tiene un modo rápido.
     Si una acción no existe en el proyecto, escribir "No aplica" y el motivo. -->

| Acción | Comando |
|--------|---------|
| Instalar dependencias | {{comando}} |
| Ejecutar | {{comando}} |
| Formatear | {{comando}} |
| Lint | {{comando}} |
| Pruebas de un archivo | {{comando}} |
| Todas las pruebas | {{comando}} |
| Build | {{comando}} |
| Verificar todo | {{script}} |
| Recorrer la aplicación: casos elegidos | {{script}} |
| Recorrer la aplicación: modo rápido | {{script}} |
| Recorrer la aplicación: completo | {{script}} |

- **Tiempo máximo:** verificar, {{tiempo}}; recorrido rápido, {{tiempo}}; recorrido completo, {{tiempo}}.
- **El usuario ejecuta con:** {{herramienta_del_usuario}}
- **El usuario prueba:** {{en_cada_historia_en_cada_grupo_o_al_final}}. Lo que pueda cambiar el diseño se comprueba siempre antes de cerrar su historia.

## 2. Nombres

<!-- Cubrir: idioma del código y de los comentarios, variables, funciones, constantes, clases o tipos,
     archivos y carpetas, y sufijos o prefijos que indican el papel de cada pieza.
     Los conceptos del dominio usan los términos del glosario.
     Ej.: | EST-01 | Los archivos se nombran en minúsculas con guion medio. | Lint | -->

| ID | Regla | Cómo se comprueba |
|----|-------|-------------------|
| EST-01 | {{regla}} | {{comprobacion}} |

## 3. Organización del código

<!-- Lo que el formateador no resuelve: orden dentro de un archivo, orden de las importaciones,
     tamaño razonable de una función, cuándo comentar. -->

| ID | Regla | Cómo se comprueba |
|----|-------|-------------------|
| EST-02 | {{regla}} | {{comprobacion}} |

## 4. Arquitectura en el código

<!-- Cubrir:
     - Dependencias: qué carpeta o componente no puede importar a cuál. Ej.: el dominio no importa infraestructura.
     - Estado: qué se puede modificar y dónde vive el estado compartido.
     - Errores: cómo se lanzan, se capturan, se registran y se convierten en los códigos ERR del contrato.
     - Seguridad: nada de claves en el código; toda entrada externa se valida. -->

| ID | Regla | Cómo se comprueba |
|----|-------|-------------------|
| EST-03 | {{regla}} | {{comprobacion}} |
| EST-04 | No se agregan dependencias que no estén en el blueprint sin aprobación del usuario. | Revisión |

## 5. Pruebas

<!-- Cubrir: qué se prueba siempre, estructura de cada prueba (preparar, actuar, comprobar), nombres,
     dónde viven, qué se puede simular y qué se prueba con la implementación real, y cómo se crean los datos.
     El nombre o un comentario de la prueba cita el caso de prueba que cubre. Ej.: QA-02. -->

| ID | Regla | Cómo se comprueba |
|----|-------|-------------------|
| EST-05 | {{regla}} | {{comprobacion}} |

## 6. Ejemplos

<!-- Solo para reglas que se prestan a confusión, con código del lenguaje del proyecto.
     Si ninguna lo necesita, escribir "No aplica" y el motivo. -->

### {{id_regla}}: {{tema}}

```{{lenguaje}}
// Correcto
{{ejemplo_correcto}}

// Incorrecto
{{ejemplo_incorrecto}}
```

## Dudas abiertas

<!-- Toda hipótesis se registra aquí. Al resolverla, la respuesta pasa a su sección y la fila se borra.
     Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, el documento no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
