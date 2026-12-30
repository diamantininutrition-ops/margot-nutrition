import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const DOCTOLIB = "https://www.doctolib.fr/dieteticien/retonfey/margot-hubert-retonfey";
const TITLE = "Mon parcours | Margot HUBERT, diététicienne-nutritionniste";
const DESCRIPTION =
  "Découvrez le parcours de Margot HUBERT, diététicienne-nutritionniste à Retonfey : expérience hospitalière, exercice libéral, prévention et coordination.";

const DATE_CREATED = "2026-12-29T16:32:00+01:00";
const DATE_MODIFIED = "2026-12-29T16:32:00+01:00";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "/mon-parcours#profilepage",
      url: "/mon-parcours",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "fr-FR",
      dateCreated: DATE_CREATED,
      dateModified: DATE_MODIFIED,
      mainEntity: { "@id": "/#margot" },
      breadcrumb: { "@id": "/mon-parcours#breadcrumb" },
    },
    {
      "@type": "Person",
      "@id": "/#margot",
      name: "Margot HUBERT",
      jobTitle: "Diététicienne-nutritionniste",
      url: "/mon-parcours",
      identifier: {
        "@type": "PropertyValue",
        propertyID: "RPPS",
        value: "10007649113",
      },
      workLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          streetAddress: "10 bis Rue de Metz",
          postalCode: "57645",
          addressLocality: "Retonfey",
          addressCountry: "FR",
        },
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "IUT Nancy-Brabois",
      },
      worksFor: [
        {
          "@type": "Organization",
          name: "Communauté Professionnelle Territoriale de Santé (CPTS) de Metz",
        },
      ],
      memberOf: [
        {
          "@type": "Organization",
          name: "Communauté Professionnelle Territoriale de Santé (CPTS) de Metz",
        },
        {
          "@type": "Organization",
          name: "Réseau de Santé de Metz Arrondissement (RSMA)",
        },
      ],
      knowsAbout: [
        "Nutrition clinique",
        "Prévention en santé",
        "Éducation thérapeutique du patient",
        "Coordination des parcours de soins",
        "Diabétologie",
        "Néphrologie",
        "Médecine polyvalente",
        "Dialyse",
        "Obésité",
        "Chirurgie bariatrique",
        "Chirurgie digestive",
        "Hépato-gastro-entérologie",
        "Urologie",
        "Promotion de la santé",
        "Prévention primaire des maladies cardiovasculaires",
        "Coordination pluriprofessionnelle",
      ],
      sameAs: [
        "https://www.linkedin.com/in/margot-hubert-243a182b6/",
        "https://www.doctolib.fr/dieteticien/retonfey/margot-hubert-retonfey",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "/mon-parcours#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Mon parcours",
          item: "/mon-parcours",
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/mon-parcours")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:locale", content: "fr_FR" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: MonParcours,
});

function MonParcours() {
  return (
    <main className="parcours">
      <div className="parcours-inner">
        <nav className="crumbs" aria-label="Fil d'Ariane">
          <Link to="/">Accueil</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Mon parcours</span>
        </nav>

        <h1>Mon parcours : Margot HUBERT, diététicienne-nutritionniste</h1>

        <p>
          Diplômée en septembre 2012 d'un DUT Génie biologique, option diététique, à l'IUT de Nancy Brabois,
          j'ai construit mon parcours professionnel autour de la nutrition clinique, de la prévention en santé, de
          l'éducation thérapeutique du patient et de la coordination des parcours de soins.
        </p>

        <h2>Formation</h2>
        <article className="parcours-card">
          <h3>DUT Génie biologique, option diététique</h3>
          <p className="meta">IUT de Nancy Brabois</p>
          <p className="meta">Septembre 2012</p>
          <p>
            Diplômée en septembre 2012, j'ai construit mon parcours professionnel autour de la nutrition clinique,
            de la prévention en santé, de l'éducation thérapeutique du patient et de la coordination des parcours
            de soins.
          </p>
        </article>

        <h2>Expérience hospitalière</h2>
        <div className="parcours-grid">
          <article className="parcours-card">
            <p>
              J'ai débuté ma carrière au sein du service de soins de suite et de réadaptation ADAPT Thionis à
              Thionville, avant de rejoindre, de 2013 à 2016, le CHR Metz-Thionville, à l'hôpital de Mercy à Metz.
              J'y ai développé mon expertise dans différents domaines : diabétologie, néphrologie, médecine
              polyvalente, dialyse, obésité et chirurgie bariatrique.
            </p>
          </article>
          <article className="parcours-card">
            <p>
              De 2017 à 2023, j'ai poursuivi mon expérience hospitalière au sein de l'hôpital Robert Schuman à Metz,
              appartenant au groupe UNEOS, en intervenant principalement dans les services de surveillance
              continue, de chirurgie digestive, d'hépato-gastro-entérologie et d'urologie, ainsi que dans d'autres
              services lors de remplacements.
            </p>
          </article>
        </div>

        <h2>Exercice libéral</h2>
        <p>
          En parallèle de mon activité hospitalière, j'exerce depuis 2014 en tant que diététicienne-nutritionniste
          libérale. Tout d'abord, en effectuant les consultations libérales à domicile, jusqu'en 2017, où j'ai eu
          l'opportunité d'ouvrir mon cabinet libéral à Yutz, auprès d'une équipe pluriprofessionnelle. Depuis
          2026, j'ai transféré mon cabinet libéral dans la commune de Retonfey, à 10 minutes de Metz.
        </p>

        <h2>Enseignement et transmission</h2>
        <p>
          J'ai également développé une activité d'enseignement et de transmission des connaissances auprès de
          différents publics, notamment des étudiants de troisième année en Activité Physique Adaptée (APA) à la
          faculté du Bridoux à Metz, des étudiants en soins infirmiers (IFSI) et des apprentis en CFA.
        </p>

        <h2>Prévention et engagement associatif</h2>
        <p>
          Mon engagement dans la prévention et la promotion de la santé m'a amené à collaborer avec différentes
          associations, notamment la Ligue contre le cancer et le Club Cœur et Santé de Mondelange. À partir de
          janvier 2027, j'intègre également le programme « Je t'aime mon cœur », dédié à la prévention primaire
          des maladies cardiovasculaires.
        </p>

        <h2>Engagement territorial</h2>
        <div className="parcours-grid">
          <article className="parcours-card">
            <p>
              Investie dans la dynamique territoriale de santé, je suis membre du conseil d'administration de la
              Communauté Professionnelle Territoriale de Santé (CPTS) de Metz, auprès de laquelle j'interviens
              également en qualité de diététicienne-nutritionniste.
            </p>
          </article>
          <article className="parcours-card">
            <p>
              Enfin, mes fonctions de présidente et de coordinatrice du Réseau de Santé de Metz Arrondissement
              (RSMA) me permettent d'élargir mon champ d'action à l'éducation thérapeutique du patient (ETP), à
              la promotion de la santé, à la coordination pluriprofessionnelle ainsi qu'à la conception, au
              pilotage et au déploiement d'actions et de projets innovants répondant aux besoins de santé du
              territoire.
            </p>
          </article>
        </div>

        <h2>Ma vision</h2>
        <p>
          La complémentarité de ces expériences hospitalières, libérales, pédagogiques, associatives et
          institutionnelles m'a permis de développer une vision globale et transversale de la santé, fondée sur
          la pluridisciplinarité, la prévention, l'accompagnement des patients et la coopération entre les acteurs
          du territoire.
        </p>

        <div className="parcours-cta">
          <a className="btn btn-plum" href={DOCTOLIB} target="_blank" rel="noreferrer">
            Prendre rendez-vous sur Doctolib <ArrowRight />
          </a>
        </div>
      </div>
    </main>
  );
}
