import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales — Margot Hubert" },
      {
        name: "description",
        content: "Mentions légales du site de Margot Hubert, diététicienne nutritionniste à Retonfey.",
      },
    ],
  }),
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
      </div>
    </main>
  );
}
