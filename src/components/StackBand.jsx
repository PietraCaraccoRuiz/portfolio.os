import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { stack } from "../data/content.js";

export function StackBand() {
  return (
    <Reveal as="section" className="stack-band section-shell" id="stack" aria-label="Stack e ferramentas">
      {stack.map((item, index) => (
        <FadeText as="span" style={{ "--item-index": index, "--word-base-delay": `${index * 60}ms` }} key={item}>
          {item}
        </FadeText>
      ))}
    </Reveal>
  );
}
