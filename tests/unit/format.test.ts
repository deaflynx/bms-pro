import { describe, expect, it } from 'vitest';
import { formatClock, formatPrice } from '../../src/lib/format';

const THIN = ' ';
const NBSP = ' ';

describe('formatPrice', () => {
  it('groups thousands and appends the dollar sign', () => {
    expect(formatPrice(1060)).toBe(`1${THIN}060${NBSP}$`);
    expect(formatPrice(2870)).toBe(`2${THIN}870${NBSP}$`);
  });

  it('handles values below a thousand', () => {
    expect(formatPrice(530)).toBe(`530${NBSP}$`);
  });

  it('never uses a plain space, so a price cannot wrap mid-number', () => {
    expect(formatPrice(48000)).not.toContain(' ');
  });

  it('groups digits with U+202F and precedes the currency sign with U+00A0', () => {
    const out = formatPrice(48000);
    expect(out.indexOf(THIN)).toBe(2);
    expect(out.at(-2)).toBe(NBSP);
  });
});

describe('formatClock', () => {
  it('shows minutes and zero-padded seconds', () => {
    expect(formatClock('PT32S')).toBe('0:32');
    expect(formatClock('PT95S')).toBe('1:35');
    expect(formatClock('PT5S')).toBe('0:05');
  });
});
