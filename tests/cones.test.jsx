import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { cones } from '../src/data/cones.js';

function renderCones() {
  render(
    <MemoryRouter initialEntries={['/cones']}>
      <App />
    </MemoryRouter>,
  );
}

describe('Cones page — kiln cone temperature chart', () => {
  it('lists every cone from 022 through 10 exactly once in Fahrenheit by default', () => {
    renderCones();
    expect(screen.getByRole('heading', { level: 1, name: 'Kiln cone chart' })).toBeTruthy();

    const rowHeaders = screen.getAllByRole('rowheader').map((cell) => cell.textContent.trim());
    expect(rowHeaders).toEqual(cones.map((entry) => entry.cone));
    expect(rowHeaders[0]).toBe('022');
    expect(rowHeaders[rowHeaders.length - 1]).toBe('10');

    // 32 cone rows + the header row.
    expect(screen.getAllByRole('row')).toHaveLength(cones.length + 1);

    expect(screen.getByText('1,041 °F')).toBeTruthy();
    expect(screen.getByText('2,381 °F')).toBeTruthy();
    expect(screen.queryByText('561 °C')).toBeNull();

    const fahrenheitButton = screen.getByRole('button', { name: /°F/ });
    expect(fahrenheitButton.getAttribute('aria-pressed')).toBe('true');
  });

  it('switches every row to Celsius and marks the °C toggle active', () => {
    renderCones();
    const celsiusButton = screen.getByRole('button', { name: /°C/ });

    fireEvent.click(celsiusButton);

    expect(celsiusButton.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: /°F/ }).getAttribute('aria-pressed')).toBe(
      'false',
    );
    expect(screen.getByText('561 °C')).toBeTruthy();
    expect(screen.getByText('1,305 °C')).toBeTruthy();
    expect(screen.queryByText('1,041 °F')).toBeNull();
    expect(screen.getByText(/Showing every cone in degrees Celsius/i)).toBeTruthy();
  });

  it('returns to the original Fahrenheit values when °F is clicked again', () => {
    renderCones();
    fireEvent.click(screen.getByRole('button', { name: /°C/ }));
    fireEvent.click(screen.getByRole('button', { name: /°F/ }));

    expect(screen.getByText('1,041 °F')).toBeTruthy();
    expect(screen.getByText('2,381 °F')).toBeTruthy();
    expect(screen.queryByText('561 °C')).toBeNull();
  });

  it('shows the approximate-values note', () => {
    renderCones();
    const note = screen.getByRole('note');
    expect(note.textContent).toMatch(/cone temperatures are approximate/i);
    expect(note.textContent).toMatch(/kiln/i);
  });
});
