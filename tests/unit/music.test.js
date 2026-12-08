// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { startMusic } from '../../src/music.js';

function setup(contentType = 'audio/mp4') {
  document.body.innerHTML = '<button class="music" aria-pressed="false" aria-label="Play music" hidden></button>';
  const button = document.querySelector('.music');
  // A stand-in for <audio> that fires play and pause events like the real one.
  const audio = Object.assign(new EventTarget(), {
    src: '/audio/song.m4a', paused: true,
    play: vi.fn(async () => { audio.paused = false; audio.dispatchEvent(new Event('play')); }),
    pause: vi.fn(() => { audio.paused = true; audio.dispatchEvent(new Event('pause')); }),
  });
  const fetcher = vi.fn(async () => ({ ok: true, headers: { get: () => contentType } }));
  return { button, audio, fetcher };
}

const flush = () => new Promise(r => setTimeout(r, 0));

describe('startMusic', () => {
  it('asks to play straight away, without waiting for the file check', async () => {
    const { button, audio } = setup();
    startMusic(button, audio, () => new Promise(() => {}), { autoplay: true });
    await flush();
    expect(audio.play).toHaveBeenCalledTimes(1);
  });
  it('the button follows the song when the page starts it on its own', async () => {
    const { button, audio, fetcher } = setup();
    await startMusic(button, audio, fetcher);
    audio.paused = false;
    audio.dispatchEvent(new Event('play'));
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.getAttribute('aria-label')).toBe('Pause music');
  });
  it('stops a song that started if the file turns out not to be a song', async () => {
    const { button, audio, fetcher } = setup('text/html');
    await startMusic(button, audio, fetcher, { autoplay: true });
    expect(button.hidden).toBe(true);
    expect(audio.paused).toBe(true);
  });
  it('starts the song as soon as the page opens', async () => {
    const { button, audio, fetcher } = setup();
    await startMusic(button, audio, fetcher, { autoplay: true });
    await flush();
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });
  it('when the browser blocks sound, starts it on the first tap or key press instead', async () => {
    const { button, audio, fetcher } = setup();
    audio.play.mockImplementationOnce(async () => { throw new DOMException('blocked', 'NotAllowedError'); });
    await startMusic(button, audio, fetcher, { autoplay: true });
    await flush();
    expect(button.getAttribute('aria-pressed')).toBe('false');
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await flush();
    expect(audio.play).toHaveBeenCalledTimes(2);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    document.body.dispatchEvent(new Event('keydown', { bubbles: true }));
    await flush();
    expect(audio.play).toHaveBeenCalledTimes(2);
  });
  it('on a phone, a touch that does not unlock sound keeps waiting for one that does', async () => {
    const { button, audio, fetcher } = setup();
    const blocked = async () => { throw new DOMException('blocked', 'NotAllowedError'); };
    // Autoplay is blocked, and so is the touchstart (it does not count as permission to play).
    audio.play.mockImplementationOnce(blocked).mockImplementationOnce(blocked);
    await startMusic(button, audio, fetcher, { autoplay: true });
    await flush();
    document.body.dispatchEvent(new Event('touchstart', { bubbles: true }));
    await flush();
    expect(button.getAttribute('aria-pressed')).toBe('false');
    // The tap's touchend does count.
    document.body.dispatchEvent(new Event('touchend', { bubbles: true }));
    await flush();
    expect(audio.play).toHaveBeenCalledTimes(3);
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });
  it('a first press on the button itself plays once rather than playing and pausing', async () => {
    const { button, audio, fetcher } = setup();
    audio.play.mockImplementationOnce(async () => { throw new DOMException('blocked', 'NotAllowedError'); });
    await startMusic(button, audio, fetcher, { autoplay: true });
    await flush();
    button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    button.click();
    await flush();
    expect(audio.paused).toBe(false);
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('shows the button only once the song is there', async () => {
    const { button, audio, fetcher } = setup();
    await startMusic(button, audio, fetcher);
    expect(fetcher).toHaveBeenCalledWith('/audio/song.m4a', { method: 'HEAD' });
    expect(button.hidden).toBe(false);
  });
  it('keeps the button hidden when the server answers with a page instead of a song', async () => {
    const { button, audio, fetcher } = setup('text/html');
    await startMusic(button, audio, fetcher);
    expect(button.hidden).toBe(true);
  });
  it('plays on the first press and pauses on the second, saying so to screen readers', async () => {
    const { button, audio, fetcher } = setup();
    await startMusic(button, audio, fetcher);
    button.click();
    await Promise.resolve();
    expect(audio.play).toHaveBeenCalled();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.getAttribute('aria-label')).toBe('Pause music');
    button.click();
    expect(audio.pause).toHaveBeenCalled();
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(button.getAttribute('aria-label')).toBe('Play music');
  });
});
