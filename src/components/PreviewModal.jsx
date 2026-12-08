import { FadeText } from "./FadeText.jsx";

export function PreviewModal({ open, onClose }) {
  if (!open) return null;

  return (
    <dialog className="preview-modal" aria-label="Preview do portfólio" open>
      <button className="modal-close" type="button" aria-label="Fechar preview" onClick={onClose}>
        ×
      </button>
      <div className="modal-dashboard">
        <FadeText className="eyebrow">PREVIEW</FadeText>
        <FadeText as="h2">Fluxo completo de um projeto</FadeText>
        <FadeText as="p">Descoberta, protótipo, implementação, revisão e publicação.</FadeText>
        <div className="modal-steps">
          {["01 Briefing", "02 Design", "03 Código", "04 Lançamento"].map((step, index) => (
            <FadeText as="span" style={{ "--item-index": index }} key={step}>
              {step}
            </FadeText>
          ))}
        </div>
      </div>
    </dialog>
  );
}
