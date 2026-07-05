import React, { useState } from 'react';
import SortingVisualizer from './SortingVisualizer';
import ChessSandbox from './ChessSandbox';

export default function DsaSandbox() {
  const [activeTab, setActiveTab] = useState('sorting');

  return (
    <section className="sandbox-section" id="sandbox">
      <div className="container">
        <div className="section-header-editorial flex-space">
          <div>
            <div className="section-path font-mono">~/hamza/sandbox.rs</div>
            <span className="section-tag font-mono">04 // PLAYGROUND</span>
            <h2 className="editorial-heading font-serif">Algorithmic sandboxes</h2>
          </div>
          
          <div className="sandbox-tabs font-mono">
            <button
              onClick={() => setActiveTab('sorting')}
              className={`tab-btn ${activeTab === 'sorting' ? 'active' : ''}`}
              data-testid="tab-sorting"
            >
              SORTING VISUALIZER
            </button>
            <button
              onClick={() => setActiveTab('chess')}
              className={`tab-btn ${activeTab === 'chess' ? 'active' : ''}`}
              data-testid="tab-chess"
            >
              CHESS AI
            </button>
          </div>
        </div>

        <div className="sandbox-wrapper">
          {activeTab === 'sorting' ? <SortingVisualizer /> : <ChessSandbox />}
        </div>
      </div>
    </section>
  );
}
