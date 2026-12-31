---
name: step-03-comportamiento
description: Define las entidades, la dinámica, las reglas y las restricciones
nextStepFile: './step-04-aprobar.md'
---

## Objetivo

Completar las secciones 3, 4 y 5: qué maneja el sistema, cómo se comporta y qué nunca se rompe.

## SEQUENCE

1. **Entidades:** sacarlas de lo ya escrito y acordar un solo nombre para cada una.
2. **Acumulaciones:** preguntar qué sube o baja con el tiempo.
3. **Flujos y bucles:** contar el recorrido principal de principio a fin y buscar qué se refuerza o se compensa. No forzar bucles que no existen.
4. **Fallas:** recorrer ese camino y preguntar qué puede salir mal en cada punto y qué debería pasar entonces. Probar también qué pasa si algo se pierde o lo toma otra persona, si cambia un acceso y si algo debe borrarse de verdad.
5. **Reglas y restricciones:** separar lo que nunca se rompe (REG) de los límites con los que hay que operar (RES).
6. Aplicar "Trabajar un bloque" de las reglas de documento.

## SAVE CHECKPOINT

Secciones 3, 4 y 5 escritas y confirmadas; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
