import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { useSectionTracking } from "../hook/useSectionTracking.jsx";

export function Testimonial() {
  const sectionRef = useSectionTracking("depoimento_view");
  return (
    <section ref={sectionRef} className="testimonial section-shell">
      <Reveal className="quote-card">
        <div className="avatar-card">
          <div className="avatar-photo" aria-hidden="true">EU</div>
          <span>Portfolio score</span>
          <strong>98%</strong>
        </div>
        <FadeText as="blockquote">
          “Meu foco é criar interfaces que passam confiança rápido: boa hierarquia, microinterações discretas e uma estrutura técnica que continua saudável depois do lançamento.”
        </FadeText>
      </Reveal>
    </section>
  );
}
