import {
  huellasCaseStudy,
  imageForLanguage,
  pokeShopCaseStudy,
  travelBlogCaseStudy,
  wikiLolCaseStudy,
  type CaseStudy,
  type Language,
} from "../data/caseStudies";
import { projectScenes } from "../data/projectScenes";
import { NorthEastArrow } from "./HeroGraphics";

type ProjectProps = { project: CaseStudy; language: Language };
const caseLabels = { es: "Ver caso", en: "View case study" };

function ProjectPreview({ project, language }: ProjectProps) {
  const images = projectScenes[project.slug].images;
  const [main, detail] = images ?? [project.image];
  const label = caseLabels[language];

  return (
    <a className="work-preview" href={`#${project.slug}`} aria-label={`${label}: ${project.name}`}>
      <img className="work-preview__main" src={imageForLanguage(main, language)} alt="" loading="lazy" />
      {detail && <img className="work-preview__detail" src={imageForLanguage(detail, language)} alt="" loading="lazy" />}
    </a>
  );
}

function ProjectCard({ project, language, featured = false }: ProjectProps & { featured?: boolean }) {
  const label = caseLabels[language];

  return (
    <article className={`work-project work-project--${project.slug}${featured ? " work-project--featured" : ""}`}>
      <ProjectPreview project={project} language={language} />
      <div className="work-project__copy">
        <h3>{project.name}</h3>
        {featured && <p className="work-project__descriptor">{project.descriptor[language]}</p>}
        <p className="work-project__description">{projectScenes[project.slug].description[language]}</p>
        <p className="work-stack">{project.stack.slice(0, featured ? 4 : 3).join(" · ")}</p>
        <div className="work-links">
          <a className="work-open" href={`#${project.slug}`} aria-label={`${label}: ${project.name}`}>
            {label}<span aria-hidden="true">→</span>
          </a>
          <a href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`GitHub: ${project.name}`}>
            GitHub<NorthEastArrow />
          </a>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork({ language }: { language: Language }) {
  return (
    <section className="work-selection" id="proyectos" aria-labelledby="work-heading">
      <div className="work-selection__inner">
        <header className="work-selection__heading">
          <h2 id="work-heading"><span>{language === "es" ? "Proyectos" : "Projects"}</span></h2>
        </header>
        <div className="work-gallery">
          {[huellasCaseStudy, pokeShopCaseStudy].map(project => (
            <ProjectCard key={project.slug} project={project} language={language} featured />
          ))}
        </div>
        <div className="work-gallery work-gallery--compact">
          {[wikiLolCaseStudy, travelBlogCaseStudy].map(project => (
            <ProjectCard key={project.slug} project={project} language={language} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectStage({ language }: { language: Language }) { return <SelectedWork language={language} />; }
