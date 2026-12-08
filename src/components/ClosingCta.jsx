import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";

export function ClosingCta() {
  return (
    <section className="closing-cta section-shell" id="processo">
      <Reveal className="closing-copy">
        <FadeText as="h2">Do briefing solto até uma página com acabamento de produto.</FadeText>
      </Reveal>
      <Reveal className="closing-actions">
        <FadeText as="p">
          Organizo conteúdo, desenho a experiência, implemento responsivo e deixo o projeto preparado para receber seus dados reais.
        </FadeText>
        <FadeText as="a" className="primary-button" href="#contato">
          Falar sobre um projeto
        </FadeText>
      </Reveal>
    </section>
  );
}
