import React, { useState } from 'react';

const HOBBY_DETAILS = {
  Coding: {
    title: 'Code & Algorithms',
    desc: 'Building frontend, backend, mobile, and desktop systems. Constantly exploring data structures, algorithms, and modular design patterns.',
    icon: '⌨️'
  },
  Chess: {
    title: 'Chess Strategy',
    desc: 'Deeply analytical. Fascinated by positional logic and tree search algorithms. The inspiration behind the Minimax Chess AI Sandbox.',
    icon: '♟️'
  },
  Gaming: {
    title: 'Interactive Worlds',
    desc: 'Studying game loops, graphics, and performance optimization. A consumer and developer of interactive design.',
    icon: '🎮'
  },
  Japanese: {
    title: 'Language & Culture',
    desc: 'Currently learning Japanese. Fascinated by the syntax, kanji writing system, and the cultural philosophy of attention to detail.',
    icon: '🇯🇵'
  },
  Cycling: {
    title: 'Cycling & Flow',
    desc: 'The perfect offline reset. Pedal power to clear the mind and explore the neighborhood around Gujranwala.',
    icon: '🚴'
  },
  Badminton: {
    title: 'Reflexes & Play',
    desc: 'Fast-paced agility and split-second decision making. A sport that translates into physical stamina and focus.',
    icon: '🏸'
  }
};

export default function Manifesto() {
  const [activeHobby, setActiveHobby] = useState('Coding');

  return (
    <section className="manifesto-section" id="about">
      <div className="container">
        <div className="grid grid-2">
          {/* Left Column: Huge typographic header & meta */}
          <div className="manifesto-left">
            <div className="section-path font-mono">~/hamza/manifesto.md</div>
            <span className="section-tag font-mono">01 // PROFILE</span>
            <h2 className="manifesto-title font-serif">
              A 16-year-old programmer bridging logic and aesthetics.
            </h2>
            <div className="manifesto-meta font-mono">
              <div className="meta-item">
                <span className="meta-label">Origin:</span>
                <span className="meta-value">Gujranwala, Pakistan</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Education:</span>
                <span className="meta-value">9th Standard</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Focus:</span>
                <span className="meta-value">React, Node, Mobile & DSA</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio text & Interactive hobbies */}
          <div className="manifesto-right">
            <p className="bio-lead font-serif">
              I code systems that feel tactile and performant. As a young engineer, I refuse standard templates in favor of bespoke layout designs, algorithmic sandboxes, and minimal codebases.
            </p>
            <p className="bio-body">
              Whether building full-stack applications with React and Next.js, scripting cross-platform desktop programs, or diving into algorithmic efficiency (Data Structures and Algorithms), my goal is to craft high-quality developer tools and interfaces.
            </p>

            <div className="hobbies-container">
              <h3 className="hobbies-title font-mono">INTERESTS & HOBBIES</h3>
              
              <div className="hobbies-tags">
                {Object.keys(HOBBY_DETAILS).map((hobby) => (
                  <button
                    key={hobby}
                    onClick={() => setActiveHobby(hobby)}
                    className={`hobby-tag font-mono ${activeHobby === hobby ? 'active' : ''}`}
                    aria-label={`Show details for ${hobby}`}
                  >
                    {hobby}
                  </button>
                ))}
              </div>

              <div className="hobby-detail-card" data-testid="hobby-card">
                <div className="hobby-detail-header">
                  <span className="hobby-icon" role="img" aria-label={activeHobby}>
                    {HOBBY_DETAILS[activeHobby].icon}
                  </span>
                  <h4 className="hobby-detail-title font-serif">
                    {HOBBY_DETAILS[activeHobby].title}
                  </h4>
                </div>
                <p className="hobby-detail-desc">{HOBBY_DETAILS[activeHobby].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
