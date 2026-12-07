# Calculadora de macros (PWA)

App web instalable que calcula las calorías diarias y los gramos de proteína, carbohidratos y grasas según tu sexo, edad, peso, altura, nivel de actividad y objetivo.

## Características

- Cálculo con la fórmula Mifflin-St Jeor (tasa metabólica basal) ajustada por nivel de actividad.
- Objetivos: mantener peso, perder grasa (−20 %) o ganar músculo (+10 %).
- Reparto de macros: 2 g de proteína por kg de peso, 25 % de las calorías en grasas y el resto en carbohidratos.
- Validación de datos de entrada.
- Instalable en el móvil o el computador (PWA) y funciona sin conexión gracias al service worker.
- Sin dependencias: HTML, CSS y JavaScript puro.

## Cómo probarla

1. Descarga o clona el repositorio.
2. Abre `index.html` con un servidor local, por ejemplo:

   ```bash
   npx serve .
   ```

   Los service workers requieren `https` o `localhost`, así que no basta con abrir el archivo directamente.

3. En el navegador, usa "Instalar aplicación" para añadirla a tu pantalla de inicio.

## Estructura

- `index.html`: formulario y resultados.
- `app.js`: cálculos y manejo del formulario.
- `styles.css`: diseño responsivo.
- `manifest.webmanifest`: datos de instalación de la app.
- `sw.js`: caché para uso sin conexión.

## Aviso

Es un cálculo orientativo y no reemplaza la recomendación de un profesional de la salud.
