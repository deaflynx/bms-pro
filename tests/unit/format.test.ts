import { describe, expect, it } from 'vitest';
import { PRICE_NOTE, formatClock, formatPrice } from '../../src/lib/format';

const THIN = ' ';
const NBSP = ' ';

describe('formatPrice', () => {
  it('groups thousands and appends the hryvnia sign', () => {
    expect(formatPrice(24000)).toBe(`24${THIN}000${NBSP}₴`);
    expect(formatPrice(83000)).toBe(`83${THIN}000${NBSP}₴`);
  });

  it('handles values below a thousand', () => {
    expect(formatPrice(950)).toBe(`950${NBSP}₴`);
  });

  it('never uses a plain space, so a price cannot wrap mid-number', () => {
    expect(formatPrice(48000)).not.toContain(' ');
  });

  it('groups digits with U+202F and precedes the currency sign with U+00A0', () => {
    const out = formatPrice(48000);
    expect(out.indexOf(THIN)).toBe(2);
    expect(out.at(-2)).toBe(NBSP);
  });

  it('labels prices as approximate, per the spec', () => {
    expect(PRICE_NOTE).toBe('орієнтовна ціна');
  });
});

describe('formatClock', () => {
  it('shows minutes and zero-padded seconds', () => {
    expect(formatClock('PT32S')).toBe('0:32');
    expect(formatClock('PT95S')).toBe('1:35');
    expect(formatClock('PT5S')).toBe('0:05');
  });
});
