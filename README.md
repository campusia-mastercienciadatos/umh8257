# umh8257 · Técnicas para la visualización de los datos

Laboratorios interactivos de apoyo a **Técnicas para la visualización de los datos** (UMH 8257, obligatoria, 4,5 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8257/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`capas`, `histo`, `caja`, `ojo`, `color`, `foco`, `logar`, `tapado`).

> *English summary.* Eight visualisation labs with the R code in view: build charts in layers, measure your own eye, change the width of a histogram, see what a box plot hides, choose colours everyone can tell apart, remove what is superfluous and uncover clouds of points. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| Monta tu gráfico | Elige variables y geometría, y mira el código que sale. | 4 tipos | 3 |
| Una montaña o dos | Cambia la anchura de las barras y cambia la historia. | 4 tipos | 3 |
| Lo que la caja se calla | Mueve nueve datos y mira qué nota la caja y qué no. | 4 tipos | 3 |
| Mide tu ojo | Estima proporciones con barras, sectores y círculos. | 4 tipos | 3 |
| Colores que todos vean | Prueba paletas y míralas como las vería otra persona. | 4 tipos | 3 |
| Quita hasta que se entienda | Limpia un gráfico recargado y dirige la mirada. | 4 tipos | 3 |
| Sumar o multiplicar | Compara dos crecimientos en escala normal y logarítmica. | 4 tipos | 3 |
| Hay un grupo escondido | Encuentra lo que tapan miles de puntos. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 16/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- La guía tiene tres unidades (gráficos básicos en R, formato y gráficos avanzados) y cuatro resultados de aprendizaje; la app reparte sus ocho laboratorios entre las tres.
- El examen final es práctico, con ordenador y unas tres horas, y pesa un 60 %. Los dos casos prácticos suman el 40 %. La app no sustituye escribir código: enseña el de cada gráfico para copiarlo y ejecutarlo en RStudio.
- La evaluación menciona la participación en seminarios, pero los pesos detallados ya suman 100 sin ella: conviene aclararlo.
- La descripción incluye diseño de interacción, que no tiene unidad propia.
- «Conocer» herramientas y gráficos no es observable; la app lo concreta en elegir, medir y corregir gráficos.

## Límites

- No ejecuta R: los gráficos se dibujan en el navegador e imitan a ggplot2.
- El laboratorio de percepción mide unas pocas estimaciones propias; no es un experimento controlado.
- La simulación de color usa un modelo publicado para un solo tipo de daltonismo.
- No trabaja mapas, redes ni gráficos interactivos.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Marina Leal Palazón ([0000-0001-7993-3695](https://orcid.org/0000-0001-7993-3695)), Universidad Miguel Hernández de Elche
- Sofía Rodríguez Ballesteros ([0000-0001-9755-9684](https://orcid.org/0000-0001-9755-9684)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Leal Palazón, M., Rodríguez Ballesteros, S. (2026). *umh8257: interactive labs for Data visualization techniques (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769817 Metadatos en `CITATION.cff`.
