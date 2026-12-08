import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark.jsx";
import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { profiles, workRows } from "../data/content.js";

export function Dashboard({ onOpenPreview }) {
  const [activeProfile, setActiveProfile] = useState("frontend");
  const [activeSide, setActiveSide] = useState("Home");
  const stageRef = useRef(null);
  const profile = profiles[activeProfile];

  useEffect(() => {
    let animationFrame = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastFrameTime = 0;
    let isAnimating = false;

    const easeInOut = (value) => value * value * (3 - 2 * value);

    const setMotion = (progress) => {
      const stage = stageRef.current;
      if (!stage) return;

      const hero = stage.closest(".hero-section");
      const enterProgress = Math.max(0, Math.min(1, progress / 0.27));
      const exitProgress = Math.max(0, Math.min(1, (progress - 0.66) / 0.12));
      const enterEase = easeInOut(enterProgress);
      const exitEase = easeInOut(exitProgress);
      const exitVisibility = easeInOut(Math.max(0, Math.min(1, (exitProgress - 0.72) / 0.28)));
      const eased = easeInOut(progress);
      const introFadeProgress = easeInOut(Math.max(0, Math.min(1, (progress - 0.08) / 0.22)));
      const introFade = 1 - introFadeProgress;
      const washOpacity = Math.max(0, Math.min(1, (progress - 0.12) / 0.44));
      const satelliteProgress = [0, 1, 2].map((index) => {
        const itemProgress = Math.max(0, Math.min(1, (progress - 0.2 - index * 0.035) / 0.055));
        return easeInOut(itemProgress);
      });

      stage.style.setProperty("--glow-progress", eased.toFixed(3));
      stage.style.setProperty("--glow-scale", (0.72 + enterEase * 0.18 - exitEase * 0.14).toFixed(4));
      stage.style.setProperty("--glow-opacity", (0.78 - exitEase * 0.5).toFixed(4));
      stage.style.setProperty("--glow-offset", `${(1 - enterEase) * 28}vw`);
      stage.style.setProperty("--glow-blur", `${13 - eased * 2}px`);
      stage.style.setProperty("--glow-core", (0.46 + enterEase * 0.22 - exitEase * 0.18).toFixed(4));
      stage.style.setProperty("--glow-y", `${-enterEase * 42 - exitEase * 92}px`);
      stage.style.setProperty("--glow-squeeze", (1.12 - eased * 0.12).toFixed(4));

      stage.style.setProperty("--dashboard-scale", (1.14 - enterEase * 0.17 - exitEase * 0.19).toFixed(4));
      stage.style.setProperty("--dashboard-y", `${-6 - enterEase * 34 - exitEase * 360}px`);
      stage.style.setProperty("--dashboard-rotate", `${2.4 - enterEase * 2.4}deg`);
      stage.style.setProperty("--dashboard-depth", eased.toFixed(4));
      stage.style.setProperty("--dashboard-opacity", Math.max(0, 1 - exitVisibility).toFixed(4));
      stage.style.setProperty("--dashboard-blur", `${exitVisibility * 1.2}px`);
      satelliteProgress.forEach((itemProgress, index) => {
        const cardExitFade = Math.max(0, Math.min(1, 1 - exitEase));
        stage.style.setProperty(`--satellite-${index}`, (itemProgress * cardExitFade).toFixed(4));
      });
      stage.style.setProperty("--border-top-glow", Math.max(0.18, 1 - Math.abs(progress - 0.18) / 0.2).toFixed(4));
      stage.style.setProperty("--border-right-glow", Math.max(0.12, 1 - Math.abs(progress - 0.38) / 0.2).toFixed(4));
      stage.style.setProperty("--border-bottom-glow", Math.max(0.12, 1 - Math.abs(progress - 0.58) / 0.2).toFixed(4));
      stage.style.setProperty("--border-left-glow", Math.max(0.14, 1 - Math.abs(progress - 0.78) / 0.2).toFixed(4));
      hero?.style.setProperty("--hero-copy-opacity", introFade.toFixed(4));
      hero?.style.setProperty("--hero-copy-y", `${-eased * 46}px`);
      hero?.style.setProperty("--hero-copy-blur", `${progress * 6}px`);
      hero?.style.setProperty("--hero-wash-opacity", washOpacity.toFixed(3));
    };

    const measureTarget = () => {
      const stage = stageRef.current;
      if (!stage) return 0;

      const hero = stage.closest(".hero-section");
      const rect = hero?.getBoundingClientRect() ?? stage.getBoundingClientRect();
      const sceneLength = window.innerHeight * 1.2;
      const sceneProgress = (-rect.top - window.innerHeight * 0.06) / sceneLength;
      return Math.max(0, Math.min(1, sceneProgress));
    };

    const animateMotion = (frameTime = performance.now()) => {
      targetProgress = measureTarget();
      const delta = lastFrameTime ? Math.min(frameTime - lastFrameTime, 48) : 16.67;
      const smoothing = 1 - Math.pow(0.86, delta / 16.67);
      lastFrameTime = frameTime;

      currentProgress += (targetProgress - currentProgress) * smoothing;

      if (Math.abs(targetProgress - currentProgress) < 0.0004) {
        currentProgress = targetProgress;
        isAnimating = false;
        lastFrameTime = 0;
      }

      setMotion(currentProgress);

      if (isAnimating) {
        animationFrame = window.requestAnimationFrame(animateMotion);
      }
    };

    const requestGlowUpdate = () => {
      targetProgress = measureTarget();

      if (!isAnimating) {
        isAnimating = true;
        lastFrameTime = 0;
        animationFrame = window.requestAnimationFrame(animateMotion);
      }
    };

    targetProgress = measureTarget();
    currentProgress = targetProgress;
    setMotion(currentProgress);
    window.addEventListener("scroll", requestGlowUpdate, { passive: true });
    window.addEventListener("resize", requestGlowUpdate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", requestGlowUpdate);
      window.removeEventListener("resize", requestGlowUpdate);
    };
  }, []);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const xProgress = x / rect.width - 0.5;
    const yProgress = y / rect.height - 0.5;
    const rotateX = yProgress * -7;
    const rotateY = xProgress * 7;

    event.currentTarget.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
  };

  const handlePointerEnter = (event) => {
    event.currentTarget.classList.add("is-pointer-active");
    event.currentTarget.style.setProperty("--card-hover-y", "-8px");
    event.currentTarget.style.setProperty("--card-hover-scale", "1.018");
    event.currentTarget.style.setProperty("--card-hover-z", "34px");
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.classList.remove("is-pointer-active");
    event.currentTarget.style.setProperty("--card-hover-y", "0px");
    event.currentTarget.style.setProperty("--card-hover-scale", "1");
    event.currentTarget.style.setProperty("--card-hover-z", "0px");
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <>
      <Reveal className="integration-intro">
        <FadeText>Conecto estratégia, design e código em um fluxo simples</FadeText>
        <div className="chip-row" aria-label="Áreas interativas">
          {Object.entries(profiles).map(([key, item], index) => (
            <button
              className={`tool-chip ${activeProfile === key ? "active" : ""}`}
              type="button"
              style={{ "--item-index": index, "--word-base-delay": `${index * 60}ms` }}
              onClick={() => setActiveProfile(key)}
              key={key}
            >
              <span className={`chip-dot ${item.dot}`} />
              <FadeText>{item.label}</FadeText>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal className="dashboard-stage" ref={stageRef}>
        <div className="dashboard-glow" aria-hidden="true">
          <span className="glow-beam"></span>
          <span className="glow-white-line"></span>
          <span className="glow-ray left"></span>
          <span className="glow-ray right"></span>
          <span className="glow-core"></span>
          <span className="glow-spark left"></span>
          <span className="glow-spark right"></span>
        </div>
        <div
          className="dashboard-motion"
          style={{
            transform: "translate3d(0, var(--dashboard-y), 0) scale(var(--dashboard-scale)) rotateX(var(--dashboard-rotate))",
          }}
        >
          <div className="satellite-card pipeline-card" style={{ "--item-index": 0 }}>
            <div className="window-dots"><i></i><i></i><i></i></div>
            <strong># pipeline</strong>
            <div className="mini-message">
              <span>MR</span>
              <p><b>Marcos</b> qual projeto priorizar hoje?</p>
            </div>
            <div className="mini-message dark">
              <span>AI</span>
              <p>Landing SaaS e portal do cliente entram primeiro.</p>
            </div>
          </div>
          <div className="satellite-card terminal-card" style={{ "--item-index": 1 }}>
            <div className="window-dots"><i></i><i></i><i></i></div>
            <code>&gt; gerar briefing e tarefas</code>
            <span>Ran 3 commands</span>
            <p>Organizei escopo, stack e próximos passos.</p>
            <small>auto · 4.8s · 1M context</small>
          </div>
          <div className="satellite-card demo-card" style={{ "--item-index": 2 }}>
            <div className="window-dots"><i></i><i></i><i></i></div>
            <strong>Product Demo</strong>
            <div className="demo-thumb">UI</div>
            <div className="demo-tabs"><span>Meeting</span><span>Transcript</span></div>
            <p><b>Sam</b> Mapeei onboarding e checklist de entrega.</p>
          </div>
          <article
            className="dashboard-card"
            aria-label="Painel interativo do portfólio"
            onPointerEnter={handlePointerEnter}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <aside className="dashboard-sidebar">
              <div className="side-brand">
                <BrandMark small />
                <b>portfolio</b>
              </div>
              {["Home", "Projetos", "Stack", "Contato"].map((item) => (
                <button
                  className={`side-item ${activeSide === item ? "active" : ""}`}
                  type="button"
                  onClick={() => setActiveSide(item)}
                  key={item}
                >
                  <FadeText>{item}</FadeText>
                </button>
              ))}
              <div className="side-footer">
                <span>Settings</span>
                <span>Logout</span>
              </div>
            </aside>

            <div className="dashboard-main">
              <div className="dashboard-topline">
                <FadeText as="h2" key={profile.title}>
                  Olá, visitante!
                </FadeText>
                <div className="dashboard-actions">
                  <button className="bell-button" type="button" aria-label="Notificações">●</button>
                  <span className="mini-avatar" aria-label="Avatar">EU</span>
                  <button
                    className="small-action"
                    type="button"
                    onClick={() => document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <FadeText>Criar projeto</FadeText>
                  </button>
                </div>
              </div>

              <div className="dashboard-layout">
                <div className="dashboard-content">
                  <div className="metrics">
                    <div className="metric-card" style={{ "--item-index": 0 }}>
                      <span>Projetos entregues</span>
                      <strong>{profile.count}</strong>
                      <small>{profile.caption}</small>
                    </div>

                    <div className="metric-card wide" style={{ "--item-index": 1 }}>
                      <span>Distribuição de foco</span>
                      <div className="usage-bar" aria-hidden="true">
                        <i className="bar-ui" style={{ flexBasis: profile.bars[0] }}></i>
                        <i className="bar-code" style={{ flexBasis: profile.bars[1] }}></i>
                        <i className="bar-api" style={{ flexBasis: profile.bars[2] }}></i>
                        <i className="bar-ops" style={{ flexBasis: profile.bars[3] }}></i>
                      </div>
                      <div className="usage-numbers">
                        <span><b>5</b> Sprint</span>
                        <span><b>{profile.focus[1]}</b> Código</span>
                        <span><b>40</b> Horas</span>
                        <span><b>3</b> APIs</span>
                      </div>
                    </div>

                    <div className="metric-card" style={{ "--item-index": 2 }}>
                      <span>Disponibilidade</span>
                      <strong>{profile.availability}</strong>
                      <small>remoto ou híbrido</small>
                    </div>
                  </div>

                  <div className="work-table">
                  <div className="table-heading">
                    <span>Últimos trabalhos</span>
                    <a href="#projetos">Ver todos ›</a>
                  </div>
                  <button className="play-demo" type="button" onClick={onOpenPreview}>
                      <span className="play-icon"></span>
                      <FadeText>Ver demo do projeto</FadeText>
                    </button>
                    {workRows.map(([name, priority, stack, status], index) => (
                      <div className="table-row" style={{ "--item-index": index }} key={name}>
                        <span>{name}</span>
                        <b>{priority}</b>
                        <em>{stack}</em>
                        <small>{status}</small>
                      </div>
                    ))}
                  </div>
                </div>

                <aside className="status-panel">
                  <h3>Status das tarefas</h3>
                  {[
                    ["To do", "55%", "8", "#6ea8fe"],
                    ["Em design", "76%", "12", "#c678dd"],
                    ["Em dev", "68%", "10", "#ef8b6b"],
                    ["Com cliente", "36%", "5", "#e0bf42"],
                    ["Pausado", "43%", "6", "#74a5f8"],
                    ["Completo", "78%", "30", "#c678dd"],
                  ].map(([label, width, count, color]) => (
                    <div className="status-line" key={label}>
                      <div>
                        <span>{label}</span>
                        <small>{count}</small>
                      </div>
                      <i style={{ "--status-width": width, "--status-color": color }}></i>
                    </div>
                  ))}
                </aside>
              </div>
            </div>
          </article>
        </div>
      </Reveal>
    </>
  );
}
