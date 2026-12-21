// @vitest-environment node
import { allowsFrames, checkUrl, isPublic, readingCopy } from '../../server/page.js';

describe('showing a web page in the search box', () => {
  test.each(['127.0.0.1', '10.1.2.3', '172.20.0.1', '192.168.1.1', '169.254.169.254', '100.64.0.1', '0.0.0.0', '::1', 'fd00::1', 'fe80::1', '::ffff:127.0.0.1', '::ffff:7f00:1', '64:ff9b::7f00:1', '2002:7f00:1::', '2001:db8::1'])('%s is not public', ip => expect(isPublic(ip)).toBe(false));
  test.each(['1.1.1.1', '93.184.216.34', '2606:4700:4700::1111'])('%s is public', ip => expect(isPublic(ip)).toBe(true));
  test.each(['file:///etc/passwd', 'http://localhost/', 'http://localhost./', 'http://127.0.0.1:5173/', 'http://2130706433/', 'http://0x7f.1/', 'http://[::1]/', 'https://user:pw@example.com/', 'http://example.com:22/', 'http://router.local/', 'nonsense'])('%s is refused', u => expect(() => checkUrl(u)).toThrow());
  test('a site can refuse frames in two ways', () => {
    expect(allowsFrames({})).toBe(true);
    expect(allowsFrames({ 'x-frame-options': 'SAMEORIGIN' })).toBe(false);
    expect(allowsFrames({ 'content-security-policy': "default-src *; frame-ancestors 'self'" })).toBe(false);
    expect(allowsFrames({ 'content-security-policy': "img-src 'self'" })).toBe(true);
  });
  test('the copy has no scripts, and its links stay in the box', () => {
    const out = readingCopy('<html><head><title>a</title></head><body onload="x()"><script>bad()</script><iframe src="x"></iframe><noscript><p>Hi</p></noscript><a target="_blank" href="/b?x=1&amp;y=2">b</a><a href="javascript:bad()">c</a><a href="#part">d</a></body></html>', 'https://example.com/a', 'http://here');
    expect(out).not.toMatch(/<script|onload|<iframe|javascript:|_blank/i);
    expect(out).toContain('<base href="https://example.com/a">');
    expect(out).toContain('<p>Hi</p>');
    expect(out).toContain(`http://here/api/page?u=${encodeURIComponent('https://example.com/b?x=1&y=2')}`);
    expect(out).toMatch(/api\/page\?u=https%3A%2F%2Fexample\.com%2Fa&amp;k=[\w-]+#part/);
  });
});
