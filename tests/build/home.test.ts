import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync('dist/index.html', 'utf8');
/** Scripts contain selector strings that would inflate markup counts. */
const markup = html.replace(/<script[\s\S]*?<\/script>/g, '');

describe('homepage', () => {
  it('leads with the frequency range in the h1', () => {
    expect(markup).toMatch(/<h1[^>]*>[\s\S]*20–40 Гц[\s\S]*<\/h1>/);
  });

  it('leads with the device photos, not the interactive panel', () => {
    expect(markup).toContain('/assets/img/bms-m-1.webp');
    expect(markup).toContain('/assets/img/hero-collage.webp');
    expect(markup).not.toMatch(/class="instrument/);
  });

  it('showcases every model with its own slider linking to the product page', () => {
    // one tabbed gallery per model: four shots for m, pro and Magnus, three for Nexus, two for Quadro
    expect(markup.match(/data-gallery/g)).toHaveLength(5);
    expect(markup.match(/class="slide/g)).toHaveLength(17);
    for (const name of ['BMS m', 'BMS pro', 'BMS Nexus', 'BMS Quadro', 'BMS Magnus']) {
      expect(markup, name).toContain(`Детальніше про ${name}`);
    }
    for (const slug of ['bms-m', 'bms-pro', 'bms-nexus', 'bms-quadro', 'bms-magnus']) {
      expect(markup, slug).toContain(`href="/bms-pro/products/${slug}/"`);
    }
  });

  it('defines biomechanical stimulation above the comparison', () => {
    expect(markup).toContain('Що таке біомеханічна стимуляція');
    expect(markup).toContain('уздовж мʼязових волокон');
    expect(markup.indexOf('Що таке біомеханічна стимуляція')).toBeLessThan(
      markup.indexOf('id="compare"'),
    );
  });

  it('presents the lineup once, through the matrix', () => {
    expect(markup.match(/Який прилад вам потрібен/g)).toHaveLength(1);
    expect(markup).not.toContain('id="lineup"');
  });

  it('renders all five product cards linking to their pages', () => {
    for (const [name, slug] of [
      ['BMS m', 'bms-m'],
      ['BMS pro', 'bms-pro'],
      ['BMS Nexus', 'bms-nexus'],
      ['BMS Quadro', 'bms-quadro'],
      ['BMS Magnus', 'bms-magnus'],
    ]) {
      expect(markup, name).toContain(name);
      expect(markup, slug).toContain(`/bms-pro/products/${slug}/`);
    }
  });

  it('includes the comparison matrix — the only copy on the site', () => {
    expect(markup).toContain('Порівняння моделей');
  });

  it('compares power consumption per model in the matrix', () => {
    expect(markup).toContain('Споживана потужність');
    for (const w of ['≤20 Вт', '36 Вт', '≤15 ВА', '80 Вт']) expect(markup, w).toContain(w);
  });

  it('shows every price in dollars', () => {
    for (const p of ['550 $', '750 $', '1 100 $', '2 000 $', '3 000 $']) {
      expect(markup.replace(/[\u202f\u00a0]/g, ' '), p).toContain(p);
    }
    expect(markup.toLowerCase()).not.toContain('орієнтовн');
  });

  it('includes the three principle diagrams, each with a described label', () => {
    // Matched by the accessible label, not the class — `class="dia` also hits
    // the instrument's .dial and .dial-scale.
    const labels = [...markup.matchAll(/role="img" aria-label="(Схема:[^"]+)"/g)].map((m) => m[1]);
    expect(labels).toHaveLength(3);
    expect(new Set(labels).size).toBe(3);
  });

  it('never ships an iframe', () => {
    expect(html).not.toContain('<iframe');
  });

  it('carries the medical-device disclaimer', () => {
    expect(markup).toContain('не є медичними виробами');
  });

  it('makes the primary phone dialable', () => {
    expect(markup).toContain('tel:+380505460077');
  });

  it('names the manufacturer and the registered declaration', () => {
    expect(markup).toContain('Системи біомеханічної стимуляції');
    expect(markup).toContain('UA.TR.D.00159-25');
  });

  it('emits WebSite and ItemList schema alongside Organization', () => {
    const types = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1])['@type']);
    expect(types).toContain('Organization');
    expect(types).toContain('WebSite');
    expect(types).toContain('ItemList');
  });

  it('loops the BMS m reel in the hero without fetching it up front', () => {
    const loop = markup.match(/<video[^>]*data-loop[^>]*>/)?.[0] ?? '';
    expect(loop).toContain('muted');
    expect(loop).toContain('preload="none"');
    expect(loop).not.toContain('autoplay');
    expect(markup).toContain('/assets/video/bms-m-reel-loop.mp4');
    expect(markup).toContain('/assets/video/bms-m-reel.mp4');
  });
});
