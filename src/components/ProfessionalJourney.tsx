import { useState } from "react";
import {
  currentExperience,
  education,
  certifications,
} from "../data/professionalJourney";
import type { Language } from "../data/caseStudies";
import { NorthEastArrow } from "./HeroGraphics";

function ExperienceIdentity({ language }: { language: Language }) {
  const spanish = language === "es";
  return (
    <div className="experience-identity" data-reveal>
      <h2 id="experience-heading">{spanish ? "Experiencia." : "Experience."}</h2>
      <figure className="experience-portrait">
        <div className="experience-photo">
          <img
            src={`${import.meta.env.BASE_URL}assets/images/avatar.jpg`}
            alt=""
            width="800"
            height="800"
            loading="lazy"
          />
          <span>Kevin Hernández</span>
        </div>
        <svg className="experience-rays" viewBox="0 0 50 55" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
          <path d="M6 48 26 49 M11 20 31 34 M37 5 42 23" />
        </svg>
        <svg className="experience-spark" viewBox="0 0 50 60" aria-hidden="true">
          <path d="M0 30 Q20 25 25 0Q30 25 50 30Q30 35 25 60Q20 35 0 30" />
        </svg>
      </figure>
      <a
        className="experience-cv"
        href={`${import.meta.env.BASE_URL}cv/Kevin-Hernandez-Deras-CV-Visual${spanish ? "" : "-EN"}.pdf`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {spanish ? "Ver CV" : "View CV"} <NorthEastArrow />
      </a>
    </div>
  );
}

export function ProfessionalJourney({ language }: { language: Language }) {
  const [active, setActive] = useState<number | null>(0);
  const spanish = language === "es";
  return (
    <>
      <section
        className="experience-section"
        id="experiencia"
        aria-labelledby="experience-heading"
      >
        <ExperienceIdentity language={language} />
        <div className="experience-details" data-reveal>
          <h3>
            {currentExperience.role} <span>{spanish ? "en" : "at"}</span> {currentExperience.company}
          </h3>
          <p className="experience-meta">
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M7 3v4m10-4v4M3 10h18" />
              </svg>
              {currentExperience.period[language]}
            </span>
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {currentExperience.location[language]}
            </span>
          </p>
          <p className="experience-intro">
            {spanish ? (
              <>
                Diseño APIs con <strong>Python y Django REST Framework</strong>,
                modelo datos en <strong>PostgreSQL</strong> y desarrollo interfaces
                con <strong>React, Vue y TypeScript</strong>. También conecto
                aplicaciones entre sí y automatizo la extracción de datos de documentos.
              </>
            ) : (
              <>
                I design APIs with <strong>Python and Django REST Framework</strong>,
                model data in <strong>PostgreSQL</strong> and build interfaces
                with <strong>React, Vue and TypeScript</strong>. I also connect
                applications and automate data extraction from documents.
              </>
            )}
          </p>
          {currentExperience.responsibilities.map((item, index) => {
            const expanded = active === index;
            return (
              <div className="practice-item" key={item.area.en}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`practice-${index}`}
                  onClick={() => setActive(expanded ? null : index)}
                >
                  {item.area[language]}
                  <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                </button>
                <div
                  id={`practice-${index}`}
                  className="practice-item__body"
                  aria-hidden={!expanded}
                  inert={!expanded}
                >
                  <div className="practice-item__content">
                    <p>{item.detail[language]}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section
        className="education-section page-gutter"
        id="formacion"
        aria-labelledby="education-heading"
      >
        <h2 className="section-heading" id="education-heading" data-reveal>
          {language === "es" ? "Formación" : "Education"}
        </h2>
        <div className="education-records">
          {education.map((item) => (
            <article key={item.institution} data-reveal>
              <p>{item.period[language]}</p>
              <h3>
                {item.institution.includes("Oberta")
                  ? language === "es"
                    ? "Ingeniería Informática"
                    : "Computer Engineering"
                  : language === "es"
                    ? "Desarrollo web"
                    : "Web Development"}
              </h3>
              <p>{item.qualification[language]}</p>
              <strong>{item.institution}</strong>
              <p>{item.detail[language]}</p>
            </article>
          ))}
        </div>
        <div className="certification-line" data-reveal>
          <h3>
            {language === "es"
              ? "Certificaciones DevOps"
              : "DevOps certifications"}
          </h3>
          <div>
            <p>University of California, Davis</p>
            <ul>
              {certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
