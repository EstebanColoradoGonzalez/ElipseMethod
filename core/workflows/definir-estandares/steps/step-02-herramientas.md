---
name: step-02-herramientas
description: Define las herramientas y los comandos del proyecto
nextStepFile: './step-03-reglas.md'
---

## Objetivo

Completar la sección 1: qué revisa el código de forma automática y cómo se ejecuta cada cosa.

## SEQUENCE

1. **Herramientas:** proponer las habituales para las tecnologías del blueprint, con su configuración recomendada. Acordar solo los ajustes que se aparten de ella.
2. **Comandos:** escribir los de cada acción. Los de pruebas, lint y build deben terminar solos y avisar si algo falla. "Verificar todo" y "Recorrer la aplicación" son scripts del proyecto: muestran solo fallas y un resumen, guardan el registro en un archivo y terminan con error si algo falla. El recorrido permite elegir casos, tiene un modo rápido para usar mientras se construye y, si algo tarda en arrancar, puede dejarlo encendido entre una ejecución y otra. Acordar cuánto puede tardar cada script. Preguntar con qué herramienta ejecuta el usuario la aplicación y cuándo la prueba: en cada historia, en cada grupo o al final. Lo que pueda cambiar el diseño se comprueba siempre antes de cerrar su historia.
3. Comprobar en la documentación oficial que los comandos corresponden a las versiones del blueprint. Si no se puede, registrarlo como duda.
4. Si el proyecto aún no tiene código, decir que la primera historia los deja funcionando.
5. Aplicar "Trabajar un bloque" de las reglas de documento.

## SAVE CHECKPOINT

Sección 1 escrita y confirmada; este step en `pasos-completados`.

## NEXT

Cargar: `{nextStepFile}`
