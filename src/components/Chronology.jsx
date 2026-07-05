import React from 'react';

const CHRONOLOGY = [
  {
    year: '2026',
    role: 'Full-Stack Security & Optimization',
    context: 'Apex Support & OS-Lang Website',
    details: 'Focused on developer experience, implementing rate-limiting middlewares, single-page doc compilation workflows, and custom diagnostic visualizers.'
  },
  {
    year: '2025',
    role: 'Algorithms & Automation Systems',
    context: 'Chess AI & Media Rendering Pipelines',
    details: 'Explored heuristic searches (Minimax, Alpha-Beta pruning) and automated audio/video overlays with FFmpeg to compile programmatic shorts.'
  },
  {
    year: '2024',
    role: 'Core Javascript & Web Apps',
    context: 'Transition to React Ecosystem',
    details: 'Built local coordinate survey tools, state management solutions, and interactive dashboards using Vite, Service Workers, and native browser APIs.'
  },
  {
    year: '2023',
    role: 'Initial Scripting & Logic',
    context: 'Gujranwala, Pakistan',
    details: 'Began coding journey in 9th standard at 13 years old. Explored game logic structures, basic DOM manipulation, and scripting foundations.'
  }
];

export default function Chronology() {
  return (
    <section className="chronology-section" id="chronology">
      <div className="container">
        <div className="section-header-editorial">
          <div className="section-path font-mono">~/hamza/timeline.yaml</div>
          <span className="section-tag font-mono">03 // CHRONOLOGY</span>
          <h2 className="editorial-heading font-serif">Developmental timeline & milestones</h2>
        </div>

        <div className="timeline-container">
          {CHRONOLOGY.map((c, idx) => (
            <div key={idx} className="timeline-row" data-testid={`timeline-row-${idx}`}>
              <div className="timeline-year font-serif">{c.year}</div>
              <div className="timeline-content">
                <h3 className="timeline-role font-serif">{c.role}</h3>
                <span className="timeline-context font-mono">{c.context}</span>
                <p className="timeline-details">{c.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
