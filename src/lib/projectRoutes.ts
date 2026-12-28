import { Project } from "../types";
import { DESIGNER_NAME, PROJECTS, SITE_URL } from "../data/portfolioData";

export type AppRoute =
  | { type: "home" }
  | { type: "project"; project: Project }
  | { type: "not-found" };

export interface ProjectSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  imageAlt: string;
}

export const HOME_SEO_META = {
  title: "Jessicaa Chauhan – Frontend Web Developer Portfolio",
  description:
    "Explore the portfolio of Jessicaa Chauhan, a Mumbai-based Frontend Web Developer building fast, responsive web apps with React, Next.js, and TypeScript.",
  canonicalUrl: `${SITE_URL}/`,
  ogType: "profile",
  ogImage: `${SITE_URL}/og-image.jpg`,
  imageAlt: "Jessicaa Chauhan – Frontend Web Developer Portfolio preview card",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

export function getProjectPath(project: Pick<Project, "slug">): string {
  return `/projects/${project.slug}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function parseAppRoute(pathname: string): AppRoute {
  const cleanPath = pathname.split("?")[0].split("#")[0];

  if (cleanPath === "/" || cleanPath === "" || cleanPath === "/index.html") {
    return { type: "home" };
  }

  const projectMatch = cleanPath.match(/^\/projects\/([^/]+)\/?$/);
  if (projectMatch) {
    let decodedSlug = projectMatch[1];
    try {
      decodedSlug = decodeURIComponent(projectMatch[1]);
    } catch {
      return { type: "not-found" };
    }
    const project = getProjectBySlug(decodedSlug);
    if (project) {
      return { type: "project", project };
    }
  }

  return { type: "not-found" };
}

export function getProjectSeoMeta(project: Project): ProjectSeoMeta {
  const title =
    project.title.length > 35
      ? `${project.title} — ${DESIGNER_NAME}`
      : `${project.title} Case Study — ${DESIGNER_NAME}`;

  const rawDescription = `${project.brief} ${project.category} — ${project.client} (${project.year}).`;
  const description =
    rawDescription.length <= 165
      ? rawDescription
      : `${project.brief} ${project.client} (${project.year}).`;

  const canonicalUrl = `${SITE_URL}${getProjectPath(project)}`;
  const ogImage = project.image.startsWith("http")
    ? project.image
    : `${SITE_URL}${project.image.startsWith("/") ? "" : "/"}${project.image}`;

  return {
    title,
    description,
    canonicalUrl,
    ogImage,
    imageAlt: project.altText || project.title,
  };
}
