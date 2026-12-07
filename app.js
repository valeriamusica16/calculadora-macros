const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");
const error = document.getElementById("error");

const GRAMOS_PROTEINA_POR_KG = 2;
const KCAL_POR_GRAMO_PROTEINA = 4;
const KCAL_POR_GRAMO_CARBOHIDRATO = 4;
const KCAL_POR_GRAMO_GRASA = 9;
const PORCENTAJE_GRASA = 0.25;

function leerNumero(campo) {
  return Number(formulario.elements[campo].value);
}

function datosValidos({ edad, peso, altura }) {
  return edad >= 14 && edad <= 90
    && peso >= 30 && peso <= 250
    && altura >= 120 && altura <= 230;
}

function tasaMetabolicaBasal({ sexo, edad, peso, altura }) {
  const base = 10 * peso + 6.25 * altura - 5 * edad;
  return sexo === "hombre" ? base + 5 : base - 161;
}

function caloriasObjetivo({ sexo, edad, peso, altura, actividad, objetivo }) {
  const gastoTotal = tasaMetabolicaBasal({ sexo, edad, peso, altura }) * actividad;
  return Math.round(gastoTotal * (1 + objetivo));
}

function distribuirMacros(kcal, peso) {
  const proteinaGramos = Math.round(peso * GRAMOS_PROTEINA_POR_KG);
  const grasaGramos = Math.round((kcal * PORCENTAJE_GRASA) / KCAL_POR_GRAMO_GRASA);
  const kcalRestantes = kcal - proteinaGramos * KCAL_POR_GRAMO_PROTEINA - grasaGramos * KCAL_POR_GRAMO_GRASA;
  const carbohidratosGramos = Math.max(0, Math.round(kcalRestantes / KCAL_POR_GRAMO_CARBOHIDRATO));
  return { proteinaGramos, carbohidratosGramos, grasaGramos };
}

function mostrarResultado(kcal, macros) {
  document.getElementById("kcal").textContent = `${kcal} kcal`;
  document.getElementById("proteina").textContent = `${macros.proteinaGramos} g`;
  document.getElementById("carbohidratos").textContent = `${macros.carbohidratosGramos} g`;
  document.getElementById("grasas").textContent = `${macros.grasaGramos} g`;
  resultado.hidden = false;
}

function mostrarError(mensaje) {
  error.textContent = mensaje;
  error.hidden = false;
  resultado.hidden = true;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const datos = {
    sexo: formulario.elements.sexo.value,
    edad: leerNumero("edad"),
    peso: leerNumero("peso"),
    altura: leerNumero("altura"),
    actividad: leerNumero("actividad"),
    objetivo: leerNumero("objetivo"),
  };

  if (!datosValidos(datos)) {
    mostrarError("Revisa edad, peso y altura. Deben estar dentro de los rangos indicados.");
    return;
  }

  error.hidden = true;
  const kcal = caloriasObjetivo(datos);
  mostrarResultado(kcal, distribuirMacros(kcal, datos.peso));
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js");
  });
}
