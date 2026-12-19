import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';

function renderHome() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  );
}

function ingredientRow(cardName, material) {
  const card = screen.getByRole('article', { name: cardName });
  const materialCell = within(card).getByRole('rowheader', { name: material });
  const row = materialCell.closest('tr');
  return within(row);
}

describe('Home page — glaze recipe cards', () => {
  it('renders exactly four seeded recipe cards at the default 1000 g batch', () => {
    renderHome();
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(4);
    expect(screen.getByRole('heading', { level: 3, name: 'Iron Tenmoku' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Satin White' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Celadon Green' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Speckled Oatmeal' })).toBeTruthy();

    const input = screen.getByLabelText('Batch weight in grams');
    expect(input.value).toBe('1000');

    const ironRow = ingredientRow('Iron Tenmoku', 'Red Iron Oxide');
    expect(ironRow.getByText('10%')).toBeTruthy();
    expect(ironRow.getByText('100.0 g')).toBeTruthy();

    const fritRow = ingredientRow('Satin White', 'Ferro Frit 3134');
    expect(fritRow.getByText('25%')).toBeTruthy();
    expect(fritRow.getByText('250.0 g')).toBeTruthy();
  });

  it('rescales every ingredient live when the batch weight changes', () => {
    renderHome();
    const input = screen.getByLabelText('Batch weight in grams');

    fireEvent.change(input, { target: { value: '500' } });

    const ironRow = ingredientRow('Iron Tenmoku', 'Red Iron Oxide');
    expect(ironRow.getByText('50.0 g')).toBeTruthy();
    expect(ironRow.getByText('10%')).toBeTruthy();

    const fritRow = ingredientRow('Satin White', 'Ferro Frit 3134');
    expect(fritRow.getByText('125.0 g')).toBeTruthy();
    expect(fritRow.getByText('25%')).toBeTruthy();

    const rutileRow = ingredientRow('Speckled Oatmeal', 'Rutile');
    expect(rutileRow.getByText('12.5 g')).toBeTruthy();
    expect(rutileRow.getByText('2.5%')).toBeTruthy();
  });

  it('keeps the last valid amounts and explains the problem for zero, negative or empty input', () => {
    renderHome();
    const input = screen.getByLabelText('Batch weight in grams');
    fireEvent.change(input, { target: { value: '500' } });

    for (const bad of ['0', '-250', '']) {
      fireEvent.change(input, { target: { value: bad } });
      const alert = screen.getByRole('alert');
      expect(alert.textContent).toMatch(/positive batch weight is required/i);
      expect(input.getAttribute('aria-invalid')).toBe('true');
      const ironRow = ingredientRow('Iron Tenmoku', 'Red Iron Oxide');
      expect(ironRow.getByText('50.0 g')).toBeTruthy();
    }

    fireEvent.change(input, { target: { value: '750' } });
    expect(screen.queryByRole('alert')).toBeNull();
    expect(ingredientRow('Iron Tenmoku', 'Red Iron Oxide').getByText('75.0 g')).toBeTruthy();
  });

  it('restores the 1000 g batch when Reset is clicked', () => {
    renderHome();
    const input = screen.getByLabelText('Batch weight in grams');
    fireEvent.change(input, { target: { value: '250' } });
    expect(ingredientRow('Iron Tenmoku', 'Red Iron Oxide').getByText('25.0 g')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Reset to 1000 g/i }));

    expect(input.value).toBe('1000');
    expect(ingredientRow('Iron Tenmoku', 'Red Iron Oxide').getByText('100.0 g')).toBeTruthy();
  });
});

describe('Home page — What\'s new note', () => {
  it('renders the What\'s new note above the recipe cards', () => {
    renderHome();
    const note = screen.getByRole('region', { name: 'What\'s new' });
    expect(note).toBeTruthy();

    const heading = within(note).getByRole('heading', { level: 2 });
    expect(heading.textContent.trim()).toBe('What\'s new');
    expect(note.textContent).toContain('FUS2612191139PMIW');
  });

  it('shows the release token exactly once, verbatim', () => {
    renderHome();
    const note = screen.getByRole('region', { name: 'What\'s new' });
    const matches = note.textContent.match(/FUS2612191139PMIW/g) ?? [];
    expect(matches).toHaveLength(1);
    expect(within(note).getByText('FUS2612191139PMIW').textContent).toBe('FUS2612191139PMIW');
  });

  it('leaves the recipe cards and batch field untouched', () => {
    renderHome();
    expect(screen.getAllByRole('article')).toHaveLength(4);
    expect(screen.getByLabelText('Batch weight in grams').value).toBe('1000');
  });
});
