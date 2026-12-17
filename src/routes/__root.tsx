import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";

import { LanguageProvider } from "@/lib/i18n";
import { Nav } from "@/components/site/Nav";
import { LeadForm } from "@/components/site/LeadForm";
import { Footer } from "@/components/site/Footer";
import { SylutionAssistant } from "@/components/site/SylutionAssistant";
import { CONTACT } from "@/lib/site-data";
import { absoluteUrl } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-base btn-primary">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-base btn-primary"
          >
            Try again
          </button>
          <a href="/" className="btn-base btn-ghost">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SYLUTION | AgriTech & Intelligent Systems" },
      {
        name: "description",
        content:
          "SYLUTION combines AI, IoT, electronics and field engineering to develop practical technology for agriculture, energy and industry in Nigeria.",
      },
      { name: "author", content: "SYLUTION" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#ffffff" },
      { name: "application-name", content: "SYLUTION" },
      { name: "apple-mobile-web-app-title", content: "SYLUTION" },
      { property: "og:site_name", content: "SYLUTION" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "SYLUTION | AgriTech & Intelligent Systems" },
      { name: "twitter:title", content: "SYLUTION | AgriTech & Intelligent Systems" },
      {
        property: "og:description",
        content:
          "AI, IoT and engineering for practical challenges in agriculture, energy and industry. Based at TIC Kano, Nigeria.",
      },
      {
        name: "twitter:description",
        content:
          "AI, IoT and engineering for practical challenges in agriculture, energy and industry. Based at TIC Kano, Nigeria.",
      },
      {
        property: "og:image",
        content: "https://www.sylution.com.ng/brand/sylution-social-preview.jpg",
      },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Official SYLUTION LTD logo" },
      {
        name: "twitter:image",
        content: "https://www.sylution.com.ng/brand/sylution-social-preview.jpg",
      },
      { name: "twitter:image:alt", content: "Official SYLUTION LTD logo" },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl(matches[matches.length - 1]?.pathname ?? "/") },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Manrope:wght@400;500;600;700&display=swap",
      },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      {
        rel: "icon",
        href: "/brand/sylution-globe-favicon-48.png",
        type: "image/png",
        sizes: "48x48",
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
        sizes: "16x16 32x32 48x48 64x64 128x128 256x256",
      },
      {
        rel: "apple-touch-icon",
        href: "/brand/sylution-globe-apple-touch.png",
        sizes: "180x180",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <ScrollTop />
        <FloatingActionsVisibility />
        <RouteProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="min-h-screen">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <LeadForm />
        <Footer />
        <FloatingWhatsApp />
        <SylutionAssistant />
        <Toaster position="top-right" richColors />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

function RouteProgress() {
  const pending = useRouterState({ select: (s) => s.status === "pending" });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
      <div
        className={`h-full origin-left bg-primary transition-[transform,opacity] duration-500 ease-out ${
          pending ? "scale-x-90 opacity-100" : "scale-x-0 opacity-0"
        }`}
      />
    </div>
  );
}

function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 0.7, 0.25, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function ScrollTop() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function FloatingActionsVisibility() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (pathname !== "/" && pathname !== "/sysmart-agro") {
      document.documentElement.removeAttribute("data-home-quiet-zone-visible");
      return;
    }

    const updateVisibility = () => {
      const hero = document.querySelector(".home-hero");
      const approach = document.querySelector(".home-approach-section");
      const heroVisible = hero instanceof HTMLElement && hero.getBoundingClientRect().bottom > 0;
      const approachRect = approach?.getBoundingClientRect();
      const approachVisible = Boolean(
        approachRect && approachRect.bottom > 0 && approachRect.top < window.innerHeight,
      );
      const sysmartSectionVisible =
        pathname === "/sysmart-agro" &&
        Array.from(document.querySelectorAll(".sysmart-quiet-section")).some((section) => {
          const rect = section.getBoundingClientRect();
          return rect.bottom > 0 && rect.top < window.innerHeight;
        });
      document.documentElement.toggleAttribute(
        "data-home-quiet-zone-visible",
        heroVisible || approachVisible || sysmartSectionVisible,
      );
    };

    const frame = window.requestAnimationFrame(updateVisibility);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      document.documentElement.removeAttribute("data-home-quiet-zone-visible");
    };
  }, [pathname]);

  return null;
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${CONTACT.whatsapp}`}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with SYLUTION on WhatsApp"
      className="floating-whatsapp fixed bottom-[4.75rem] right-4 z-50 grid h-12 w-12 place-items-center rounded-full transition-transform duration-300 hover:scale-110 active:scale-95 sm:bottom-5 sm:right-[6.5rem] sm:h-14 sm:w-14"
    >
      <img
        src="/brand/social/whatsapp.svg"
        alt=""
        aria-hidden="true"
        className="h-7 w-7 object-contain"
      />
    </a>
  );
}
