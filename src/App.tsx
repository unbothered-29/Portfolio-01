import { useCallback, useEffect, useRef, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { AtmosphericBackground } from "./components/BlurOrb";
import { GlassNavbar } from "./components/GlassNavbar";
import { FullscreenNavOverlay } from "./components/FullscreenNavOverlay";
import { Hero } from "./components/Hero";
import { WorkSection } from "./components/WorkSection";
import { StackSection } from "./components/StackSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { AboutSection } from "./components/AboutSection";
import { PersonalEditorialSpread } from "./components/PersonalEditorialSpread";
import { ConnectSection } from "./components/ConnectSection";
import { ContactSection } from "./components/ContactSection";
import { ContactModal } from "./components/ContactModal";
import { CaseStudyModal } from "./components/CaseStudyModal";
import { GlassCursor } from "./components/GlassCursor";
import { NotFoundPage } from "./components/NotFoundPage";
import { Project } from "./types";
import {
  AppRoute,
  HOME_SEO_META,
  getProjectPath,
  getProjectSeoMeta,
  parseAppRoute,
} from "./lib/projectRoutes";

function setMetaTag(selector: string, attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function syncDocumentMeta(route: AppRoute) {
  if (route.type === "project") {
    const meta = getProjectSeoMeta(route.project);
    document.title = meta.title;
    setMetaTag('meta[name="description"]', "name", "description", meta.description);
    setMetaTag('meta[name="robots"]', "name", "robots", HOME_SEO_META.robots);
    setMetaTag('meta[name="googlebot"]', "name", "googlebot", HOME_SEO_META.robots);
    setCanonicalLink(meta.canonicalUrl);
    setMetaTag('meta[property="og:type"]', "property", "og:type", "article");
    setMetaTag('meta[property="og:url"]', "property", "og:url", meta.canonicalUrl);
    setMetaTag('meta[property="og:title"]', "property", "og:title", meta.title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", meta.description);
    setMetaTag('meta[property="og:image"]', "property", "og:image", meta.ogImage);
    setMetaTag('meta[property="og:image:secure_url"]', "property", "og:image:secure_url", meta.ogImage);
    setMetaTag('meta[property="og:image:alt"]', "property", "og:image:alt", meta.imageAlt);
    setMetaTag('meta[name="twitter:url"]', "name", "twitter:url", meta.canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", meta.description);
    setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", meta.ogImage);
    setMetaTag('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", meta.imageAlt);
    return;
  }

  if (route.type === "not-found") {
    document.title = "Page Not Found — Jessicaa Chauhan";
    setMetaTag('meta[name="robots"]', "name", "robots", "noindex");
    setMetaTag('meta[name="googlebot"]', "name", "googlebot", "noindex");
    return;
  }

  document.title = HOME_SEO_META.title;
  setMetaTag('meta[name="description"]', "name", "description", HOME_SEO_META.description);
  setMetaTag('meta[name="robots"]', "name", "robots", HOME_SEO_META.robots);
  setMetaTag('meta[name="googlebot"]', "name", "googlebot", HOME_SEO_META.robots);
  setCanonicalLink(HOME_SEO_META.canonicalUrl);
  setMetaTag('meta[property="og:type"]', "property", "og:type", HOME_SEO_META.ogType);
  setMetaTag('meta[property="og:url"]', "property", "og:url", HOME_SEO_META.canonicalUrl);
  setMetaTag('meta[property="og:title"]', "property", "og:title", HOME_SEO_META.title);
  setMetaTag('meta[property="og:description"]', "property", "og:description", HOME_SEO_META.description);
  setMetaTag('meta[property="og:image"]', "property", "og:image", HOME_SEO_META.ogImage);
  setMetaTag('meta[property="og:image:secure_url"]', "property", "og:image:secure_url", HOME_SEO_META.ogImage);
  setMetaTag('meta[property="og:image:alt"]', "property", "og:image:alt", HOME_SEO_META.imageAlt);
  setMetaTag('meta[name="twitter:url"]', "name", "twitter:url", HOME_SEO_META.canonicalUrl);
  setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", HOME_SEO_META.title);
  setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", HOME_SEO_META.description);
  setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", HOME_SEO_META.ogImage);
  setMetaTag('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", HOME_SEO_META.imageAlt);
}

function restoreScrollInstant(y: number) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: Math.max(0, y), behavior: "instant" as ScrollBehavior });
    });
  });
}

function MainPortfolioContent() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseAppRoute(window.location.pathname)
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const savedScrollYRef = useRef<number | null>(null);
  const openedFromHomeRef = useRef(false);
  const pushedProjectCountRef = useRef(0);

  const selectedProject = route.type === "project" ? route.project : null;

  useEffect(() => {
    syncDocumentMeta(route);
  }, [route]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const nextRoute = parseAppRoute(window.location.pathname);
      setRoute(nextRoute);

      if (nextRoute.type === "home") {
        const stateScrollY =
          typeof event.state?.scrollY === "number" ? event.state.scrollY : null;
        const targetScrollY = stateScrollY ?? savedScrollYRef.current;

        openedFromHomeRef.current = false;
        pushedProjectCountRef.current = 0;

        if (targetScrollY !== null) {
          savedScrollYRef.current = null;
          restoreScrollInstant(targetScrollY);
        }
      } else if (nextRoute.type === "project" && openedFromHomeRef.current) {
        pushedProjectCountRef.current = Math.max(
          1,
          pushedProjectCountRef.current - 1
        );
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openProject = useCallback(
    (project: Project) => {
      const targetPath = getProjectPath(project);

      if (route.type === "home") {
        const currentY = window.scrollY;
        savedScrollYRef.current = currentY;
        openedFromHomeRef.current = true;
        pushedProjectCountRef.current = 1;

        window.history.replaceState(
          { ...(window.history.state || {}), scrollY: currentY },
          "",
          window.location.pathname + window.location.search + window.location.hash
        );
        window.history.pushState(
          { projectSlug: project.slug, fromHome: true },
          "",
          targetPath
        );
      } else if (route.type === "project") {
        if (route.project.slug === project.slug) return;
        if (openedFromHomeRef.current) {
          pushedProjectCountRef.current += 1;
        }
        window.history.pushState(
          { projectSlug: project.slug, fromHome: openedFromHomeRef.current },
          "",
          targetPath
        );
      } else {
        window.history.pushState(
          { projectSlug: project.slug, fromHome: false },
          "",
          targetPath
        );
      }

      setRoute({ type: "project", project });
    },
    [route]
  );

  const closeProject = useCallback(() => {
    if (openedFromHomeRef.current && pushedProjectCountRef.current === 1) {
      window.history.back();
      return;
    }

    const targetScrollY = openedFromHomeRef.current
      ? savedScrollYRef.current ?? 0
      : 0;

    openedFromHomeRef.current = false;
    pushedProjectCountRef.current = 0;
    savedScrollYRef.current = null;

    window.history.pushState({ scrollY: targetScrollY }, "", "/");
    setRoute({ type: "home" });
    restoreScrollInstant(targetScrollY);
  }, []);

  const handleGoHome = useCallback(() => {
    openedFromHomeRef.current = false;
    pushedProjectCountRef.current = 0;
    savedScrollYRef.current = null;
    window.history.pushState({ scrollY: 0 }, "", "/");
    setRoute({ type: "home" });
    restoreScrollInstant(0);
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === "contact" || sectionId === "connect") {
      executeScroll("connect");
      return;
    }
    executeScroll(sectionId);
  };

  const executeScroll = (sectionId: string) => {
    if (sectionId === "top" || sectionId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        const targetY = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }
    }
  };

  if (route.type === "not-found") {
    return (
      <>
        <NotFoundPage onGoHome={handleGoHome} />
        <GlassCursor />
      </>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] dark:bg-[#09080E] text-[#34154E] dark:text-[#F5F3FA] font-sora selection:bg-[#C4B5FD]/40 selection:text-[#34154E] dark:selection:bg-[#A78BFA]/30 dark:selection:text-white overflow-x-clip transition-colors duration-500">
      {/* 1. Atmospheric Soft Blur Glow Background */}
      <AtmosphericBackground />

      {/* 2. Floating Glass Navbar with Understated Menu Trigger */}
      <GlassNavbar
        onNavigate={handleNavigate}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
      />

      {/* 3. Fullscreen Editorial Navigation Overlay */}
      <FullscreenNavOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
        onContactClick={() => setIsContactModalOpen(true)}
      />

      {/* 4. Main Page Content Structure */}
      <main className="relative z-10 flex flex-col">
        {/* Section 1: Spacious Editorial Hero */}
        <Hero
          onExploreClick={() => handleNavigate("work")}
          onContactClick={() => setIsContactModalOpen(true)}
        />

        {/* Section 2: Selected Work */}
        <WorkSection onSelectProject={openProject} />

        {/* Section 3: My Stack */}
        <StackSection />

        {/* Section 4: Professional Experience */}
        <ExperienceSection />

        {/* Section 5: About Me */}
        <AboutSection />

        {/* Section 5.5: Editorial Off-the-Clock Spread */}
        <PersonalEditorialSpread />

        {/* Section 6: Connect */}
        <ConnectSection onOpenContactModal={() => setIsContactModalOpen(true)} />

        {/* Section 7: Signature Editorial Contact & Giant Wordmark Footer */}
        <ContactSection
          onOpenTalk={() => setIsContactModalOpen(true)}
          onNavigate={handleNavigate}
        />
      </main>

      {/* Direct Inquiry Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {/* Interactive Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={closeProject}
        onSelectProject={openProject}
      />

      {/* 3D Liquid Glass Isometric Cursor */}
      <GlassCursor />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainPortfolioContent />
    </ThemeProvider>
  );
}
