// script.js
const frases = [
  "Temoaya, donde la tradición otomí vive.",
  "Descubre la magia de los tapetes artesanales.",
  "Respira la naturaleza en los bosques de Temoaya.",
  "kinde, mö’kjä",//"Buenas Tardes" en otomí
  "Un rincón cultural en el corazón del Estado de México."
];

document.getElementById("btnFrase").addEventListener("click", () => {
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  document.getElementById("frase").textContent = fraseAleatoria;
});