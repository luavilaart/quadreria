import { describe, expect, it } from 'vitest';
import { pieceJsonLd, roomJsonLd, eventJsonLd } from '@/lib/jsonld';
import { eventDateTime } from '@/lib/event-dates';
describe('public structured data', () => {
  it('links artwork to its creator and its USD offer with sold availability', () => {
    const data = JSON.parse(pieceJsonLd({ title: 'Real painting', artistName: 'An Artist', roomPath: '/es/a/artist', piecePath: '/es/a/artist/p/one', artform: 'Pintura', price: 180, forSale: true, sold: true, widthCm: 30, heightCm: 40 }));
    expect(data['@type']).toBe('VisualArtwork');
    expect(data.creator.url).toBe('https://quadreria.art/es/a/artist');
    expect(data.offers.priceCurrency).toBe('USD');
    expect(data.offers.price).toBe(180);
    expect(data.offers.availability).toBe('https://schema.org/SoldOut');
    expect(data.width.name).toBe('30 cm');
    expect(data.height.name).toBe('40 cm');
  });
  it('creates a profile with locality and artist links', () => {
    const data = JSON.parse(roomJsonLd({ name: 'An Artist', roomPath: '/a/artist', description: 'Painter', city: 'Tegucigalpa', sameAs: ['https://www.instagram.com/artist/'] }));
    expect(data['@type']).toBe('ProfilePage');
    expect(data.mainEntity['@type']).toBe('Person');
    expect(data.mainEntity.address.addressLocality).toBe('Tegucigalpa');
    expect(data.mainEntity.sameAs).toEqual(['https://www.instagram.com/artist/']);
  });
  it('keeps event time in the chosen timezone and adds an online location and offer', () => {
    const start = eventDateTime('2026-12-12', '18:30:00', 'America/Tegucigalpa');
    expect(start).toBe('2026-12-12T18:30:00-06:00');
    const data = JSON.parse(eventJsonLd({ title: 'Class', description: 'A class', eventPath: '/a/artist/e/one', roomPath: '/a/artist', artistName: 'An Artist', startDate: start, endDate: '2026-12-12T20:00:00-06:00', city: 'Online', price: 20, spots: 10 }));
    expect(data.eventAttendanceMode).toBe('https://schema.org/OnlineEventAttendanceMode');
    expect(data.location['@type']).toBe('VirtualLocation');
    expect(data.organizer['@type']).toBe('Person');
    expect(data.offers.price).toBe(20);
    expect(data.endDate).toBe('2026-12-12T20:00:00-06:00');
  });
});
