import { useRef } from "react";
import type { Language } from "../data/caseStudies";

export function ResumeDownload({ language }: { language: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const spanish = language === "es";
  const formats = [
    {
      suffix: "ATS",
      title: spanish ? "CV esencial (ATS)" : "Essential résumé (ATS)",
      detail: spanish ? "Una columna de texto para portales de empleo." : "A single text column for job applications.",
    },
    {
      suffix: "Visual",
      title: spanish ? "CV visual" : "Visual résumé",
      detail: spanish ? "Con fotografía y capturas de proyectos." : "Includes a portrait and project screenshots.",
    },
  ];

  return (
    <>
      <button className="resume-trigger" type="button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        {spanish ? "Descargar CV" : "Download résumé"}
      </button>
      <dialog ref={dialog} className="resume-dialog" aria-labelledby="resume-heading">
        <h2 id="resume-heading">{spanish ? "Elige tu versión del CV" : "Choose a résumé format"}</h2>
        <p>{spanish ? "Ambos PDF están en español." : "Both PDFs are in English."}</p>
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
