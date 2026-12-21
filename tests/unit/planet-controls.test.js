import { describe, expect, it } from 'vitest';
import { readLook } from '../../src/map/planets.js';
import { hslHex, pieColour } from '../../src/map/planet-panel.js';

describe('the colour pie', () => {
  it('is red at the top, cyan at the bottom and white in the middle', () => {
    expect(pieColour(0, -1)).toBe('#ff0000');
    expect(pieColour(0, 1)).toBe('#00ffff');
    expect(pieColour(0, 0)).toBe('#ffffff');
  });
  it('turns hue, saturation and lightness into a colour', () => {
    expect(hslHex(120, 100, 50)).toBe('#00ff00');
  });
});

describe('the new planet, cage and carpet settings', () => {
  it('keeps good values and drops broken ones', () => {
    const look = readLook({
      cageWidth: 2, cageBright: 9, nodeShape: 'star', lightShape: 'nope', lightColor: '#00ff00',
      carpet: { on: false, speed: 2, bumps: 0.5, color: 'red', texture: 'mesh' },
      planets: [{ ring: 'custom', ringHex: '#123456', ringWidth: 3, skin: 'metal', inside: '#ff0000', outside: 'blue' }],
    });
    expect(look.cageWidth).toBe(2);
    expect(look.cageBright).toBe(1);
    expect(look.nodeShape).toBe('star');
    expect(look.lightShape).toBe('dot');
    expect(look.lightColor).toBe('#00ff00');
    expect(look.carpet).toEqual({ on: false, speed: 2, bumps: 0.5, color: null, texture: 'mesh' });
    expect(look.planets[0]).toMatchObject({ ring: 'custom', ringHex: '#123456', ringWidth: 3, skin: 'metal', inside: '#ff0000', outside: null });
  });
  it('shows the carpet unless it was hidden', () => {
    expect(readLook(null).carpet.on).toBe(true);
  });
});

describe('the rings', () => {
  it('are off each time the page loads, even if they were on last time', () => {
    expect(readLook(null).rings).toBe(false);
    expect(readLook({ rings: true }).rings).toBe(false);
  });
});
