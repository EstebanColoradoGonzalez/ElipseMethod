---
estado: borrador
actualizado: {{fecha}}
aprobado:
pasos-completados: []
---

<!--
ENTRADAS
- Especificación de requisitos (#2) y blueprint de arquitectura (#5), aprobados.
- Respuestas del usuario: qué quiere tener funcionando primero.

CRITERIOS
- Cada RF está cubierto por al menos una historia, y ninguna historia carece de requisito.
- Cada RNF está en una historia o en las restricciones transversales.
- Las épicas siguen el recorrido de quien usa el sistema, no las capas técnicas. La de estabilización es la excepción.
- Cada historia entrega algo que se puede usar o comprobar, y no se divide en "parte visual" y "parte interna".
- Los bugs se agregan solo en la épica de estabilización, con su ID y el requisito que se incumplía.
  No entran a los grupos, y agregarlos no quita la aprobación del mapa.
- Cada historia aparece en un solo grupo, y las que necesita están antes que ella.
- La primera historia deja el sistema funcionando de punta a punta con lo mínimo.
- Los requisitos esenciales se completan antes que los posteriores.
- No hay fechas, estimaciones ni sprints.
- Las historias se numeran en el orden de construcción. Los ID no se repiten, y solo cambian los de historias pendientes sin carpeta.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Mapa de historias: {{nombre_sistema}}

> Divide los [requisitos](../definition/requirements-specification.md) en historias y define en qué orden se construyen. El detalle de cada una vive en su carpeta.

## 1. Épicas

<!-- Las etapas del recorrido de quien usa el sistema, en el orden en que ocurren.
     Ej.: | EPIC-01 | Empezar a jugar | Crear un perfil y comenzar la primera partida. |
     La épica "Estabilización" se agrega al final, con el primer bug que necesite corrección. -->

| ID | Épica | Qué permite hacer |
|----|-------|-------------------|
| EPIC-01 | {{epica}} | {{descripcion}} |

## 2. Historias

<!-- Una tabla por épica. El título es una acción concreta. Ej.: Guardar la partida.
     Depende de: las historias que deben estar terminadas antes. Si no hay, "Ninguna".
     Estado: pendiente, detallada, planeada o terminada. Manda el index.md de la historia; aquí solo se refleja.
     El ID se enlaza a ./US-NNN-<slug>/index.md cuando la carpeta exista.
     En la épica de estabilización, el ID es BUG-NNN y se enlaza a ../bugs/BUG-NNN-<slug>/index.md.
     Al dividir una historia, la original conserva su ID con menos alcance, las nuevas toman los que le siguen
     y se corren los de las posteriores pendientes. -->

### EPIC-01: {{epica}}

| ID | Historia | Requisitos | Depende de | Estado |
|----|----------|------------|------------|--------|
| US-001 | {{titulo}} | {{requisitos}} | {{dependencias}} | pendiente |

## 3. Orden de construcción

<!-- Grupos en el orden en que se construyen. Cada uno entrega algo utilizable por sí mismo.
     La siguiente historia es siempre la primera que no esté terminada, salvo que haya un bug abierto: ese va antes. -->

### Grupo 1: {{nombre_grupo}}

**Al terminarlo se puede:** {{valor}}

1. US-001: {{titulo}}

## 4. Restricciones transversales

<!-- Los RNF que toda historia debe cumplir. El texto vive en los requisitos; aquí se dice cómo afectan a una historia.
     Ej.: | RNF-03 | Toda pantalla nueva se puede usar solo con el teclado. |
     Si no hay, escribir "No aplica" y el motivo. -->

| Requisito | Qué exige a cada historia |
|-----------|---------------------------|
| {{rnf}} | {{exigencia}} |

## Dudas abiertas

<!-- Toda hipótesis se registra aquí. Al resolverla, la respuesta pasa a su sección y la fila se borra.
     Sin filas, escribir "Sin dudas abiertas". Con dudas abiertas, el documento no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
