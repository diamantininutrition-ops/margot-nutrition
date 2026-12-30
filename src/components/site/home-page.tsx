import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  Star,
} from "lucide-react";

const DOCTOLIB = "https://www.doctolib.fr/dieteticien/retonfey/margot-hubert-retonfey";
const GOOGLE =
  "https://www.google.com/search?q=Margot+Hubert+di%C3%A9t%C3%A9ticienne+nutritionniste+Retonfey+avis&hl=fr";

function Sprout({ className = "" }: { className?: string }) {
  return (
    <svg className={`sprout ${className}`} viewBox="6 0 36 30" aria-hidden="true">
      <path
        fill="currentColor"
        d="M23.2 26.8c-.2-1.2-2.4-6.6-7.4-11.2-3.4-3.1-6.2-4.6-6.4-2.6 1.6 1.2 4.4 4 6.6 7.6-1.2-4.6-1.4-9.4-.4-13.2 1.2 3.8 3 8.2 4.6 11.4.2-4.6 1.6-9.2 3.2-12.2-.6 4.2.2 9 1.8 13.2 1.6-3.4 4.2-6.6 6.4-8.2-.2-1.8-3-.6-6.2 2.4-4.6 4.2-6.8 9.4-7 12.8h-.2zM24.8 26.8c.2-1.2 2.4-6.6 7.4-11.2 3.4-3.1 6.2-4.6 6.4-2.6-1.6 1.2-4.4 4-6.6 7.6 1.2-4.6 1.4-9.4.4-13.2-1.2 3.8-3 8.2-4.6 11.4-.2-4.6-1.6-9.2-3.2-12.2.6 4.2-.2 9-1.8 13.2-1.6-3.4-4.2-6.6-6.4-8.2.2-1.8 3-.6 6.2 2.4 4.6 4.2 6.8 9.4 7 12.8h.2z"
      />
    </svg>
  );
}

function GoldRule({
  dark = false,
  align = "center",
}: {
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={`gold-rule${dark ? " on-dark" : ""}${align === "left" ? " left" : ""}`} aria-hidden="true">
      <i />
      <Sprout />
      <i />
    </div>
  );
}

function Wave() {
  return (
    <svg className="hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#ffffff" d="M0,46 C360,8 1080,8 1440,46 L1440,80 L0,80 Z" />
    </svg>
  );
}

const reviews = [
  {
    name: "Momtez S.",
    text: "Professionnelle très à l’écoute et possède une excellente maîtrise de ses compétences. Durant tout le suivi, Margot réussi très rapidement à mettre son patient en confiance afin d’apporter les meilleurs conseils bien ciblés. Résultats atteints d’une façon pérenne et à long terme sur les habitudes alimentaires visant à améliorer la relation entre la nourriture et le plaisir. Merci Margot pour votre excellente écoute.",
  },
  {
    name: "Pauline I.",
    text: "Margot me suis actuellement dans ma perte de poids et sincèrement il n’y a pas une meilleure personne que Margot ! Elle sort complètement des RDV standard que j’ai pu avoir avec d’autres nutritionnistes ou diététiciens ! Ecoute, bienveillance, motivation et respect font parti de ses consultations. Aucun jugement. J’ai pu lui expliquer sans problème mon comportement alimentaire. Elle va d’abord faire en sorte que le patient s’observe et comprenne ses comportements, ses envies pour pouvoir ensuite l’aider. Elle s’intéresse également à la vie et aux habitudes de son patient afin de le guider au mieux ! Il y a un vrai suivi personnel. Je remercie déjà Margot pour tous ce qu’elle m’a apporté ! Ce n’est pas fini. C’est la meilleure !",
  },
  {
    name: "Nathalie M.",
    text: "Je ne peux que dire du bien sur Margot et pourtant j’en ai vu des diététiciennes et nutritionnistes mais avec Margot, ça n’a absolument rien à voir. C’est une personne qui connait très bien son métier ! Elle vous met de suite en confiance, elle est à votre écoute sans vous juger. Aucun complément alimentaire. Elle trouvera toujours des solutions pour vous aider ! Margot est une personne très agréable que je recommande vivement. Alors allez-y et surtout n’hésitez pas !",
  },
  {
    name: "Lydie P.",
    text: "Bienveillance et écoute au rendez-vous. Margot ne vous donnera pas de solution miracle car cela n’existe pas. Elle vous accompagne et vous fait comprendre que vous êtes l’acteur principal de votre santé. Peu importe la raison de votre venue, c’est vous qui avez les clés de la réussite mais c’est Margot qui vous aide à trouver le bon chemin. Personnellement, j’avais besoin de « rendre des comptes » pour que les résultats soient à la hauteur. Quand vous avez une baisse de régime, elle vous ressort toutes les victoires passées et mets en évidence le chemin parcouru et vous êtes reboosté ! Aucun jugement, que de la bienveillance. Je recommande +++",
  },
  {
    name: "Juno K.",
    text: "Margot est très professionnelle. Très à l’écoute et de très bons conseils. Déconstruire des habitudes, une éducation pour apprendre à manger différemment et écouter son corps ses ressentis. Merci à elle.",
  },
  {
    name: "Thomas A.",
    text: "Vraiment ravi, première expérience chez une diététicienne et agréablement surpris, des conseils et des prises de conscience sur nos mauvaises habitudes, pas de plan strict pour maigrir, mais une réelle écoute pour nous orienter dans une alimentation plus saine et plus réfléchi. Je ne peux que vous recommander cette professionnelle qui personnellement m’a vraiment remis sur le bon chemin alimentaire.",
  },
];

export const faq = [
  {
    q: "Pourquoi consulter une diététicienne nutritionniste ?",
    paragraphs: [
      "Une diététicienne nutritionniste est une professionnelle de santé spécialisée dans l’alimentation et la nutrition. Son rôle est de vous accompagner dans l’amélioration de vos habitudes alimentaires en tenant compte de votre état de santé, de votre mode de vie et de vos besoins nutritionnels.",
      "Vous pouvez me consulter pour une perte de poids, une prise de poids, des troubles du comportement alimentaire, une maladie chronique ou simplement pour retrouver un équilibre alimentaire qui vous convient.",
      "Vous pouvez également ressentir le besoin de faire le point sur votre alimentation, de mieux comprendre vos besoins ou de démêler les nombreuses informations, parfois contradictoires, que vous pouvez entendre au sujet de la nutrition.",
    ],
    closing: "Quelle que soit votre démarche, nous prendrons le temps de trouver ensemble les solutions qui vous correspondent.",
  },
  {
    q: "Où consulter pour un accompagnement diététique ?",
    paragraphs: [
      "Je vous accueille dans mon cabinet de diététique à Retonfey, en Moselle, au sein de la Maison Communale, située au 10 bis rue de Metz, 57645 Retonfey.",
      "Situé à proximité de Metz et des communes de l’est messin, le cabinet accueille les enfants, les adolescents, les adultes et les personnes âgées souhaitant bénéficier d’un accompagnement diététique personnalisé.",
      "Vous pouvez stationner gratuitement sur le parking de la mairie de Retonfey, à proximité immédiate du cabinet, afin de vous rendre sereinement à votre consultation.",
    ],
  },
  {
    q: "Peut-on perdre du poids sans suivre un régime restrictif ?",
    paragraphs: [
      "Oui, et c’est précisément l’approche que je privilégie dans mon accompagnement diététique.",
      "Vous avez peut-être déjà expérimenté différents régimes alimentaires, connu des périodes de restriction, perdu du poids avant de le reprendre ou ressenti de la frustration à l’idée de devoir constamment contrôler votre alimentation.",
      "Ensemble, nous travaillerons sur vos habitudes alimentaires, vos sensations de faim et de satiété, vos envies, votre comportement alimentaire et les difficultés que vous rencontrez au quotidien.",
      "Nous prendrons également en considération votre rythme de vie, votre organisation familiale et professionnelle, vos goûts et les moments de convivialité qui vous sont chers.",
    ],
    closing:
      "Mon objectif est de vous accompagner vers une perte de poids progressive et durable, tout en préservant votre plaisir de manger.",
  },
  {
    q: "Comment se déroule une première consultation chez une diététicienne ?",
    paragraphs: [
      "La première consultation diététique dure environ une heure. Elle constitue un temps d’échange privilégié durant lequel nous réaliserons un bilan nutritionnel personnalisé.",
      "Nous aborderons ensemble votre parcours médical, vos habitudes alimentaires, le déroulement de vos journées, votre activité physique, votre rapport à l’alimentation ainsi que les éventuelles difficultés que vous rencontrez.",
      "Vous pourrez également me faire part de vos expériences passées, de vos appréhensions, de vos attentes et des raisons qui vous ont amené à prendre rendez-vous.",
      "À l’issue de cette première rencontre, nous définirons ensemble vos priorités, les objectifs que vous souhaitez atteindre et les premières actions que vous pourrez mettre en place.",
    ],
    closing:
      "Vous pouvez venir tel que vous êtes, sans avoir à modifier vos habitudes alimentaires avant notre rencontre.",
  },
  {
    q: "Combien de séances faut-il prévoir avec une diététicienne ?",
    paragraphs: [
      "Le nombre de consultations diététiques nécessaires varie en fonction de votre situation, de votre état de santé, de vos objectifs et de vos besoins en matière d’accompagnement.",
      "Certaines personnes souhaitent bénéficier de conseils ponctuels pour répondre à une problématique précise, tandis que d’autres ressentent le besoin d’être accompagnées sur plusieurs mois.",
      "Les consultations de suivi nous permettent de faire le point sur vos progrès, d’échanger autour des difficultés rencontrées, de répondre à vos nouvelles interrogations et d’ajuster les objectifs définis ensemble.",
      "Nous déterminerons conjointement la fréquence de nos rendez-vous afin de vous proposer un accompagnement compatible avec votre rythme de vie, vos disponibilités et votre évolution.",
    ],
  },
  {
    q: "Les consultations chez une diététicienne sont-elles remboursées par la Sécurité sociale ou les mutuelles ?",
    paragraphs: [
      "En dehors de certains dispositifs spécifiques, les consultations auprès d’une diététicienne nutritionniste exerçant en cabinet libéral ne sont pas remboursées par l’Assurance Maladie.",
      "Certaines mutuelles et complémentaires santé proposent toutefois une prise en charge partielle ou intégrale des consultations diététiques dans le cadre de leurs garanties.",
      "Selon votre contrat, ce remboursement peut prendre la forme d’un forfait annuel consacré à la diététique ou d’un montant déterminé par consultation, dans la limite d’un certain nombre de séances.",
      "Je vous invite à vous rapprocher de votre mutuelle avant votre premier rendez-vous afin de connaître les modalités de remboursement, les plafonds applicables et les justificatifs nécessaires.",
    ],
  },
];

function Stars() {
  return (
    <div className="stars" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} />
      ))}
    </div>
  );
}

export function HomePage() {
  const [pageSize, setPageSize] = useState(3);
  const [page, setPage] = useState(0);
  const [openReviews, setOpenReviews] = useState<number[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const sendingRef = useRef(false);

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView();
  }, []);

  useEffect(() => {
    const apply = () => {
      const w = window.innerWidth;
      setPageSize(w >= 1040 ? 3 : w >= 760 ? 2 : 1);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const pages = Math.max(1, Math.ceil(reviews.length / pageSize));
  const safePage = Math.min(page, pages - 1);
  const visible = useMemo(() => {
    const start = safePage * pageSize;
    return reviews.slice(start, start + pageSize).map((review, i) => ({
      review,
      index: start + i,
    }));
  }, [safePage, pageSize]);

  function go(next: number) {
    const p = (next + pages) % pages;
    setPage(p);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return;
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("botcheck") || "").trim()) {
      form.reset();
      setSent(true);
      return;
    }
    const consent = data.get("consent");
    const required = ["nom", "prenom", "email", "objet", "message"];
    if (!consent || required.some((key) => !String(data.get(key) || "").trim())) {
      setError("Merci de remplir les champs obligatoires et de confirmer avoir lu la politique de confidentialité.");
      return;
    }
    const objet = String(data.get("objet") || "").trim();
    data.set(
      "subject",
      objet ? `Nouveau message depuis margothubertdiet.com : ${objet}` : "Nouveau message depuis margothubertdiet.com",
    );
    sendingRef.current = true;
    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (!res.ok || !result?.success) throw new Error("envoi");
      form.reset();
      setSent(true);
    } catch {
      setError("Le message n’a pas pu partir. Vous pouvez écrire directement à margothubertdiet@gmail.com ou appeler le 06 42 95 33 29.");
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <main className="site">
      <header className="hero" id="accueil">
        <img className="decor decor-a" src="/media/rameau-white.png" alt="" />
        <img className="decor decor-b" src="/media/rameau-white.png" alt="" />
        <div className="hero-inner">
          <img className="hero-logo" src="/media/logo-feuilles.png" alt="Logo Margot Hubert" />
          <p className="hero-name">Margot Hubert</p>
          <h1 className="hero-role">Diététicienne nutritionniste à Retonfey</h1>
          <GoldRule dark />
          <p className="hero-quote">« Mieux vous connaître, pour mieux vous accompagner. »</p>
          <a className="btn btn-sage" href={DOCTOLIB} target="_blank" rel="noreferrer">
            Prendre rendez-vous ! <ArrowRight />
          </a>
        </div>
        <Wave />
      </header>

      <section className="intro" id="parcours">
        <div className="intro-grid">
          <div>
            <h3 className="script intro-title">Faisons connaissance !</h3>
            <p>
              <strong className="em-plum">Je suis </strong>
              <strong className="em-sage">Margot Hubert, diététicienne nutritionniste.</strong> Après dix
              années d’expérience en milieu hospitalier, je vous accueille aujourd’hui dans mon cabinet à
              Retonfey.
            </p>
            <p>
              Au cours de ces années, j’ai eu la chance d’accompagner des personnes aux parcours de vie très
              différents. Ces rencontres ont profondément façonné ma manière d’exercer et renforcé l’importance
              que j’accorde à l’écoute, à la bienveillance et à la relation humaine.
            </p>
            <p>
              Je sais combien il peut être difficile de parler de son alimentation, de ses habitudes, de ses
              difficultés et parfois même de ses découragements. C’est pourquoi je tiens à vous offrir un espace
              d’écoute et de confiance, dans lequel vous pourrez vous exprimer librement,{" "}
              <strong className="em-sage">sans crainte d’être jugé.</strong>
            </p>
            <p>
              Ensemble, nous prendrons le temps de comprendre ce qui vous freine, ce qui vous motive et ce qui
              compte pour vous, afin de trouver des solutions qui vous ressemblent et qui s’intègrent durablement
              à votre quotidien.
            </p>
            <a className="btn btn-sage" href="/mon-parcours">
              En savoir plus sur mon parcours <ArrowRight />
            </a>
          </div>
          <figure className="intro-photo">
            <img src="/media/margot.webp" alt="Margot Hubert, diététicienne nutritionniste à Retonfey" />
          </figure>
        </div>
        <GoldRule />
      </section>

      <section className="specialties" id="accompagnements">
        <div className="specialty-grid">
          <article className="specialty">
            <Sprout className="sprout-top" />
            <h2 className="serif">
              Perte de poids,
              <br />
              surpoids et obésité
            </h2>
            <div className="arch">
              <img src="/media/perte-de-poids.png" alt="Préparation d’un repas équilibré" />
            </div>
            <p className="lead">
              Vous souhaitez perdre du poids, mais vous êtes fatigué des régimes, des restrictions et des
              frustrations qui les accompagnent ? Le poids ou les habitudes alimentaires de votre enfant vous
              préoccupent ?
            </p>
            <p className="body">
              J’accompagne les adultes, les enfants et les adolescents dans la prise en charge du surpoids et de
              l’obésité. Ensemble, nous prendrons le temps de comprendre votre histoire, vos habitudes
              alimentaires et les difficultés que vous rencontrez, afin de construire un équilibre alimentaire
              durable, respectueux de vos besoins, de vos envies et de votre quotidien familial.
            </p>
          </article>
          <article className="specialty">
            <Sprout className="sprout-top" />
            <h2 className="serif">
              Troubles du
              <br />
              comportement alimentaire
            </h2>
            <div className="arch">
              <img src="/media/comportement.png" alt="Échange bienveillant en consultation" />
            </div>
            <p className="lead">
              L’alimentation, le poids ou le regard que vous portez sur votre corps occupent une place trop
              importante dans votre quotidien ? Vous ressentez de la culpabilité après avoir mangé, traversez des
              périodes de restriction ou avez parfois le sentiment de perdre le contrôle face à la nourriture ?
            </p>
            <p className="body">
              Je vous accompagne avec bienveillance et sans jugement pour vous aider à mieux comprendre votre
              comportement alimentaire, à identifier les difficultés qui l’entourent et à retrouver progressivement
              une relation plus sereine avec votre alimentation et votre corps.
            </p>
          </article>
          <article className="specialty">
            <Sprout className="sprout-top" />
            <h2 className="serif">
              Maladies chroniques
              <br />
              et aiguës
            </h2>
            <div className="arch">
              <img src="/media/maladies.png" alt="Assiette équilibrée et accompagnement médical" />
            </div>
            <p className="lead">
              Vous êtes confronté à une maladie qui bouleverse votre quotidien, vos habitudes alimentaires ou
              votre appétit ? Vous vous demandez comment adapter votre alimentation à votre état de santé et à
              vos traitements ?
            </p>
            <p className="body">
              Qu’il s’agisse d’un cancer, d’une maladie cardiovasculaire, d’une endométriose, d’un diabète ou
              encore d’une maladie inflammatoire, je vous accompagne dans l’adaptation de votre alimentation à
              vos besoins spécifiques. Ensemble, nous rechercherons des solutions concrètes pour préserver votre
              état nutritionnel, votre qualité de vie et le plaisir de manger, en complément de votre prise en
              charge médicale.
            </p>
          </article>
        </div>
      </section>

      <section className="difference">
        <img className="decor decor-a" src="/media/rameau-white.png" alt="" />
        <img className="decor decor-b" src="/media/rameau-white.png" alt="" />
        <div className="difference-inner">
          <h2>
            Et si la différence résidait dans la façon
            <em>dont vous êtes accompagné ?</em>
          </h2>
          <GoldRule dark />
          <div className="diff-card">
            <p>
              Changer ses habitudes alimentaires peut sembler difficile, voire décourageant. Il est alors
              essentiel de pouvoir partager vos difficultés sans avoir à vous justifier, partager vos réussites,
              aussi petites soient-elles et exprimer vos doutes, vos inquiétudes et vos moments de découragement
              avec la certitude d’être écouté et compris.
            </p>
            <p>
              Ensemble, nous prendrons le temps de comprendre vos difficultés, de valoriser vos progrès et de
              trouver des solutions adaptées à votre réalité, à vos capacités et à votre rythme.
            </p>
            <GoldRule />
            <strong>Parce qu’il est plus facile d’avancer lorsque l’on se sent véritablement accompagné.</strong>
          </div>
        </div>
        <svg className="band-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#ffffff" d="M0,28 C420,70 1020,0 1440,34 L1440,70 L0,70 Z" />
        </svg>
      </section>

      <section className="steps-intro" id="accompagnement">
        <img className="decor decor-a" src="/media/rameau-mauve.png" alt="" />
        <img className="decor decor-b" src="/media/rameau-mauve.png" alt="" />
        <div className="steps-intro-inner">
          <h2>
            Comment se passe votre
            <em>accompagnement diététique ?</em>
          </h2>
          <GoldRule />
          <p>
            Vous avez peut-être déjà une idée précise de ce que vous souhaitez accomplir. Peut-être
            ressentez-vous simplement le besoin de changer quelque chose, sans vraiment savoir par où commencer.
          </p>
          <p>
            Quelle que soit votre situation, nous prendrons le temps de construire ensemble un accompagnement
            adapté à vos besoins, à vos attentes et à votre quotidien.
          </p>
          <div className="thin-rule" />
          <p className="closer">Découvrez les trois grandes étapes de votre accompagnement.</p>
        </div>
      </section>

      <section className="step" id="premiere-consultation">
        <div className="step-grid">
          <div className="step-copy">
            <h3 className="script">La première consultation</h3>
            <hr className="step-line" />
            <p className="sub serif-italic">Votre histoire est notre point de départ.</p>
            <p>
              Notre première rencontre est avant tout un moment d’échange, durant lequel je prendrai le temps de
              vous écouter et de découvrir votre histoire, votre parcours médical, vos habitudes de vie et votre
              rapport à l’alimentation.
            </p>
            <p>
              Dans un climat de confiance et sans jugement, vous pourrez me faire part de vos attentes, de vos
              préoccupations, mais également des démarches que vous avez déjà entreprises et des difficultés que
              vous avez pu rencontrer.
            </p>
            <p>
              Ensemble, nous prendrons le temps d’identifier ce qui est important pour vous, ce que vous
              souhaitez changer, mais aussi ce que vous souhaitez préserver.
            </p>
            <p className="closing">
              À l’issue de cette première consultation, nous définirons ensemble des objectifs personnalisés et
              les premières actions à mettre en place pour vous en rapprocher.
            </p>
          </div>
          <div className="step-visual">
            <img
              className="step-photo"
              src="/media/cabinet-ensemble.webp"
              alt="Le cabinet de Margot Hubert à Retonfey"
            />
            <img className="step-sprig" src="/media/rameau-gold.png" alt="" />
          </div>
        </div>
      </section>

      <section className="step reverse">
        <div className="step-grid">
          <div className="step-copy">
            <h3 className="script">Votre Accompagnement</h3>
            <hr className="step-line" />
            <p className="sub serif-italic">À votre rythme, à vos côtés.</p>
            <p>
              Au fil de nos consultations, nous prendrons le temps de faire le point sur votre évolution, de
              partager vos réussites et d’échanger autour des difficultés que vous rencontrez dans votre
              quotidien.
            </p>
            <p>
              Parce qu’un changement d’habitudes est rarement un chemin sans obstacles, je tiens à être à vos
              côtés dans les moments où vous progressez, mais également dans ceux où vous avez le sentiment de ne
              plus avancer.
            </p>
            <p>
              Répondre à vos interrogations, vous soutenir dans les moments de doute et vous aider à trouver des
              solutions face aux difficultés rencontrées font partie de mes priorités.
            </p>
            <p className="closing">Vous n’êtes plus seul·e !</p>
          </div>
          <div className="step-visual">
            <img
              className="step-photo"
              src="/media/cabinet-fenetre.webp"
              alt="Espace d’accueil du cabinet, près de la fenêtre"
            />
            <img className="step-sprig" src="/media/rameau-gold.png" alt="" />
          </div>
        </div>
      </section>

      <section className="step">
        <div className="step-grid">
          <div className="step-copy">
            <h3 className="script">La Sérénité</h3>
            <hr className="step-line" />
            <p className="sub serif-italic">Quand l’alimentation retrouve sa juste place dans votre vie.</p>
            <p>
              Au-delà de l’atteinte de vos objectifs, mon souhait est de vous permettre de gagner durablement en
              confiance, en autonomie et en sérénité.
            </p>
            <p>
              Grâce à un accompagnement qui vous ressemble, vous pourrez alors apprécier le chemin parcouru et
              ressentir la satisfaction et la fierté d’avoir atteint les objectifs qui vous tenaient tant à cœur.
            </p>
            <p>Et avec eux, vous aurez peut-être gagné bien davantage.</p>
            <p>
              Retrouver le plaisir de manger, partager un repas avec vos proches sans appréhension, mieux
              comprendre vos besoins, faire confiance à vos sensations et vous sentir plus libre dans vos choix
              alimentaires.
            </p>
            <p className="closing">
              Peut-être découvrirez-vous alors d’autres bénéfices auxquels vous n’aviez pas nécessairement pensé
              en franchissant la porte de mon cabinet.
            </p>
          </div>
          <div className="step-visual">
            <img
              className="step-photo"
              src="/media/cabinet-etagere.webp"
              alt="Détail de l’étagère du cabinet"
            />
            <img className="step-sprig" src="/media/rameau-gold.png" alt="" />
          </div>
        </div>
      </section>

      <section className="sage-band" id="tarifs">
        <img className="decor decor-a" src="/media/rameau-sage.png" alt="" />
        <img className="decor decor-b" src="/media/rameau-sage.png" alt="" />
        <div className="together">
          <div className="avatar-wrap">
            <img src="/media/margot-medaillon.png" alt="Portrait de Margot Hubert" />
          </div>
          <h2>Faisons le premier pas ensemble.</h2>
          <p>
            Quels que soient votre histoire, vos difficultés ou les objectifs que vous souhaitez atteindre, je
            serais heureuse de vous accompagner dans cette démarche et de vous aider à retrouver une relation
            plus sereine avec votre alimentation.
          </p>
          <GoldRule />
          <p className="closing">Il ne reste plus qu’à faire le premier pas. Ensemble.</p>
        </div>
        <div className="price-grid">
          <article className="price-card">
            <h3>
              Consultation diététique
              <br />
              individuelle
            </h3>
            <GoldRule />
            <p className="price">60 €</p>
            <p className="duration">
              <Clock /> Durée : 1 heure
            </p>
            <p className="desc">
              Un moment qui vous est entièrement consacré, durant lequel nous prendrons le temps d’échanger
              autour de vos besoins, de vos difficultés et de vos objectifs afin de construire un accompagnement
              personnalisé, adapté à votre mode de vie et à vos attentes.
            </p>
            <p className="tagline">Accordez-vous du temps pour prendre soin de vous.</p>
            <a className="btn btn-sage" href={DOCTOLIB} target="_blank" rel="noreferrer">
              Prendre rendez-vous <ArrowRight />
            </a>
          </article>
          <article className="price-card">
            <h3>
              Consultation diététique
              <br />
              en duo
            </h3>
            <GoldRule />
            <p className="price">100 €</p>
            <p className="duration">
              <Clock /> Durée : 1 heure 30
            </p>
            <p className="desc">
              Un moment d’échange et de partage pour vous permettre d’avancer ensemble, tout en respectant les
              besoins, les habitudes et les objectifs de chacun. Nous rechercherons des solutions adaptées à
              votre quotidien commun, afin que vous puissiez vous soutenir mutuellement dans vos changements.
            </p>
            <p className="tagline">Avancez à deux, chacun à son rythme.</p>
            <a className="btn btn-sage" href={DOCTOLIB} target="_blank" rel="noreferrer">
              Prendre rendez-vous <ArrowRight />
            </a>
          </article>
        </div>
      </section>

      <section className="reviews" id="avis">
        <img className="decor decor-a" src="/media/rameau-mauve.png" alt="" />
        <img className="decor decor-b" src="/media/rameau-mauve.png" alt="" />
        <div className="reviews-inner">
          <h2 className="script">Vos avis sur Google</h2>
          <GoldRule />
          <div className="review-stage">
            <div className="side-arrows">
              <button type="button" className="arrow prev" aria-label="Avis précédents" onClick={() => go(safePage - 1)}>
                <ChevronLeft />
              </button>
              <button type="button" className="arrow next" aria-label="Avis suivants" onClick={() => go(safePage + 1)}>
                <ChevronRight />
              </button>
            </div>
            <div className="review-grid">
            {visible.map(({ review, index }) => {
              const open = openReviews.includes(index);
              return (
                <article className="review" key={review.name}>
                  <div className="quote-badge">
                    <img src="/media/guillemets.png" alt="" />
                  </div>
                  <h3>{review.name}</h3>
                  <Stars />
                  <p className={open ? "review-text" : "review-text clamped"}>{review.text}</p>
                  <button
                    type="button"
                    className="read-more"
                    onClick={() =>
                      setOpenReviews((curr) =>
                        curr.includes(index) ? curr.filter((n) => n !== index) : [...curr, index],
                      )
                    }
                  >
                    {open ? "Réduire" : "Lire la suite"}
                  </button>
                </article>
              );
            })}
            </div>
          </div>
          <div className="review-nav">
            <button type="button" className="arrow" aria-label="Avis précédents" onClick={() => go(safePage - 1)}>
              <ChevronLeft />
            </button>
            <div className="dots">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Page ${i + 1} des avis`}
                  aria-current={i === safePage}
                  onClick={() => setPage(i)}
                />
              ))}
            </div>
            <button type="button" className="arrow" aria-label="Avis suivants" onClick={() => go(safePage + 1)}>
              <ChevronRight />
            </button>
          </div>
          <a className="btn btn-plum" href={GOOGLE} target="_blank" rel="noreferrer">
            Voir les avis sur Google <ArrowUpRight />
          </a>
        </div>
      </section>

      <div className="logo-break" aria-hidden="true">
        <span>
          <Sprout />
        </span>
      </div>
      <section className="logo-block" aria-label="Margot Hubert, diététicienne nutritionniste">
        <img src="/media/logo-complet.png" alt="Margot Hubert, diététicienne nutritionniste" />
      </section>

      <section className="faq" id="faq">
        <div className="faq-list">
          {faq.map((item, index) => {
            const open = openFaq === index;
            return (
              <article className={open ? "faq-item open" : "faq-item"} key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                  >
                    <Sprout className="leaf" />
                    <span className="label">{item.q}</span>
                    <span className="chev" aria-hidden="true">
                      <ChevronDown />
                    </span>
                  </button>
                </h3>
                {open && (
                  <div className="faq-a">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {item.closing && <p className="closing">{item.closing}</p>}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="contact" id="contact">
        <img className="decor decor-a" src="/media/rameau-sage.png" alt="" />
        <img className="decor decor-b" src="/media/rameau-mauve.png" alt="" />
        <div className="contact-grid">
          <div>
            <h2 className="script">Restons en contact !</h2>
            <GoldRule align="left" />
            <div className="contact-lead">
              <p>
                Vous souhaitez obtenir davantage de renseignements, échanger autour de votre situation ou prendre
                rendez-vous pour une première consultation ?
              </p>
              <p>Je me ferai un plaisir de répondre à vos questions et de vous accompagner dans votre démarche.</p>
            </div>
            <div className="who">
              <p className="script">Margot Hubert</p>
              <strong>Diététicienne nutritionniste à Retonfey, près de Metz</strong>
            </div>
            <div className="cinfo">
              <div className="cinfo-row">
                <span className="ico">
                  <MapPin />
                </span>
                <div>
                  <h3>Mon cabinet</h3>
                  <p>
                    Maison Communale de Retonfey
                    <br />
                    10 bis rue de Metz
                    <br />
                    57645 Retonfey, Moselle
                  </p>
                  <ul>
                    <li>Cabinet situé au premier étage avec ascenseur.</li>
                    <li>Stationnement gratuit sur le parking de la mairie.</li>
                  </ul>
                </div>
              </div>
              <div className="cinfo-row">
                <span className="ico">
                  <Phone />
                </span>
                <div>
                  <h3>Téléphone</h3>
                  <p>
                    <a href="tel:+33642953329">06 42 95 33 29</a>
                  </p>
                </div>
              </div>
              <div className="cinfo-row">
                <span className="ico">
                  <Mail />
                </span>
                <div>
                  <h3>Adresse e-mail</h3>
                  <p>
                    <a href="mailto:margothubertdiet@gmail.com">margothubertdiet@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className="cinfo-row">
                <span className="ico">
                  <Calendar />
                </span>
                <div>
                  <h3>Jours de consultation</h3>
                  <p>Mercredi, jeudi et vendredi, sur rendez-vous.</p>
                </div>
              </div>
            </div>
            <a className="btn btn-plum" href={DOCTOLIB} target="_blank" rel="noreferrer">
              Prendre rendez-vous sur Doctolib <ArrowRight />
            </a>
          </div>

          <div className="form-card">
            {sent ? (
              <div className="thanks" role="status">
                <h3>Merci pour votre message !</h3>
                <p>Je l’ai bien reçu et reviendrai vers vous dans les meilleurs délais.</p>
                <p>
                  À très bientôt,
                  <br />
                  Margot.
                </p>
              </div>
            ) : (
              <>
                <h3>Envoyez-moi un message</h3>
                <p className="intro-note">
                  Vous pouvez également me contacter directement à l’aide du formulaire ci-dessous. Je prendrai le
                  temps de vous répondre dans les meilleurs délais.
                </p>
                <form
                  className="fields"
                  method="post"
                  action="https://api.web3forms.com/submit"
                  onSubmit={onSubmit}
                  noValidate
                >
                  <input type="hidden" name="access_key" value="4a2a9373-71c4-483e-a9a9-782b99968173" />
                  <input type="hidden" name="subject" value="Nouveau message depuis margothubertdiet.com" />
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                  />
                  <div className="field-row">
                    <div>
                      <label htmlFor="nom">
                        Nom <i>*</i>
                      </label>
                      <input id="nom" name="nom" autoComplete="family-name" required />
                    </div>
                    <div>
                      <label htmlFor="prenom">
                        Prénom <i>*</i>
                      </label>
                      <input id="prenom" name="prenom" autoComplete="given-name" required />
                    </div>
                  </div>
                  <div className="field-row">
                    <div>
                      <label htmlFor="email">
                        Adresse e-mail <i>*</i>
                      </label>
                      <input id="email" name="email" type="email" autoComplete="email" required />
                    </div>
                    <div>
                      <label htmlFor="telephone">Numéro de téléphone (facultatif)</label>
                      <input id="telephone" name="telephone" type="tel" autoComplete="tel" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="objet">
                      Objet de votre demande <i>*</i>
                    </label>
                    <input id="objet" name="objet" required />
                  </div>
                  <div>
                    <label htmlFor="message">
                      Votre message <i>*</i>
                    </label>
                    <textarea id="message" name="message" required />
                  </div>
                  <p className="privacy-note">
                    <Lock />
                    Pour préserver la confidentialité de vos informations, merci de ne pas transmettre de données
                    médicales sensibles via ce formulaire.
                  </p>
                  <label className="consent">
                    <input type="checkbox" name="consent" required />
                    <span>
                      J’ai pris connaissance de la <Link to="/confidentialite">politique de confidentialité</Link>.
                    </span>
                  </label>
                  {error && (
                    <p className="form-error" role="alert">
                      {error}
                    </p>
                  )}
                  <button className="btn btn-sage" type="submit" disabled={sending}>
                    {sending ? "Envoi en cours…" : "Envoyer mon message"} <Send />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
