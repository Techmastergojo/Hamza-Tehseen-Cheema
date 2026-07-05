import React from 'react';

const PROJECTS = [
  {
    id: 'oslang',
    tag: 'SYSTEMS / COMPILER',
    title: 'OS-Lang compiler & runtime',
    desc: 'A custom, lightweight scripting language with its own tokenization, parsing, AST execution tree, and styled documentation single-page portal.',
    tech: ['TypeScript', 'Node.js', 'Vite', 'Markdown']
  },
  {
    id: 'knowledge-platform',
    tag: 'FRONTEND / KNOWLEDGE BASE',
    title: 'Developer Knowledge Hub',
    desc: 'A high-performance, dark-themed knowledge base engine featuring dynamic card filtering, advanced searching, and optimized developer flows.',
    tech: ['React', 'Tailwind CSS', 'Vercel'],
    link: 'https://knowledge-platform-remake.vercel.app/'
  },
  {
    id: 'bookstore',
    tag: 'FRONTEND / UX DESIGN',
    title: 'Tactile Bookstore App',
    desc: 'An editorial-style online book store and inventory viewer featuring smooth micro-animations, structured metadata grids, and minimal typography.',
    tech: ['React', 'Vite', 'CSS Modules'],
    link: 'https://book-store-gamma-tan.vercel.app/'
  },
  {
    id: 'apex',
    tag: 'FULL-STACK / SECURITY',
    title: 'Apex AI support dashboard',
    desc: 'An AI-powered support ticketing system with cross-platform Electron client, secure rate-limited API endpoints, and real-time agent drafting integrations.',
    tech: ['React', 'Electron', 'Node.js', 'PostgreSQL']
  },
  {
    id: 'pexels',
    tag: 'AUTOMATION / MEDIA',
    title: 'Pexels B-Roll shorts generator',
    desc: 'Automated video compilation engine that suggests Pexels footage based on transcripts, enabling interactive two-pass rendering and FFmpeg overlays.',
    tech: ['Node.js', 'FFmpeg', 'Pexels API', 'React']
  },
  {
    id: 'coordinates',
    tag: 'MOBILE / GPS',
    title: 'Coordinate helper site manager',
    desc: 'A mobile-optimized field survey app to manage coordinates, featuring local CSV importing/exporting, GPS tracking, and automated Android APK build workflows.',
    tech: ['React', 'Vite', 'Service Worker', 'GitHub Actions']
  }
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="section-header-editorial">
          <div className="section-path font-mono">~/hamza/projects.json</div>
          <span className="section-tag font-mono">02 // SELECTED WORKS</span>
          <h2 className="editorial-heading font-serif">Engineered artifacts & tools</h2>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div key={p.id} className="project-card" data-testid={`project-${p.id}`}>
              <div>
                <div className="project-card-header">
                  <span className="project-tag font-mono">{p.tag}</span>
                </div>
                <h3 className="project-title font-serif">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
              </div>
              <div className="project-footer">
                <div className="project-tech font-mono">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link font-mono"
                    data-testid={`link-${p.id}`}
                  >
                    LIVE &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
