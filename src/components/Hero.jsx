import { Dashboard } from "./Dashboard.jsx";
import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { useSectionTracking } from "../hook/useSectionTracking.jsx";

export function Hero({ onOpenPreview }) {
  const sectionRef = useSectionTracking("inicio_view");
  return (
    <section ref={sectionRef} className="hero-section section-shell">
      <Reveal className="hero-copy">
        <FadeText className="eyebrow">PORTFÓLIO PARA PRODUTOS DIGITAIS</FadeText>
        <FadeText as="h1" className="kinetic-title">Transformo ideias em interfaces claras, úteis e prontas para crescer.</FadeText>
        <FadeText as="p">
          Desenvolvedor com olhar de produto, criando landing pages, dashboards, portais e automações com acabamento visual de SaaS.
        </FadeText>
        <FadeText as="a" className="primary-button" href="#contato">
          Vamos conversar
        </FadeText>
      </Reveal>
      <Dashboard onOpenPreview={onOpenPreview} />
    </section>
  );
}
