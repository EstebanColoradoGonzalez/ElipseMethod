<!--
ENTRADAS
- story.md de esta historia, con sus criterios y reglas.
- Restricciones transversales del mapa (#7).
- En un bug, su diagnosis.md.

CRITERIOS
- Cada criterio (CA), cada regla y cada restricción transversal que aplique tiene al menos un caso.
- Cada caso comprueba un comportamiento distinto. Si solo cambian los datos, es el mismo caso con más filas.
- Los datos son concretos y creíbles, nunca "un valor válido", y no son datos personales reales.
- El resultado esperado sale de la historia. Si no está ahí, no se inventa: es una duda en story.md.
- Usa lenguaje funcional, sin herramientas ni código.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Casos de prueba: {{id}}

> Comprueban lo que promete [story.md](./story.md).

## 1. Datos base

<!-- Usuarios, roles y datos que varios casos comparten. Si no hay, escribir "No aplica" y el motivo. -->

{{datos_base}}

## 2. Cobertura

| Criterio o regla | Casos |
|------------------|-------|
| CA-01 | QA-01 |

## 3. Casos

<!-- Técnicas según lo que pida la historia:
     - Rangos, tamaños o formatos: valores en el límite y justo fuera de él.
     - Condiciones que se combinan: un caso por combinación con resultado distinto.
     - Estados: transiciones permitidas y al menos una no permitida.
     - Permisos: con y sin autorización.
     - Sistemas externos: responde, no responde y responde mal.
     - Acciones que se pueden repetir: hacerla dos veces no duplica el efecto. -->

### QA-01: {{comportamiento}}

- **Cubre:** {{criterio_o_regla}}
- **Prioridad:** {{prioridad}} <!-- alta: sin esto la historia no sirve; normal: el resto. -->
- **Datos:** {{datos}}
- **Pasos:** {{pasos}}
- **Resultado esperado:** {{resultado}}
