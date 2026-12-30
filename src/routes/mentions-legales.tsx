import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/site-meta";

const TITLE = "Mentions légales — Margot Hubert";
const DESCRIPTION = "Mentions légales du site de Margot Hubert, diététicienne nutritionniste à Retonfey.";

export const Route = createFileRoute("/mentions-legales")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/mentions-legales", type: "website" }),
  component: MentionsLegales,
});

function MentionsLegales() {
  return (
    <main className="legal">
      <div className="legal-inner">
        <Link className="back" to="/">
          ← Retour au site
        </Link>
        <h1>Mentions légales</h1>
        <h2>Éditeur du site</h2>
        <p>
          Margot Hubert, diététicienne nutritionniste
          <br />
          Maison Communale de Retonfey
          <br />
          10 bis rue de Metz
          <br />
          57645 Retonfey
        </p>
        <p>
          Téléphone : <a href="tel:+33642953329">06 42 95 33 29</a>
          <br />
          E-mail : <a href="mailto:margothubertdiet@gmail.com">margothubertdiet@gmail.com</a>
        </p>
        <h2>Directrice de la publication</h2>
        <p>Margot Hubert</p>
        <h2>Propriété intellectuelle</h2>
        <p>
          Les textes, photographies du cabinet et éléments graphiques présentés sur ce site sont la propriété de
          Margot Hubert, sauf mention contraire. Toute reproduction, même partielle, est soumise à autorisation.
        </p>
        <h2>Données personnelles</h2>
        <p>
          Les informations transmises via le formulaire de contact sont utilisées uniquement pour répondre à votre
          demande. Le détail figure dans la <Link to="/confidentialite">politique de confidentialité</Link>.
        </p>
        <h2>Hébergeur</h2>
        <p>
          GitHub, Inc. (GitHub Pages)
          <br />
          88 Colin P. Kelly Jr. Street
          <br />
          San Francisco, CA 94107
          <br />
          États-Unis
        </p>
        <p>
          <a href="https://pages.github.com">https://pages.github.com</a>
        </p>
      </div>
    </main>
  );
}
