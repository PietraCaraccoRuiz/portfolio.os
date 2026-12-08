import { BrandMark } from "./BrandMark.jsx";

export function Loader({ hidden }) {
  return (
    <div className={`loader-screen ${hidden ? "hidden" : ""}`} aria-hidden={hidden}>
      <div className="loader-brand" aria-hidden="true">
        <span className="loader-border-glow"><span className="loader-border-light" /></span>
        <span className="loader-border-light" />
        <BrandMark />
      </div>
    </div>
  );
}
