import { BrandMark } from "./BrandMark.jsx";
import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";

export function Footer() {
  return (
    <Reveal as="footer" className="site-footer section-shell" id="contato">
      <div className="footer-brand">
        <BrandMark />
        <div>
          <FadeText as="strong" className="footer-brand-name">portfolio</FadeText>
          <FadeText as="p">Meu objetivo é fazer clientes entenderem seu valor em poucos segundos.</FadeText>
        </div>
      </div>
      <nav aria-label="Links finais">
        <FadeText as="a" href="#projetos">Projetos</FadeText>
        <FadeText as="a" href="#stack">Stack</FadeText>
        <FadeText as="a" href="mailto:seuemail@exemplo.com">Email</FadeText>
      </nav>
      <div className="socials" aria-label="Redes sociais">
        <FadeText as="a" href="#" aria-label="X">X</FadeText>
        <FadeText as="a" href="#" aria-label="LinkedIn">in</FadeText>
        <FadeText as="a" href="#" aria-label="GitHub">gh</FadeText>
      </div>
      <strong className="footer-watermark">portfolio</strong>
    </Reveal>
  );
}
