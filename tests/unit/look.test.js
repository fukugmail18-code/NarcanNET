// @vitest-environment jsdom
import { fitOf } from '../../src/net/fit.js';
import { describe, expect, it, test } from 'vitest';
import { DENSE, DEFAULT_ORDER, runOrder, upgrade, validate, patchLook, createLookStore, editsCss, validEdit, DEFAULT_LOOK, PATTERNS, paint, autoSteps, lookFromWords } from '../../src/net/look.js';
import { PATTERN_DEFS, pointAt, project, sizeOf, swayAt } from '../../src/net/patterns.js';

const memory = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; };
class Channel { static all = []; constructor() { this.l = []; Channel.all.push(this); } addEventListener(_, fn) { this.l.push(fn); } postMessage(d) { Channel.all.filter(c => c !== this).forEach(c => c.l.forEach(fn => fn({ data: structuredClone(d) }))); } close() {} }

describe('look', () => {
  test('anything unknown falls back to the default', () => {
    const l = validate({ patterns: ['globe', 'nope', 'globe'], shape: 'blob', speed: 99, palette: { accent: 'red' }, reveal: { every: 0 } });
    expect(l.patterns).toEqual(['globe']);
    expect(l.shape).toBe(DEFAULT_LOOK.shape);
    expect(l.speed).toBe(4);
    expect(l.palette.accent).toBe(DEFAULT_LOOK.palette.accent);
    expect(l.reveal.every).toBe(2);
  });

  test('every pattern can be picked at once', () => {
    expect(validate({ patterns: PATTERNS.map(p => p.id) }).patterns).toHaveLength(PATTERNS.length);
  });

  test('auto-run: every pattern in two different shapes, one round even, the next mixed', () => {
    const look = validate({ patterns: ['globe', 'watchwall', 'dna'], order: [] });
    const steps = autoSteps(look);
    expect(steps).toHaveLength(12);
    for (let i = 0; i < steps.length; i += 2) {
      expect(steps[i].pattern).toBe(steps[i + 1].pattern);
      expect(steps[i].shape).not.toBe(steps[i + 1].shape);
    }
    expect(steps.slice(0, 6).every(s => s.sizes === 'even')).toBe(true);
    expect(steps.slice(6).every(s => s.sizes === 'mixed')).toBe(true);
    expect(autoSteps(validate({ patterns: ['globe'], shapes: ['star'], sizes: 'mixed', order: [] })).map(s => s.shape)).toEqual(['star', 'circle']);
  });

  test('asking for one shape stops auto-run; a look saved before auto-run starts with it on', () => {
    expect(patchLook(validate({}), { shape: 'star' }).autorun).toBe(false);
    const store = memory(); store.setItem('narcannet.look', JSON.stringify({ patterns: ['globe'], sizes: 'even' }));
    const l = createLookStore('network', { store, channel: null }).get();
    expect([l.autorun, l.sizes, l.patterns.length]).toEqual([true, 'rounds', DENSE.length]);
  });

  test('zoom and how many are kept, and held to their range', () => {
    expect([validate({}).zoom, validate({}).amount]).toEqual([1, 1]);
    expect([validate({ zoom: 99 }).zoom, validate({ amount: 0 }).amount]).toEqual([3, 0.2]);
    expect(patchLook(validate({}), { zoom: 2 }).autorun).toBe(true);
  });

  test('fit: touching fits, overlapping and gaps are named', () => {
    const line = gap => Array.from({ length: 8 }, (_, i) => ({ x: i * gap, y: 0, d: 100, z: 0 }));
    expect([fitOf(line(100)).word, fitOf(line(60)).word, fitOf(line(180)).word]).toEqual(['Fits right', 'Overlapping', 'Room to spare']);
    expect(fitOf(line(100))).toMatchObject({ on: 8, typical: 100, largest: 100 });
    expect(fitOf([])).toMatchObject({ on: 0, typical: 0 });
  });

  test('a patch merges the palette instead of replacing it', () => {
    const l = patchLook(validate({}), { palette: { glow: '#123456' } });
    expect(l.palette).toEqual({ ...DEFAULT_LOOK.palette, glow: '#123456' });
  });

  test('edits keep only known styles and safe part names', () => {
    expect(validEdit({ part: 'hero', style: { color: 'url(javascript:x)' } })).toBeNull();
    expect(validEdit({ part: 'a"]{}', style: { color: '#ffffff' } })).toBeNull();
    expect(validEdit({ part: 'hero', style: { color: '#ffffff', font: 'Comic Sans' } }).style).toEqual({ color: '#ffffff' });
  });

  test('edit CSS targets the part on every page, letter edits only their spans', () => {
    const edits = [validEdit({ id: 'a', part: 'hero', style: { color: '#ff0000' } }), validEdit({ id: 'b', part: 'hero', from: 0, to: 3, style: { texture: 4 }, scope: 'search' })];
    const net = editsCss(edits, 'network');
    expect(net).toContain('[data-part="hero"]');
    expect(net).not.toContain('data-lk');
    expect(editsCss(edits, 'search')).toContain('.lk-x[data-lk="b"]');
  });

  test('AUTO on: a change on one page reaches another; AUTO off: it does not', () => {
    const store = memory();
    const seen = [];
    const a = createLookStore('network', { store, channel: Channel });
    const b = createLookStore('search', { store, channel: Channel, onChange: l => seen.push(l.shape) });
    a.set({ shape: 'hexagon' });
    expect(b.get().shape).toBe('hexagon');
    expect(seen).toEqual(['hexagon']);
    b.setAuto(false);
    a.set({ shape: 'star' });
    expect(b.get().shape).toBe('hexagon');
    b.set({ shape: 'square' });
    expect(a.get().shape).toBe('star');
    b.setAuto(true);
    expect(b.get().shape).toBe('star');
  });

  test('letter edits wrap only the chosen letters and come off cleanly', () => {
    document.body.innerHTML = '<h1 data-part="hero">The <em>website</em> is</h1>';
    const look = validate({ edits: [{ id: 'x', part: 'hero', from: 4, to: 8, style: { color: '#ff0000' } }] });
    paint(look, 'network');
    expect([...document.querySelectorAll('.lk-x')].map(s => s.textContent).join('')).toBe('webs');
    paint(validate({}), 'network');
    expect(document.querySelectorAll('.lk-x')).toHaveLength(0);
    expect(document.querySelector('h1').textContent).toBe('The website is');
  });
});

describe('patterns', () => {
  const n = 420;
  test.each(Object.keys(PATTERN_DEFS))('%s places every circle on the screen area without NaN', id => {
    const def = PATTERN_DEFS[id];
    const base = def.base(n);
    expect(base).toHaveLength(n);
    for (const t of [0, 7.3, 120]) {
      let shown = 0;
      for (let i = 0; i < n; i += 1) {
        const s = project(pointAt(id, base, i, t, n), def.view, { rx: def.view.rx, ry: def.view.ry }, 1200, 800);
        expect(Number.isFinite(s.x) && Number.isFinite(s.y) && Number.isFinite(s.k) && Number.isFinite(s.vis)).toBe(true);
        expect(Math.abs(s.x)).toBeLessThan(20000);
        if (s.vis > 0.05 && s.x > 0 && s.x < 1200 && s.y > 0 && s.y < 800) shown += 1;
      }
      expect(shown).toBeGreaterThanOrEqual(id === 'jigsaw' ? 24 : 40); // the globe is bigger than the screen: fewer, larger circles
    }
  });

  test.each(Object.keys(PATTERN_DEFS))('%s: at its own count, sizes and fades stay in range', id => {
    const def = PATTERN_DEFS[id], base = def.base(def.n);
    expect(base).toHaveLength(def.n);
    base.forEach((p, i) => {
      const f = def.fade?.(p, i, 9.1, def.n) ?? 1, s = def.size?.(p, i, 9.1, def.n) ?? 1;
      expect(f >= 0 && f <= 1 && s > 0.2 && s < 2).toBe(true);
    });
  });

  test('edges only join real circles', () => {
    for (const id of ['lattice', 'hive', 'dna', 'constellation']) {
      const edges = PATTERN_DEFS[id].edges(n);
      expect(edges.length).toBeGreaterThan(n / 2);
      expect(edges.every(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && a !== b)).toBe(true);
    }
  });

  test('mixed sizes: mostly small, a few large', () => {
    const s = Array.from({ length: n }, (_, i) => sizeOf(i, 'mixed'));
    expect(s.filter(x => x < 0.7).length).toBeGreaterThan(n * 0.6);
    expect(s.filter(x => x > 1.3).length).toBeGreaterThan(5);
  });
});

describe('running order', () => {
  test('by default: story 1 and 2, one pattern in circles, story 3 and 4, then every pattern', () => {
    const steps = autoSteps(validate({}));
    expect(steps.slice(0, 5).map(s => s.story ?? `${s.pattern}@${s.shape}`)).toEqual(['story1', 'story2', 'globe@circle', 'story3', 'story4']);
    expect(steps.slice(0, 5).filter(s => s.story).map(s => s.scene)).toEqual([0, 1, 2, 3]);
    const after = steps.slice(5);
    expect(new Set(after.map(s => s.pattern))).toEqual(new Set(DENSE));
    expect(after.some(s => s.story || s.puzzle)).toBe(false); // the story is told once, and the patterns stay patterns
  });
  test('the order is kept as set; unknown tokens drop; patterns not chosen are left out', () => {
    const l = validate({ patterns: ['hive', 'dna'], order: ['dna@square', 'nope', 'story3', 'globe', 'hive', 'dna@blob'] });
    expect(l.order).toEqual(['dna@square', 'story3', 'globe', 'hive']);
    expect(runOrder(l)).toEqual(['dna@square', 'story3', 'hive', 'dna']);
    expect(autoSteps({ ...l, sizes: 'even' }).map(s => s.story ?? s.pattern)).toEqual(['dna', 'story3', 'hive', 'hive', 'dna', 'dna']);
    expect(DEFAULT_ORDER.slice(0, 5)).toEqual(['story1', 'story2', 'globe@circle', 'story3', 'story4']);
  });
});

describe('watches and showing one right away', () => {
  test('watch patterns use every chosen shape in auto-run', () => {
    const shapes = autoSteps(validate({ patterns: ['watchwall', 'watchgears'], shapes: ['star', 'triangle', 'diamond', 'hexagon'], order: [] })).map(s => s.shape);
    expect(new Set(shapes)).toEqual(new Set(['star', 'triangle', 'diamond', 'hexagon']));
  });
  test('"now" keeps auto-run on, and drops anything unknown', () => {
    const l = patchLook(validate({}), { now: { pattern: 'hive', shape: 'star', at: 5 } });
    expect(l).toMatchObject({ autorun: true, now: { pattern: 'hive', shape: 'star', at: 5 } });
    expect(validate({ now: { pattern: 'x', shape: 'y', at: 5 } }).now).toBe(null);
  });
  test('watches are a skin for portals, not for words', () => {
    expect(validate({ skin: 'watches' }).skin).toBe('watches');
    expect(validEdit({ part: 'hero', style: { skin: 'watches' } })).toBe(null);
  });
});

describe('version 2', () => {
  it('keeps the words someone changed, and drops what made small text unreadable', () => {
    const old = { v: 1, patterns: ['rain'], palette: { accent: '#c6ff3d' }, edits: [{ id: 'a', part: 'hero', style: { texture: 3 } }, { id: 'b', part: 'chat', style: { texture: 3 } }, { id: 'c', part: 'tagline', style: { font: 'Georgia' } }, { id: 'd', part: 'x12345', style: { color: '#ff0000' } }] };
    const now = validate(upgrade(old));
    expect(now.edits.map(e => e.id)).toEqual(['a', 'c', 'd']);
    expect([now.patterns, now.palette.accent, now.sway]).toEqual([DENSE, '#ff8a1f', true]);
    expect(upgrade(now)).toBe(now); // once is enough
  });
  it('changes and dims the wall from plain words', () => {
    expect(lookFromWords('make the background purple')).toEqual({ wall: { color: 'purple' } });
    expect(lookFromWords('dim the background').wall.light).toBeLessThan(0.85);
    expect(patchLook(validate({}), { wall: { light: 0.4 } }).wall).toEqual({ color: 'copper', light: 0.4 });
  });
  it('sways: arrives close, eases out to the whole shape, and comes back', () => {
    expect(swayAt(0, 18)).toBeCloseTo(1.03); expect(swayAt(2, 18)).toBeCloseTo(1.03); expect(swayAt(15, 18)).toBeCloseTo(0.5); expect(swayAt(22.4, 18)).toBeGreaterThan(1);
  });
});
