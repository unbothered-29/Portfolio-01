import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig, Plugin } from 'vite';
import { DESIGNER_NAME, PROJECTS, SITE_URL } from './src/data/portfolioData';
import { getProjectPath, getProjectSeoMeta } from './src/lib/projectRoutes';
import type { Project } from './src/types';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
}

function getImageMimeType(url: string): string | null {
  if (url.includes('/f_auto')) return null;
  const cleanUrl = url.split('?')[0].toLowerCase();
  if (cleanUrl.endsWith('.png')) return 'image/png';
  if (cleanUrl.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

function replaceMetaTag(html: string, pattern: RegExp, replacement: string): string {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function buildProjectJsonLd(project: Project) {
  const meta = getProjectSeoMeta(project);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: DESIGNER_NAME,
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: project.title,
            item: meta.canonicalUrl,
          },
        ],
      },
      {
        '@type': 'CreativeWork',
        name: project.title,
        headline: project.title,
        description: project.brief,
        url: meta.canonicalUrl,
        image: meta.ogImage,
        datePublished: project.year,
        genre: project.category,
        keywords: project.techStack?.join(', ') || undefined,
        author: {
          '@type': 'Person',
          name: DESIGNER_NAME,
          url: `${SITE_URL}/`,
        },
        sameAs: [project.liveUrl, project.githubUrl].filter(Boolean),
      },
    ],
  };
}

function buildStaticCaseStudyMarkup(project: Project): string {
  const deliverables = project.deliverables.map((item) => escapeHtml(item)).join(', ');
  const techStack = project.techStack?.map((item) => escapeHtml(item)).join(' · ') || '';
  const featuresHtml =
    project.features && project.features.length > 0
      ? `<section>
          <h2>Key Features &amp; Architecture</h2>
          <ul>
            ${project.features.map((feat) => `<li>${escapeHtml(feat)}</li>`).join('\n            ')}
          </ul>
        </section>`
      : '';

  const linksHtml = [
    project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" rel="noopener noreferrer">Visit Experience</a>`
      : '',
    project.githubUrl
      ? `<a href="${escapeHtml(project.githubUrl)}" rel="noopener noreferrer">Code</a>`
      : '',
    `<a href="/">Back to Portfolio</a>`,
  ]
    .filter(Boolean)
    .join(' · ');

  return `<main class="min-h-screen bg-[#FAFAFA] dark:bg-[#09080E] text-[#34154E] dark:text-[#F5F3FA] font-sora px-6 py-12">
      <article class="max-w-4xl mx-auto space-y-6">
        <header class="space-y-2">
          <p>${escapeHtml(project.category)} · ${escapeHtml(project.year)}</p>
          <h1>${escapeHtml(project.title)}</h1>
          <p>${escapeHtml(project.altText)}</p>
        </header>
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.altText)}" />
        <dl>
          <div><dt>Client / Organization</dt><dd>${escapeHtml(project.client)}</dd></div>
          <div><dt>Deliverables</dt><dd>${deliverables}</dd></div>
          ${techStack ? `<div><dt>Tech Stack</dt><dd>${techStack}</dd></div>` : ''}
        </dl>
        <section>
          <h2>Project Brief</h2>
          <p>${escapeHtml(project.brief)}</p>
        </section>
        <section>
          <h2>The Challenge</h2>
          <p>${escapeHtml(project.challenge)}</p>
        </section>
        <section>
          <h2>The Solution</h2>
          <p>${escapeHtml(project.solution)}</p>
        </section>
        ${featuresHtml}
        <footer>
          <p>${linksHtml}</p>
        </footer>
      </article>
    </main>`;
}

function buildProjectHtml(baseHtml: string, project: Project): string {
  const meta = getProjectSeoMeta(project);
  const titleEsc = escapeHtml(meta.title);
  const descEsc = escapeHtml(meta.description);
  const urlEsc = escapeHtml(meta.canonicalUrl);
  const imgEsc = escapeHtml(meta.ogImage);
  const imgAltEsc = escapeHtml(meta.imageAlt);
  const imgMime = getImageMimeType(meta.ogImage);
  const keywords = [
    project.title,
    project.category,
    project.client,
    ...(project.techStack || []),
    DESIGNER_NAME,
  ].join(', ');

  let html = baseHtml;

  html = replaceMetaTag(html, /<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  html = replaceMetaTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${descEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(keywords)}" />`
  );
  html = replaceMetaTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${urlEsc}" />`
  );

  // Open Graph tags (switch profile -> article and drop profile:* tags)
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="article" />`
  );
  html = html.replace(/\s*<meta\s+property="profile:[^"]+"\s+content="[^"]*"\s*\/?>/g, '');
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${urlEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${titleEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${descEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${imgEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:secure_url" content="${imgEsc}" />`
  );
  if (imgMime) {
    html = replaceMetaTag(
      html,
      /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image:type" content="${escapeHtml(imgMime)}" />`
    );
  } else {
    html = html.replace(/\s*<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/g, '');
  }
  html = html.replace(/\s*<meta\s+property="og:image:(?:width|height)"\s+content="[^"]*"\s*\/?>/g, '');
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${imgAltEsc}" />`
  );

  // Twitter / X Card tags
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${urlEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${descEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${imgEsc}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${imgAltEsc}" />`
  );

  // Project-specific Schema.org JSON-LD
  const jsonLdScript = `<script type="application/ld+json">\n${escapeJsonLd(
    buildProjectJsonLd(project)
  )}\n    </script>`;
  html = replaceMetaTag(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    jsonLdScript
  );

  // Replace root container & noscript with readable static case study HTML
  // (React 19 createRoot replaces #root cleanly on load)
  const staticBody = buildStaticCaseStudyMarkup(project);
  html = replaceMetaTag(
    html,
    /<div id="root"><\/div>\s*<noscript>[\s\S]*?<\/noscript>/,
    `<div id="root">${staticBody}</div>`
  );

  return html;
}

function generateProjectPagesPlugin(): Plugin {
  let isBuild = false;
  let outDir = 'dist';

  return {
    name: 'generate-project-pages',
    configResolved(config) {
      isBuild = config.command === 'build';
      outDir = config.build.outDir;
    },
    closeBundle() {
      if (!isBuild) return;

      const distDir = path.resolve(__dirname, outDir);
      const baseHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(baseHtmlPath)) return;

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

      for (const project of PROJECTS) {
        const projectRoutePath = getProjectPath(project).replace(/^\/+/, '');
        const projectDir = path.join(distDir, projectRoutePath);
        fs.mkdirSync(projectDir, { recursive: true });
        const html = buildProjectHtml(baseHtml, project);
        fs.writeFileSync(path.join(projectDir, 'index.html'), html, 'utf-8');
      }
    },
    configurePreviewServer(server) {
      const distDir = path.resolve(__dirname, outDir);
      server.middlewares.use((req, res, next) => {
        const rawUrl = (req.url || '').split('?')[0];
        const match = rawUrl.match(/^\/projects\/([^/]+)\/?$/);
        if (match) {
          const slug = match[1];
          const projectsDir = path.join(distDir, 'projects');
          const projectFile = path.resolve(projectsDir, slug, 'index.html');
          if (
            projectFile.startsWith(projectsDir + path.sep) &&
            fs.existsSync(projectFile)
          ) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(projectFile, 'utf-8'));
            return;
          }
          const notFoundFile = path.join(distDir, '404.html');
          if (fs.existsSync(notFoundFile)) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(notFoundFile, 'utf-8'));
            return;
          }
        }
        next();
      });
    },
  };
}

function saveAuroraPlugin(): Plugin {
  return {
    name: 'save-aurora-plugin',
    configureServer(server) {
      server.middlewares.use('/api/save-aurora', (req, res) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              if (data.image) {
                const base64Data = data.image.replace(/^data:image\/\w+;base64,/, '');
                const buffer = Buffer.from(base64Data, 'base64');
                const outPathFlower = path.resolve(__dirname, 'public/flower.jpg');
                fs.writeFileSync(outPathFlower, buffer);
                const outPathAurora = path.resolve(__dirname, 'public/aurora.jpg');
                fs.writeFileSync(outPathAurora, buffer);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, path: '/flower.jpg' }));
                return;
              }
            } catch (err: any) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: err?.message || 'Failed to save' }));
              return;
            }
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'No image data provided' }));
          });
        } else {
          res.writeHead(405);
          res.end();
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), saveAuroraPlugin(), generateProjectPagesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
