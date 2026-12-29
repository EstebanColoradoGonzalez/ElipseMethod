<!--
ENTRADAS
- Lo que cuenta el usuario, con capturas, mensajes o registros si los tiene.
- Bugs anteriores, para detectar repetidos.

CRITERIOS
- Describe lo que se observó, sin suponer la causa ni proponer una solución.
- Lo esperado cita la historia, el criterio o el requisito que lo define. Si ninguno lo define, se dice.
- Los pasos permiten que otra persona repita la falla, con datos concretos.
- Lo que no se sabe queda como "Sin confirmar"; no se inventa.
- No contiene contraseñas, claves ni datos personales reales.
- Los comentarios de esta plantilla no pasan al documento.
-->

# Reporte: {{BUG-NNN}} {{titulo}}

## 1. Qué pasa

- **Ocurre:** {{comportamiento_actual}}
- **Se esperaba:** {{comportamiento_esperado}} <!-- Ej.: CA-02 de US-003. -->
- **Impacto:** {{impacto}} <!-- A quién afecta y qué le impide hacer. -->

## 2. Cómo reproducirlo

- **Entorno:** {{entorno}} <!-- Dónde ocurrió y con qué versión, navegador o equipo. -->
- **Frecuencia:** {{frecuencia}} <!-- Siempre, a veces o una sola vez. -->
- **Datos usados:** {{datos}}

1. {{paso}}

## 3. Evidencia

<!-- Mensajes, registros o capturas. Las imágenes se guardan en la carpeta del bug.
     Si no hay, escribir "Sin evidencia". -->

{{evidencia}}

## 4. Bugs relacionados

<!-- Los anteriores con síntomas parecidos. Si no hay, "Ninguno". -->

- {{bug}}
