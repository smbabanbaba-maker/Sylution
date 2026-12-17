import { ArrowUpRight, Brain, CircuitBoard, GraduationCap } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

const PATHWAYS = [
  {
    id: "products",
    href: "/sysmart-agro" as const,
    icon: CircuitBoard,
    label: "hero.paths.products.label",
    title: "hero.paths.products.title",
    detail: "hero.paths.products.detail",
  },
  {
    id: "services",
    href: "/solutions" as const,
    icon: Brain,
    label: "hero.paths.services.label",
    title: "hero.paths.services.title",
    detail: "hero.paths.services.detail",
  },
  {
    id: "academy",
    href: "/training" as const,
    icon: GraduationCap,
    label: "hero.paths.training.label",
    title: "hero.paths.training.title",
    detail: "hero.paths.training.detail",
  },
] as const;

export function HomeHero() {
  const { t, tr } = useLang();

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="container-x home-hero__layout">
        <div className="home-hero__main">
          <div className="home-hero__copy">
            <p className="home-hero__eyebrow"><span aria-hidden="true" />{t("hero.eyebrow")}</p>
            <h1 id="home-hero-title" className="home-hero__title">
              {t("hero.titleLead")}{" "}<span>{t("hero.titleAccent")}</span>
            </h1>
            <p className="home-hero__description">{t("hero.sub")}</p>
            <div className="home-hero__actions">
              <Link to="/platforms" className="btn-base btn-primary">
                {tr("Explore our technology")} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/solutions" className="btn-base btn-ghost">
                {tr("Discover our solutions")} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="home-hero__visual">
            <img src="/brand/tech-robotics.jpg" alt="Illustrative robotics and electronics development" fetchPriority="high" decoding="async" />
          </div>
        </div>
        <div className="home-hero__paths" aria-label={t("hero.paths.heading")}>
          <h2>{t("hero.paths.heading")}</h2>
          <div className="home-hero__paths-list">
            {PATHWAYS.map((pathway) => (
              <Link key={pathway.id} to={pathway.href} className="home-hero__path">
                <span className="home-hero__path-icon" aria-hidden="true"><pathway.icon /></span>
                <span className="home-hero__path-copy">
                  <strong>{t(pathway.title)}</strong>
                  <span>{t(pathway.detail)}</span>
                </span>
                <ArrowUpRight className="home-hero__path-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
