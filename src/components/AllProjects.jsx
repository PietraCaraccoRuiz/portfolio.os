import { useEffect, useRef, useState } from "react";
import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { projects } from "../data/content.js";
import { useSectionTracking } from "../hook/useSectionTracking.jsx";

const projectVisuals = {
  ops: {
    accent: "blue",
    stat: "Velocidade",
    scope: "Painel para acompanhar prioridades, indicadores e andamento em uma tela clara.",
  },
  portal: {
    accent: "rose",
    stat: "Fluxo",
    scope: "Area logada com estados vazios, navegacao simples e menos dependencia de mensagens.",
  },
  flow: {
    accent: "yellow",
    stat: "Automacao",
    scope: "Motor de integracoes para webhooks, alertas e rotinas que tiram trabalho manual do caminho.",
  },
};

export function AllProjects() {
  const sectionRef = useSectionTracking("projetos_view");
  const projectEntries = Object.entries(projects);
  const [activeProject, setActiveProject] = useState(projectEntries[0][0]);
  const activeIndex = projectEntries.findIndex(([key]) => key === activeProject);
  const active = projects[activeProject];
  const activeVisual = projectVisuals[activeProject];
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveProject(entry.target.dataset.project);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );

    stepRefs.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="all-projects section-shell" id="projetos" aria-labelledby="todos-projetos">
      <Reveal className="all-projects-heading">
        <FadeText className="eyebrow">TODOS OS PROJETOS</FadeText>
        <FadeText as="h2" id="todos-projetos" className="kinetic-title">
          Projetos que aparecem no ritmo do scroll.
        </FadeText>
      </Reveal>

      <div className="project-scroll-story">
        <div className="project-story-left">
          <span className="project-story-line" aria-hidden="true"></span>
          {projectEntries.map(([key, project], index) => {
            const visual = projectVisuals[key];

            return (
              <Reveal
                as="article"
                className={`project-story-step ${activeProject === key ? "active" : ""}`}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                data-project={key}
                style={{ "--item-index": index }}
                key={key}
              >
                <span>{String(index + 1).padStart(2, "0")} / {project.tab}</span>
                <FadeText as="h3">{project.name}</FadeText>
                <FadeText as="p">{visual.scope}</FadeText>
                <div className="project-step-tags">
                  <b>{project.stack}</b>
                  <b>{project.status}</b>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="project-story-right">
          <Reveal className={`project-sticky-visual ${activeVisual.accent}`}>
            <div className="project-screen-top">
              <span>{active.type}</span>
              <b>{String(activeIndex + 1).padStart(2, "0")}</b>
            </div>
            <div className={`project-screen-body project-screen-${activeProject}`} key={activeProject}>
              {activeProject === "ops" && (
                <div className="mock-dashboard">
                  <div className="mock-nav"><b>◈ <span>operations</span></b><span>Visão geral</span><span>Projetos</span><span>Equipe</span></div>
                  <div className="mock-content">
                    <div className="mock-heading"><div><small>PAINEL DE CONTROLE</small><h3>Operations Hub</h3><p>Uma visão clara do que importa.</p></div><span className="mock-pill">Esta semana</span></div>
                    <div className="mock-metrics"><div><small>PROJETOS ATIVOS</small><strong>24</strong><span>↗ 12% este mês</span></div><div><small>PRODUTIVIDADE</small><strong>+42%</strong><span>↗ Em crescimento</span></div></div>
                    <div className="mock-chart"><div><b>Atividade da equipe</b><small>Últimos 7 dias</small></div><div className="mock-chart-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="mock-days"><span>SEG</span><span>TER</span><span>QUA</span><span>QUI</span><span>SEX</span><span>SÁB</span><span>DOM</span></div></div>
                  </div>
                </div>
              )}
              {activeProject === "portal" && (
                <div className="mock-portal">
                  <div className="portal-nav"><b>● <span>client portal</span></b><span>Meu espaço</span><span className="portal-avatar">AC</span></div>
                  <div className="portal-content"><small>SEU ESPAÇO DE PROJETO</small><h3>Olá, Ana <span>✳</span></h3><p>Tudo sobre seu projeto, em um só lugar.</p>
                    <div className="portal-project"><div className="portal-project-top"><span>PROJETO ATUAL</span><b>Em andamento</b></div><h4>Nova identidade digital</h4><p>Acompanhe as próximas entregas e novidades.</p><div className="portal-progress"><i></i></div><div className="portal-progress-label"><span>Progresso do projeto</span><b>75%</b></div></div>
                    <div className="portal-bottom"><div><span>✦</span><b>Arquivos</b><small>Todos os documentos</small></div><div><span>◷</span><b>Próxima entrega</b><small>Apresentação final</small></div></div>
                  </div>
                </div>
              )}
              {activeProject === "flow" && (
                <div className="mock-flow"><div className="flow-nav"><b>✳ flow engine</b><span>● Fluxo ativo</span></div><div className="flow-heading"><small>AUTOMAÇÕES / VISÃO GERAL</small><h3>Seu trabalho, em fluxo.</h3><p>Conecte ferramentas e deixe o resto acontecer.</p></div><div className="flow-canvas"><div className="flow-node"><span>↗</span><div><small>GATILHO</small><b>Novo webhook</b><p>Receber dados</p></div></div><div className="flow-connector"><i></i><b>+</b><i></i></div><div className="flow-node"><span>⚡</span><div><small>AÇÃO</small><b>Processar dados</b><p>Organizar informações</p></div></div><div className="flow-connector"><i></i><b>+</b><i></i></div><div className="flow-node"><span>✓</span><div><small>RESULTADO</small><b>Enviar atualização</b><p>Notificar equipe</p></div></div></div><div className="flow-saved"><strong>8h</strong><span>economizadas por semana<br />com tarefas automáticas</span></div></div>
              )}
            </div>
            <div className="project-screen-footer">
              <span>{active.stack}</span>
              <span>{active.status}</span>
              <span>{activeVisual.stat}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
