import { Link, useRouterState } from "@tanstack/react-router";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="site-header">
      <Link
        to="/"
        className="brand"
        aria-label="Margot Hubert, retour à l’accueil"
        onClick={(e) => {
          if (pathname === "/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        <img src="/media/logo-complet.png" alt="Margot Hubert, diététicienne nutritionniste" />
      </Link>
    </header>
  );
}
