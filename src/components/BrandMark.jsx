export function BrandMark({ small = false }) {
  return (
    <svg className={`brand-mark ${small ? "small" : ""}`.trim()} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3.5c1.2 7.1 5.4 11.3 12.5 12.5C21.4 17.2 17.2 21.4 16 28.5 14.8 21.4 10.6 17.2 3.5 16 10.6 14.8 14.8 10.6 16 3.5Z" fill="currentColor" />
    </svg>
  );
}
