<!--
ENTRADAS
- report.md de este bug.
- Código, pruebas y registros relacionados con la falla.
- Documentos aprobados (#1 a #7), y la historia de origen con su plan.

CRITERIOS
- La falla se reprodujo, o se explica por qué no se pudo y qué evidencia la sustituye.
- Cada eslabón de la causa tiene evidencia real: archivo, registro o prueba. Sin ella, es una hipótesis y va a dudas.
- La causa raíz explica todos los síntomas del reporte y se puede corregir.
- Se buscó la misma causa en otras partes del código.
- El resultado es uno solo de los cuatro posibles.
- La corrección se describe como enfoque; las tareas van en plan.md.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Diagnóstico: {{BUG-NNN}} {{titulo}}

## 1. Resultado

<!-- Uno de estos:
     - Error de código: el código no cumple lo aprobado. Se crea la historia de corrección.
     - Error en un documento: primero se corrige ese documento, y luego el código.
     - Funcionalidad nueva: lo pedido nunca se definió. Pasa a requisitos y al mapa; el bug se descarta.
     - No es un error: funciona como se definió, está repetido o no se pudo comprobar. El bug se descarta. -->

**{{resultado}}:** {{motivo}}

## 2. Reproducción

{{como_se_reprodujo}}

## 3. Causa raíz

<!-- Preguntar "por qué" hasta llegar a algo que se pueda corregir; no hace falta un número fijo de veces. -->

| # | Por qué | Evidencia |
|---|---------|-----------|
| 1 | {{causa}} | {{evidencia}} |

**Causa raíz:** {{causa_raiz}}

**Historia de origen:** {{US-NNN}} <!-- Si no viene de ninguna, "Ninguna" y el motivo. -->

**Por qué no se detectó antes:** {{motivo}} <!-- Ej.: qa.md no incluía una partida sin inventario. -->

## 4. Alcance

- **Componentes y archivos afectados:** {{componentes}} <!-- Ej.: COM-02, `src/partidas/guardar.ts`. -->
- **Otros lugares con la misma causa:** {{lugares}} <!-- Si no hay, "Ninguno". -->
- **Datos ya dañados:** {{datos}} <!-- Si hay, cómo se reparan. Si no, "Ninguno". -->
- **Documentos por corregir:** {{documentos}} <!-- Si no hay, "Ninguno". -->

## 5. Corrección propuesta

- **Enfoque:** {{enfoque}}
- **Lo que debe seguir funcionando:** {{no_regresion}}
- **Riesgos:** {{riesgos}} <!-- Si no hay, "Ninguno". -->

## Dudas abiertas

<!-- Al resolverla, la respuesta pasa a su sección y la fila se borra. Sin filas, escribir "Sin dudas abiertas".
     Con dudas abiertas, el diagnóstico no se aprueba. -->

| # | Duda o hipótesis | Sección | Qué falta para resolverla |
|---|------------------|---------|---------------------------|
| 1 | {{duda}} | {{seccion}} | {{que_falta}} |
