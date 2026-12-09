import { FadeText } from "./FadeText.jsx";
import { Reveal } from "./Reveal.jsx";
import { stack } from "../data/content.js";
import { useSectionTracking } from "../hook/useSectionTracking.jsx";

export function StackBand() {
  const sectionRef = useSectionTracking("stack_view");
  return (
    <Reveal ref={sectionRef} as="section" className="stack-band section-shell" id="stack" aria-label="Stack e ferramentas">
      {stack.map((item, index) => (
        <FadeText as="span" style={{ "--item-index": index, "--word-base-delay": `${index * 60}ms` }} key={item}>
          {item}
        </FadeText>
      ))}
    </Reveal>
  );
}
