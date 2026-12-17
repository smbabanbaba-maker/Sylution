import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { LOGO_SRC, SOLUTIONS } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { SiteLanguageSwitch } from "@/components/site/SiteLanguageSwitch";
import { cn } from "@/lib/utils";
import { SiteSearch } from "@/components/site/SiteSearch";
import { FINDER_TEXT } from "@/lib/site-pages";

const MAIN = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/iot", key: "nav.iot" },
  { to: "/platforms", key: "nav.platforms" },
  { to: "/sysmart-agro", key: "nav.sysmart" },
  { to: "/projects", key: "nav.projects" },
  { to: "/ai", key: "nav.ai" },
  { to: "/electronics", key: "nav.electronics" },
  { to: "/products", key: "nav.products" },
  { to: "/industries", key: "nav.industries" },
  { to: "/research", key: "nav.research" },
  { to: "/training", key: "nav.training" },
  { to: "/gallery", key: "nav.gallery" },
  { to: "/news", key: "nav.news" },
  { to: "/partners", key: "nav.partners" },
  { to: "/investors", key: "nav.investors" },
] as const;

const PRIMARY: string[] = ["/platforms", "/products", "/training"];
const HIDDEN_FROM_MORE: string[] = ["/", "/about"];

export function Nav() {
  const { t, lang } = useLang();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => { setOpen(false); setSolOpen(false); setMoreOpen(false); }, [pathname]);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1280px)");
    const close = () => { if (media.matches) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); setSolOpen(false); setMoreOpen(false); } };
    media.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => { media.removeEventListener("change", close); window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        "site-header",
        scrolled && "site-header--scrolled",
      )}
    >
      <div className="nav-header container-x flex h-16 items-center justify-between gap-3 lg:h-[4.5rem]">
        <Link
          to="/"
          className="nav-header__brand group flex shrink-0 items-center transition-opacity hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <img
            src={LOGO_SRC}
            alt="SYLUTION LTD"
            className="site-brand-logo"
          />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {MAIN.slice(0, 2).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              label={t(item.key)}
              active={isPathActive(pathname, item.to)}
            />
          ))}

          <div
            className="relative"
            onMouseEnter={() => setSolOpen(true)}
            onMouseLeave={() => setSolOpen(false)}
          >
            <Link
              to="/solutions"
              aria-expanded={solOpen}
              className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
            >
              {t("nav.solutions")}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-300",
                  solOpen && "rotate-180",
                )}
              />
            </Link>
            {solOpen && (
              <div className="absolute left-1/2 top-full w-[min(46rem,70vw)] -translate-x-1/2 pt-3">
                <div className="grid grid-cols-3 gap-1 rounded-3xl border border-border bg-popover/95 p-3 shadow-luxe backdrop-blur-xl animate-in fade-in-0 zoom-in-95 duration-200">
                  {SOLUTIONS.map((s) => (
                    <Link
                      key={s.slug}
                      to="/solutions/$slug"
                      params={{ slug: s.slug }}
                      className="rounded-2xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {MAIN.filter((i) => PRIMARY.includes(i.to)).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              label={t(item.key)}
              active={isPathActive(pathname, item.to)}
            />
          ))}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              aria-expanded={moreOpen}
              type="button"
              onClick={(event) => setMoreOpen((v) => event.detail === 0 ? !v : true)}
              className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
            >
              {t("nav.more")}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-300",
                  moreOpen && "rotate-180",
                )}
              />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full w-56 pt-3">
                <div className="grid max-h-[calc(100dvh-6rem)] overflow-y-auto gap-1 rounded-3xl border border-border bg-popover/95 p-3 shadow-luxe backdrop-blur-xl animate-in fade-in-0 zoom-in-95 duration-200">
                  <Link
                    to="/explore"
                    className="rounded-2xl px-3 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
                  >
                    {FINDER_TEXT[lang].allPages}
                  </Link>
                  {MAIN.filter(
                    (i) => !PRIMARY.includes(i.to) && !HIDDEN_FROM_MORE.includes(i.to),
                  ).map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-2xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="nav-header__actions flex items-center gap-2">
          <SiteSearch />
          <SiteLanguageSwitch />

          <Link
            to="/contact"
            className="btn-base btn-primary nav-contact hidden px-4 py-2.5 md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {t("nav.contact")}
          </Link>

          <button
            className="site-nav-menu-button grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-card/70 backdrop-blur transition-colors hover:bg-accent xl:hidden"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu-surface text-foreground shadow-luxe site-mobile-menu overflow-y-auto overscroll-contain border-t border-border animate-in fade-in-0 slide-in-from-top-2 duration-300 xl:hidden">
          <div className="container-x space-y-1 py-5">
            {[...MAIN, { to: "/contact", key: "nav.contact" } as const].map((item) => {
              const active = isPathActive(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-xl px-3 text-[0.975rem] font-medium transition-colors",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted hover:text-primary active:bg-muted",
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <Link
              to="/explore"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-3 text-[0.975rem] font-semibold text-primary transition-colors hover:bg-muted"
            >
              {FINDER_TEXT[lang].allPages}
            </Link>
            <div className="pt-3">
              <p className="eyebrow px-3 pb-2">{t("nav.solutions")}</p>
              <div className="grid grid-cols-2 gap-1">
                {SOLUTIONS.map((s) => (
                  <Link
                    key={s.slug}
                    to="/solutions/$slug"
                    params={{ slug: s.slug }}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-xl px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function isPathActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

function NavLink({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className="nav-link"
      data-active={active ? "true" : undefined}
    >
      {label}
    </Link>
  );
}

