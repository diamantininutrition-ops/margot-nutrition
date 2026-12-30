import { Link } from "@tanstack/react-router";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

const LINKS = [
  [
    { label: "Mon approche", href: "/#parcours" },
    { label: "Mon parcours", href: "/mon-parcours" },
    { label: "Les consultations", href: "/#accompagnement" },
    { label: "Tarifs", href: "/#tarifs" },
  ],
  [
    { label: "Avis des patients", href: "/#avis" },
    { label: "Questions fréquentes", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <svg className="footer-wave" viewBox="0 0 1440 78" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 78C240 18 480 0 720 6C980 14 1220 36 1440 78V78H0Z"
          fill="#74184b"
        />
        <path
          d="M0 76.5C240 18 480 2 720 8C980 16 1220 38 1440 76.5"
          fill="none"
          stroke="#e0c48a"
          strokeWidth="2.5"
        />
      </svg>
      <div className="footer-shell">
      <img className="footer-leaf left" src="/media/rameau-white.png" alt="" />
      <img className="footer-leaf right" src="/media/rameau-white.png" alt="" />

      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Margot Hubert, retour à l’accueil">
            <img src="/media/logo-feuilles.png" alt="" />
          </Link>
          <p className="script">Margot Hubert</p>
          <p className="footer-role">Diététicienne nutritionniste à Retonfey</p>
        </div>

        <nav className="footer-nav" aria-label="Découvrir">
          <p className="footer-title">Découvrir</p>
          <div className="footer-links">
            {LINKS.map((col) => (
              <ul key={col[0].href}>
                {col.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </nav>

        <div className="footer-cabinet">
          <p className="footer-title">Le cabinet</p>
          <ul>
            <li>
              <MapPin aria-hidden="true" />
              <span>
                Maison Communale de Retonfey
                <br />
                10 bis rue de Metz, 57645 Retonfey
              </span>
            </li>
            <li>
              <Phone aria-hidden="true" />
              <a href="tel:+33642953329">06 42 95 33 29</a>
            </li>
            <li>
              <Mail aria-hidden="true" />
              <a href="mailto:margothubertdiet@gmail.com">margothubertdiet@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-rule" aria-hidden="true">
          <span />
          <svg viewBox="0 0 36 20">
            <path
              fill="currentColor"
              d="M17.2 18.4c-.4-2.2-2.6-6.2-6.6-9.4-1.6 2.2-2.2 4.6-1.6 6.6C7.2 12.2 6.6 8.6 7.4 5.2c1.6 2.6 3.6 5.4 5.2 7.2.2-3.4 1.4-6.8 2.8-9.2-.4 3.2.2 6.6 1.6 9.4 1.2-2.4 3.2-4.8 5-6.2-.4-1.2-2.2-.2-4.6 2  -3.2 3-4.8 6.8-5 9.6h-.2zm1.6 0c.4-2.2 2.6-6.2 6.6-9.4 1.6 2.2 2.2 4.6 1.6 6.6 1.8-3.4 2.4-7 1.6-10.4-1.6 2.6-3.6 5.4-5.2 7.2-.2-3.4-1.4-6.8-2.8-9.2.4 3.2-.2 6.6-1.6 9.4-1.2-2.4-3.2-4.8-5-6.2.4-1.2 2.2-.2 4.6 2 3.2 3 4.8 6.8 5 9.6h.2z"
            />
          </svg>
          <span />
        </div>
        <div className="footer-meta">
          <p>© 2026 Margot Hubert</p>
          <p className="footer-legal">
            <Link to="/mentions-legales">Mentions légales</Link>
            <i aria-hidden="true">|</i>
            <Link to="/confidentialite">Politique de confidentialité</Link>
          </p>
          <button
            type="button"
            className="to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Haut de page
            <span aria-hidden="true">
              <ArrowUp />
            </span>
          </button>
        </div>
      </div>
      </div>
      <button
        type="button"
        className="scroll-top"
        aria-label="Remonter en haut de la page"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp />
      </button>
    </footer>
  );
}
