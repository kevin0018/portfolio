const format = document.querySelector("#format");
const edit = document.querySelector("#edit");
const statusMessage = document.querySelector("#status");
const fields = [...document.querySelectorAll("[data-field]")];
const storageKey = "portfolio.cv.draft.v1";

const previousDefaults = {
  "delivery": [
    "Desarrollo aplicaciones desde cero con arquitectura hexagonal, DDD, CQRS y TDD.",
    "Desarrollé cuatro proyectos desde cero aplicando CQRS, DDD y desarrollo guiado por pruebas."
  ],
  "backend": [
    "Desarrollo APIs REST y lógica de negocio con Python, Django y Django REST Framework."
  ],
  "frontend": [
    "Creo componentes reutilizables en Vue.js y TypeScript para tablas de datos y ventanas de diálogo."
  ],
  "integration": [
    "Integro plataformas mediante APIs y XML para procesar facturas."
  ],
  "react": [
    "Migro vistas de aplicaciones legacy de Vue.js a React.",
    "Participo en la migración a React. He refactorizado dos vistas e implementado el modo oscuro."
  ],
  "dependencies": [
    "Reviso vulnerabilidades en las dependencias del proyecto y actualizo los paquetes afectados."
  ],
  "sage": [
    "Desarrollo y mantengo la extensión en C# para la sincronización bidireccional con Sage 50.",
    "Desarrollé una extensión en C# para Sage 50 que automatiza la sincronización bidireccional de datos."
  ],
  "quality": [
    "Optimizo consultas en PostgreSQL y cubro la lógica de negocio con pruebas unitarias."
  ],
  "wiki": [
    "Aplicación web para consultar partidas de League of Legends y comparar el rendimiento de dos jugadores por región."
  ],
  "huellas": [
    "Aplicación para organizar citas, registrar cuidados y consultar la cartilla de salud de una mascota."
  ],
  "job": [
    "Full Stack Developer · Inmatic"
  ]
};

const defaults = new Map(fields.map(field => [field.dataset.field, field.textContent]));

try {
  const draft = JSON.parse(localStorage.getItem(storageKey)) || {};
  for (const field of fields) {
    const value = draft[field.dataset.field];
    if (typeof value === "string" && !previousDefaults[field.dataset.field]?.includes(value)) field.textContent = value;
  }
} catch {
  // The original document also works with browser storage disabled.
}

format.addEventListener("change", () => {
  document.body.classList.toggle("ats", format.value === "ats");
});

edit.addEventListener("click", () => {
  const editing = edit.getAttribute("aria-pressed") !== "true";
  edit.setAttribute("aria-pressed", String(editing));
  edit.textContent = editing ? "Terminar edición" : "Editar texto";
  for (const field of fields) field.contentEditable = editing ? "plaintext-only" : "false";
  statusMessage.textContent = editing ? "Pulsa sobre un texto para modificarlo." : "";
  if (editing) fields[0].focus();
});

document.querySelector("main").addEventListener("input", () => {
  const draft = Object.fromEntries(fields
    .filter(field => field.innerText !== defaults.get(field.dataset.field))
    .map(field => [field.dataset.field, field.innerText]));
  try {
    localStorage.setItem(storageKey, JSON.stringify(draft));
    statusMessage.textContent = "Cambios guardados en este navegador.";
  } catch {
    statusMessage.textContent = "El navegador no permite guardar los cambios. Puedes conservarlos imprimiendo el CV.";
  }
});

document.querySelector("#print").addEventListener("click", () => window.print());
