import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { testTiles } from '../src/data/tiles.js';

function renderHome() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  );
}

describe('Home page — test-tile swatch gallery', () => {
  it('renders the Oxidation and Reduction groups as labelled sections', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 3, name: 'Oxidation' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Reduction' })).toBeTruthy();
  });

  it('renders every seeded tile exactly once under its atmosphere group', () => {
    renderHome();
    for (const tile of testTiles) {
      expect(screen.getAllByText(tile.title)).toHaveLength(1);
      const groupTitle = tile.atmosphere === 'oxidation' ? 'Oxidation' : 'Reduction';
      const group = screen.getByRole('heading', { level: 3, name: groupTitle }).closest('section');
      expect(group.textContent).toContain(tile.title);
    }
    expect(screen.getAllByRole('img')).toHaveLength(testTiles.length);
  });

  it('shows defect tags including Crawling and Pinholing on the tiles', () => {
    renderHome();
    expect(screen.getAllByText('Crawling').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Pinholing').length).toBeGreaterThan(0);

    const chalkWhite = testTiles.find((tile) => tile.id === 'chalk-white');
    const figure = screen.getByText(chalkWhite.title).closest('figure');
    for (const tag of chalkWhite.defectTags) {
      expect(figure.textContent).toContain(tag);
    }
  });

  it('gives each swatch an accessible label with title, atmosphere and defect tags', () => {
    renderHome();
    for (const tile of testTiles) {
      const atmosphere = tile.atmosphere === 'oxidation' ? 'Oxidation' : 'Reduction';
      const label = `${tile.title}, fired in ${atmosphere} atmosphere, defects: ${tile.defectTags.join(', ')}`;
      expect(screen.getByRole('img', { name: label })).toBeTruthy();
    }
  });
});
