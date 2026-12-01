import { describe, expect, it } from 'vitest';
import { collectPages } from '@/lib/pagination';
import { shopSearchValidator } from '@/lib/shop';

describe('public HTTP status', () => {
  it('keeps room URLs clean with 200 OK and no redirect in EN and ES', async () => {
    expect(shopSearchValidator.parse({})).toEqual({});
    expect(shopSearchValidator.parse({ collection: 'Prints', piece: 'p1', sort: 'newest' })).toEqual({
      collection: 'Prints',
      piece: 'p1',
      sort: 'newest',
    });
    for (const path of ['/a/mara', '/es/a/mara']) {
      const response = await fetch(`http://localhost:8080${path}`, { redirect: 'manual' });
      expect(response.status).toBe(200);
      expect(response.headers.get('location')).toBeNull();
    }
  });
  it('returns real 404 responses, not the homepage, for unknown URLs in both languages', async () => {
    for (const path of ['/not-a-real-quadreria-page', '/es/no-existe-esta-pagina']) {
      const response = await fetch(`http://localhost:8080${path}`);
      expect(response.status).toBe(404);
      const body = await response.text();
      expect(body).toMatch(/name="robots" content="noindex"/);
    }
  });
  it('serves XML for the sitemap and plain text for the AI overview', async () => {
    const sitemap = await fetch('http://localhost:8080/sitemap.xml');
    expect(sitemap.status).toBe(200);
    expect(sitemap.headers.get('content-type')).toContain('application/xml');
    const text = await sitemap.text();
    expect(text).not.toContain('/a/mara');
    expect(text).toContain('hreflang="es"');
    expect(text).toContain('<loc>https://quadreria.art/</loc>');
    expect(text).toContain('<loc>https://quadreria.art/es</loc>');
    expect(text).toContain('/terms');
    expect(text).toContain('/es/terminos');
    expect(text).toContain('/mediums/painting');
    expect(text).toContain('/es/medios/pintura');
    const llms = await fetch('http://localhost:8080/llms.txt');
    expect(llms.status).toBe(200);
    expect(llms.headers.get('content-type')).toContain('text/plain');
    expect(await llms.text()).toContain('# quadreria');
  });
});
describe('sitemap public collection pagination', () => {
  it('collects multiple batches to the end', async () => {
    const source = [1, 2, 3, 4, 5];
    const offsets: number[] = [];
    const query = { range: async (from: number, to: number) => { offsets.push(from); return { data: source.slice(from, to + 1), error: null }; } };
    expect((await collectPages(query, 2)).data).toEqual([1, 2, 3, 4, 5]);
    expect(offsets).toEqual([0, 2, 4]);
  });
  it('throws on a later query failure instead of returning a partial sitemap', async () => {
    const query = { range: async (from: number) => from === 0 ? { data: [1, 2], error: null } : { data: null, error: { message: 'later page failed' } } };
    await expect(collectPages(query, 2)).rejects.toThrow('later page failed');
  });
});
