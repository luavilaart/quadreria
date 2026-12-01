import { describe, expect, it } from 'vitest';
import { activeEntries, artistSpecialtyLabel, serviceTaxonomy, taxonomy } from '@/data/taxonomy';
import { localePath } from '@/lib/locale';
import { buildSitemapXml } from '@/lib/sitemap';
import { sampleGallery } from '@/data/sample-gallery';

const film = 'medium:film-video-animation';
const music = 'medium:music-sound';
const specialties = [
  [film, 'acting', 'actuacion', 'Acting', 'Actuación'],
  [film, 'voice-acting-dubbing', 'locucion-doblaje', 'Voice acting & dubbing', 'Locución y doblaje'],
  [film, 'directing', 'direccion', 'Directing', 'Dirección'],
  [film, 'cinematography-camera', 'direccion-fotografia-camara', 'Cinematography & camera', 'Dirección de fotografía y cámara'],
  [film, 'production-ad', 'produccion-asistencia-direccion', 'Production & assistant directing', 'Producción y asistencia de dirección'],
  [film, 'lighting-gaffer-grip', 'iluminacion-gaffer-tramoya', 'Lighting, gaffer & grip', 'Iluminación, gaffer y tramoya'],
  [film, 'production-sound', 'sonido-directo', 'Production sound', 'Sonido directo'],
  [film, 'art-direction-set-design', 'direccion-arte-escenografia', 'Art direction & set design', 'Dirección de arte y escenografía'],
  [film, 'wardrobe-costume', 'vestuario', 'Wardrobe & costume', 'Vestuario'],
  [film, 'editing-color-grading', 'edicion-etalonaje', 'Editing & color grading', 'Edición y etalonaje'],
  [film, 'casting', 'casting', 'Casting', 'Casting'],
  [film, 'stunts', 'dobles-accion', 'Stunts', 'Dobles de acción'],
  [film, 'dance-choreography', 'danza-coreografia', 'Dance & choreography', 'Danza y coreografía'],
  [music, 'recording-mixing-engineer', 'ingenieria-grabacion-mezcla', 'Recording & mixing engineer', 'Ingeniería de grabación y mezcla'],
  [music, 'live-sound-stage-crew', 'sonido-vivo-escenario', 'Live sound & stage crew', 'Sonido en vivo y equipo de escenario'],
] as const;

describe('actor and crew taxonomy', () => {
  it.each(specialties)('adds %s:%s with its bilingual slugs and parent', (parent, slug, es, enLabel, esLabel) => {
    expect(activeEntries(taxonomy, 'specialty', parent).find(t => t.slug === slug)).toMatchObject({
      id: `${parent}:${slug}`, parent_id: parent, slug_es: es, label_en: enLabel, label_es: esLabel,
    });
  });
  it('uses the actor-facing labels', () => {
    const acting = taxonomy.find(t => t.id === `${film}:acting`);
    if (!acting) throw new Error('Missing Acting specialty');
    expect(artistSpecialtyLabel(acting, 'en')).toBe('Actor');
    expect(artistSpecialtyLabel(acting, 'es')).toBe('Actor o actriz');
  });
  it.each([
    ['actors-for-projects', 'actores-para-proyectos', 'acting'],
    ['film-crew-for-hire', 'equipo-filmacion', 'cinematography-camera'],
  ])('links service %s to the required specialty', (slug, es, specialty) => {
    expect(taxonomy.find(t => t.id === `service:${slug}`)?.slug_es).toBe(es);
    expect(serviceTaxonomy(taxonomy, `service:${slug}`)).toEqual({ medium_id: film, specialty_ids: [`${film}:${specialty}`] });
  });
  it.each(specialties)('includes both URLs for %s:%s in the sitemap', (parent, slug, es) => {
    const medium = parent === film ? 'film-video-animation' : 'music-sound';
    const esMedium = parent === film ? 'cine-video-animacion' : 'musica-sonido';
    const path = `/mediums/${medium}/${slug}`;
    expect(localePath(path, 'es', taxonomy)).toBe(`/es/medios/${esMedium}/${es}`);
    const xml = buildSitemapXml({ ...sampleGallery, taxonomy }, []);
    expect(xml).toContain(`<loc>https://quadreria.art${path}</loc>`);
    expect(xml).toContain(`<loc>https://quadreria.art/es/medios/${esMedium}/${es}</loc>`);
  });
  it('preserves the original Film and Music specialty IDs and order', () => {
    expect(activeEntries(taxonomy, 'specialty', film).slice(0, 6).map(t => t.id)).toEqual(
      ['videography', 'video-editing', 'animation', 'motion-graphics', 'music-videos', 'short-film'].map(slug => `${film}:${slug}`),
    );
    expect(activeEntries(taxonomy, 'specialty', music).slice(0, 7).map(t => t.id)).toEqual(
      ['singer', 'songwriter', 'instrumentalist', 'producer-beats', 'dj', 'sound-design', 'scoring-film-games'].map(slug => `${music}:${slug}`),
    );
  });
});