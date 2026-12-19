export const UNITS = { fahrenheit: 'F', celsius: 'C' };

export const UNIT_LABELS = {
  F: { short: '°F', long: 'degrees Fahrenheit' },
  C: { short: '°C', long: 'degrees Celsius' },
};

const degreeFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** Convert a stored Fahrenheit value to Celsius, rounded to a whole degree. */
export function fahrenheitToCelsius(fahrenheit) {
  return Math.round(((fahrenheit - 32) * 5) / 9);
}

/**
 * Read a cone row in the requested unit. Fahrenheit is the canonical stored
 * scale, so a °C → °F round trip lands back on the original value.
 */
export function temperatureFor(entry, unit) {
  return unit === UNITS.celsius ? entry.celsius : entry.fahrenheit;
}

export function formatTemperature(entry, unit) {
  const degrees = temperatureFor(entry, unit);
  const suffix = unit === UNITS.celsius ? '°C' : '°F';
  return `${degreeFormatter.format(degrees)} ${suffix}`;
}

/** Position of a cone within the chart's span, 0–100, for the heat bar. */
export function heatScalePosition(entry, entries, unit) {
  if (entries.length === 0) {
    return 0;
  }
  const values = entries.map((item) => temperatureFor(item, unit));
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (max === min) {
    return 0;
  }
  const span = (temperatureFor(entry, unit) - min) / (max - min);
  return Math.max(4, Math.round(span * 100));
}
