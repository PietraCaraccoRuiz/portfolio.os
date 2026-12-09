import { BrandMark } from "./BrandMark.jsx";
import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { miniFeatures } from "../data/content.js";
import { useSectionTracking } from "../hook/useSectionTracking.jsx";

const featureIcons = {
  blue: <><circle cx="10" cy="9" r="3" /><path d="M4.5 19a5.5 5.5 0 0 1 11 0M18 5v5M15.5 7.5h5" /></>,
  pink: <><rect x="3.5" y="5" width="12" height="14" rx="2" /><path d="M7 9h5M7 12h3M18 8l2.5 2.5L18 13M20.5 10.5H15" /></>,
  yellow: <><path d="M4 5.5h16v11H10l-4 3v-3H4z" /><path d="M8 10h8M8 13h5M18 3v3M16.5 4.5h3" /></>,
};

export function IntegrationMap() {
  const sectionRef = useSectionTracking("sobre_view");
  const chips = [
    { label: "UX/UI", icon: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 9v12" /></> },
    { label: "React", icon: <><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></> },
    { label: "APIs", icon: <><path d="M8 8 4 12l4 4M16 8l4 4-4 4M14 4l-4 16" /></> },
    { label: "Node.js", icon: <><path d="m12 2 8.5 5v10L12 22l-8.5-5V7L12 2Z" /><path d="M9 15V9l6 6V9" /></> },
  ];

  return (
    <section ref={sectionRef} className="integration-map section-shell" id="sobre">
      <Reveal className="section-heading">
        <FadeText as="h2" className="kinetic-title">Uma experiência de portfólio que parece produto de verdade.</FadeText>
        <FadeText as="p">
          Em vez de uma vitrine parada, a página apresenta competências, projetos e resultados como um sistema vivo.
        </FadeText>
      </Reveal>

      <Reveal className="map-area">
        <div className="connector-lines" aria-hidden="true">
          <svg className="connector-paths" viewBox="0 0 100 50" preserveAspectRatio="none">
            <defs>
              <linearGradient id="connectorTraceGradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
                <stop offset="0%" stopColor="#8bbbff" />
                <stop offset="48%" stopColor="#f6b0e0" />
                <stop offset="100%" stopColor="#ffec92" />
              </linearGradient>
              <radialGradient id="connectorTraceFade">
                <stop offset="0%" stopColor="white" />
                <stop offset="40%" stopColor="white" stopOpacity="0.8" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
              <mask id="connector-outline-mask" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="60">
                <circle r="8" fill="url(#connectorTraceFade)"><animateMotion dur="5.8s" repeatCount="indefinite" path="M 0 50 V 5 Q 0 0 5 0 H 95 Q 100 0 100 5 V 50" /></circle>
                <circle r="8" fill="url(#connectorTraceFade)"><animateMotion dur="5.8s" begin="-1.93s" repeatCount="indefinite" path="M 0 50 V 5 Q 0 0 5 0 H 95 Q 100 0 100 5 V 50" /></circle>
                <circle r="8" fill="url(#connectorTraceFade)"><animateMotion dur="5.8s" begin="-3.87s" repeatCount="indefinite" path="M 0 50 V 5 Q 0 0 5 0 H 95 Q 100 0 100 5 V 50" /></circle>
              </mask>
              <mask id="connector-cross-mask" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="60">
                <circle r="8" fill="url(#connectorTraceFade)"><animateMotion dur="5.8s" repeatCount="indefinite" path="M 0 25 H 100" /></circle>
                <circle r="8" fill="url(#connectorTraceFade)"><animateMotion dur="5.8s" begin="-2.9s" repeatCount="indefinite" path="M 0 25 H 100" /></circle>
              </mask>
            </defs>
            <path className="connector-base" d="M 0 50 V 5 Q 0 0 5 0 H 95 Q 100 0 100 5 V 50" />
            <path className="connector-base" d="M 0 25 H 100" />
            <g className="connector-light" mask="url(#connector-outline-mask)">
              <path className="connector-light-path" d="M 0 50 V 5 Q 0 0 5 0 H 95 Q 100 0 100 5 V 50" />
            </g>
            <g className="connector-light" mask="url(#connector-cross-mask)">
              <path className="connector-light-path" d="M 0 25 H 100" />
            </g>
          </svg>
        </div>
        {chips.map((chip, index) => (
          <span
            className={`floating-chip ${index < 2 ? "left" : "right"} ${index % 2 === 0 ? "top" : "bottom"}`}
            style={{ "--item-index": index, "--word-base-delay": `${index * 60}ms` }}
            key={chip.label}
          >
            <svg className="floating-chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{chip.icon}</svg>
            <FadeText>{chip.label}</FadeText>
          </span>
        ))}
        <span className="center-chip" style={{ "--item-index": 4 }}>
          <BrandMark small /> <FadeText>portfolio</FadeText>
        </span>
      </Reveal>

      <div className="feature-mini-grid">
        {miniFeatures.map((feature, index) => (
          <Reveal as="article" className={`mini-card mini-card-${feature.icon}`} style={{ "--item-index": index }} key={feature.title}>
            <span className={`mini-icon ${feature.icon}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{featureIcons[feature.icon]}</svg>
            </span>
            <div className="mini-card-copy">
              <FadeText as="h3">{feature.title}</FadeText>
              <FadeText as="p">{feature.text}</FadeText>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
