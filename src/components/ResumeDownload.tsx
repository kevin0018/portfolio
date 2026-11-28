import { useRef } from "react";
import type { Language } from "../data/caseStudies";

export function ResumeDownload({ language }: { language: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const spanish = language === "es";
  const formats = [
    {
      suffix: "ATS",
      title: spanish ? "CV para ATS" : "ATS-friendly CV",
      detail: spanish ? "Texto en una columna para importar los datos del CV." : "Single-column text for importing candidate details.",
    },
    {
      suffix: "Visual",
      title: spanish ? "CV visual" : "Visual CV",
      detail: spanish ? "Con fotografía y capturas de proyectos." : "Includes a portrait and project screenshots.",
    },
  ];

  return (
    <>
      <button className="resume-trigger" type="button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        {spanish ? "Descargar CV" : "Download CV"}
      </button>
      <dialog ref={dialog} className="resume-dialog" aria-labelledby="resume-heading">
        <h2 id="resume-heading">{spanish ? "CV de Kevin Hernández Deras" : "Kevin Hernández Deras’ CV"}</h2>
        <p>{spanish ? "Descargar en PDF · Español" : "Download PDF · English"}</p>
        {formats.map(({ suffix, title, detail }) => (
          <a key={suffix} download href={`${import.meta.env.BASE_URL}cv/Kevin-Hernandez-Deras-CV-${suffix}${spanish ? "" : "-EN"}.pdf`}
            onClick={() => dialog.current?.close()}>
            <strong>{title}</strong><span>{detail}</span>
          </a>
        ))}
        <form method="dialog"><button type="submit">{spanish ? "Cerrar" : "Close"}</button></form>
      </dialog>
    </>
  );
}
