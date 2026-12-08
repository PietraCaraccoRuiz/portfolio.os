import { useState } from "react";
import { BrandMark } from "./BrandMark.jsx";
import { navLinks } from "../data/content.js";

export function trackEvent(eventName, parameters = {}) {
  window.gtag?.("event", eventName, parameters);
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
      <a className="brand" href="#top" aria-label="Ir para o início" onClick={() => setMenuOpen(false)}>
        <BrandMark />
        <span>portfolio<span className="brand-suffix">.os</span></span>
      </a>

      <nav className={`header-nav ${menuOpen ? "is-open" : ""}`} id="header-nav" aria-label="Navegação principal">
        {navLinks.map((link) => (
          <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
        ))}
      </nav>

      <a className="nav-cta header-contact" href="#contato"  onClick={() => trackEvent("vamos_conversar_click")}>Vamos conversar</a>
      <button className="header-menu" type="button" aria-expanded={menuOpen} aria-controls="header-nav" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "Fechar" : "Menu"} <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
      </button>
      </div>
    </header>
  );
}
