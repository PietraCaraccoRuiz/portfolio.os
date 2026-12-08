const splitText = (text) =>
  String(text)
    .split(/(\s+)/)
    .map((part, index) =>
      part.trim() ? (
        <span className="word" style={{ "--word-index": index }} key={`${part}-${index}`}>
          {part}
        </span>
      ) : (
        part
      )
    );

export function FadeText({ as: Tag = "span", children, className = "", ...props }) {
  return (
    <Tag className={`fade-word ${className}`.trim()} {...props}>
      {splitText(children)}
    </Tag>
  );
}
