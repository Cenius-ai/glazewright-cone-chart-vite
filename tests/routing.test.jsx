import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';

function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

function primaryNav() {
  return screen.getByRole('navigation', { name: 'Primary' });
}

function homeLink() {
  return within(primaryNav()).getByRole('link', { name: 'Home' });
}

function conesLink() {
  return within(primaryNav()).getByRole('link', { name: 'Cones' });
}

describe('Two-route navigation shell', () => {
  it('shows Home and Cones links and marks the current route active', () => {
    renderAt('/');
    expect(homeLink().getAttribute('href')).toBe('/');
    expect(conesLink().getAttribute('href')).toBe('/cones');
    expect(homeLink().getAttribute('aria-current')).toBe('page');
    expect(conesLink().getAttribute('aria-current')).toBeNull();
  });

  it('navigates from Home to /cones and back again by clicking the header links', async () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/weigh the batch/i);
    expect(screen.getAllByRole('article')).toHaveLength(4);

    fireEvent.click(conesLink());

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Kiln cone chart' })).toBeTruthy();
    });
    expect(conesLink().getAttribute('aria-current')).toBe('page');
    expect(screen.queryAllByRole('article')).toHaveLength(0);

    fireEvent.click(homeLink());

    await waitFor(() => {
      expect(screen.getAllByRole('article')).toHaveLength(4);
    });
    expect(homeLink().getAttribute('aria-current')).toBe('page');
  });

  it('renders the not-found page inside the app shell for unknown paths', () => {
    renderAt('/kiln-logs');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/not in the glaze room/i);
    expect(primaryNav()).toBeTruthy();
  });

  it('keeps the header reachable for keyboard users with a skip link to main', () => {
    renderAt('/cones');
    const skip = screen.getByRole('link', { name: /skip to content/i });
    expect(skip.getAttribute('href')).toBe('#main');
    expect(document.getElementById('main')).toBeTruthy();
  });
});
