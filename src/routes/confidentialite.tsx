import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — Margot Hubert" },
      {
        name: "description",
        content:
          "Politique de confidentialité du site de Margot Hubert, diététicienne nutritionniste à Retonfey.",
      },
    ],
  }),
  component: Confidentialite,
});

function Confidentialite() {
  return (
    <main className="legal">
      <div className="legal-inner">
        <Link className="back" to="/">
          ← Retour au site
        </Link>
        <h1>Politique de confidentialité</h1>
        <p>
          Cette page explique comment les informations transmises via le site de Margot Hubert sont utilisées.
        </p>
        <h2>Responsable</h2>
        <p>
          Margot Hubert, diététicienne nutritionniste — Maison Communale de Retonfey, 10 bis rue de Metz, 57645
          Retonfey. Contact : margothubertdiet@gmail.com — 06 42 95 33 29.
        </p>
        <h2>Données recueillies</h2>
        <p>Le formulaire de contact peut recueillir : nom, prénom, adresse e-mail, téléphone (facultatif), objet et message.</p>
        <p>
          Merci de ne pas y inscrire d’informations médicales. Les échanges de santé se font en consultation.
        </p>
        <h2>Pourquoi ces données</h2>
        <p>
          Elles servent uniquement à répondre à votre demande de renseignement ou de rendez-vous. Elles ne sont ni
          vendues, ni utilisées à des fins publicitaires.
        </p>
        <h2>Destinataires et durée</h2>
        <p>
          Les messages sont destinés à Margot Hubert et conservés le temps de traiter votre demande, puis au plus
          pendant la durée nécessaire au suivi de l’échange.
        </p>
        <h2>Doctolib</h2>
        <p>
          La prise de rendez-vous s’effectue sur Doctolib, un service indépendant. Leur propre politique de
          confidentialité s’applique dès que vous quittez ce site.
        </p>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l’accès, la rectification ou l’effacement de vos informations en écrivant à
          margothubertdiet@gmail.com. Vous pouvez aussi adresser une réclamation à la CNIL.
        </p>
      </div>
    </main>
  );
}
