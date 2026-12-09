import { useState } from "react";
import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { projects } from "../data/content.js";
import { useSectionTracking } from "../hook/useSectionTracking.jsx";

export function ProjectsPanel() {
  const sectionRef = useSectionTracking("painel_projetos_view");
  const [activeProject, setActiveProject] = useState("ops");
  const project = projects[activeProject];

  return (
    <section ref={sectionRef} className="product-panel section-shell" id="processo">
      <Reveal className="panel-board">
        <div className="panel-heading">
          <FadeText className="eyebrow">PROJETOS</FadeText>
          <FadeText as="h2">Projetos reinventados como módulos de um SaaS.</FadeText>
        </div>

        <div className="project-tabs" role="tablist" aria-label="Projetos">
          {Object.entries(projects).map(([key, item], index) => (
            <button
              className={`project-tab ${activeProject === key ? "active" : ""}`}
              type="button"
              style={{ "--item-index": index, "--word-base-delay": `${index * 60}ms` }}
              onClick={() => setActiveProject(key)}
              key={key}
            >
              <FadeText>{item.tab}</FadeText>
            </button>
          ))}
        </div>

        <div className="panel-grid" key={activeProject}>
          <article className="panel-tile large-tile" style={{ "--item-index": 0 }}>
            <span>{project.type}</span>
            <FadeText as="h3">{project.name}</FadeText>
            <div className="mini-dashboard">
              <div></div>
              <div></div>
              <div></div>
            </div>
          </article>
          <article className="panel-tile pastel-blue" style={{ "--item-index": 1 }}>
            <span>Impacto</span>
            <strong>{project.impact}</strong>
            <FadeText as="p">{project.impactCopy}</FadeText>
          </article>
          <article className="panel-tile pastel-rose" style={{ "--item-index": 2 }}>
            <span>Stack</span>
            <strong>{project.stack}</strong>
            <FadeText as="p">{project.stackCopy}</FadeText>
          </article>
          <article className="panel-tile pastel-yellow" style={{ "--item-index": 3 }}>
            <span>Status</span>
            <strong>{project.status}</strong>
            <FadeText as="p">{project.statusCopy}</FadeText>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
