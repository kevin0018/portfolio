const format = document.querySelector("#format");
const edit = document.querySelector("#edit");
const statusMessage = document.querySelector("#status");
const fields = [...document.querySelectorAll("[data-field]")];
const storageKey = "portfolio.cv.draft.v1";

try {
  const draft = JSON.parse(localStorage.getItem(storageKey)) || {};
  if (draft.job === "Full Stack Developer · Inmatic") delete draft.job;
  if (draft.react === "Participo en la migración a React. He refactorizado dos vistas e implementado el modo oscuro.") delete draft.react;
  if (draft.delivery === "Desarrollé cuatro proyectos desde cero aplicando CQRS, DDD y desarrollo guiado por pruebas.") delete draft.delivery;
  if (draft.sage === "Desarrollé una extensión en C# para Sage 50 que automatiza la sincronización bidireccional de datos.") delete draft.sage;
  for (const field of fields) {
    const value = draft[field.dataset.field];
    if (typeof value === "string") field.textContent = value;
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
  const draft = Object.fromEntries(fields.map(field => [field.dataset.field, field.innerText]));
  try {
    localStorage.setItem(storageKey, JSON.stringify(draft));
    statusMessage.textContent = "Cambios guardados en este navegador.";
  } catch {
    statusMessage.textContent = "El navegador no permite guardar los cambios. Puedes conservarlos imprimiendo el CV.";
  }
});

document.querySelector("#print").addEventListener("click", () => window.print());
