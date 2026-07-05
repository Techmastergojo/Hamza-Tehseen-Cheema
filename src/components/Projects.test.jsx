import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Projects from './Projects';

describe('Projects Component', () => {
  it('renders all selected projects', () => {
    render(<Projects />);
    
    expect(screen.getByTestId('project-oslang')).toBeDefined();
    expect(screen.getByTestId('project-knowledge-platform')).toBeDefined();
    expect(screen.getByTestId('project-bookstore')).toBeDefined();
    expect(screen.getByTestId('project-apex')).toBeDefined();
    expect(screen.getByTestId('project-pexels')).toBeDefined();
    expect(screen.getByTestId('project-coordinates')).toBeDefined();
  });

  it('renders live project links where configured', () => {
    render(<Projects />);
    
    const knowledgeLink = screen.getByTestId('link-knowledge-platform');
    expect(knowledgeLink.getAttribute('href')).toBe('https://knowledge-platform-remake.vercel.app/');
    
    const bookstoreLink = screen.getByTestId('link-bookstore');
    expect(bookstoreLink.getAttribute('href')).toBe('https://book-store-gamma-tan.vercel.app/');
    
    // OS-lang does not have a live web link configured, so it should not render a link
    expect(screen.queryByTestId('link-oslang')).toBeNull();
  });
});
