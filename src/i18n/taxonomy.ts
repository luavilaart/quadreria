export type Language = 'en' | 'es';
export const mediumCatalog = [
 ['painting','pintura','Painting','Pintura',[
 ['oil','oleo','Oil','Óleo'],['mural','mural','Muralist','Muralista'],['acrylic','acrilico','Acrylic','Acrílico'],['watercolor','acuarela','Watercolor','Acuarela'],['gouache','gouache','Gouache','Gouache'],['street-art-graffiti','arte-urbano-grafiti','Street art & graffiti','Arte urbano y grafiti'],['mixed-media','tecnica-mixta','Mixed media','Técnica mixta']]],
 ['drawing-illustration','dibujo-ilustracion','Drawing & illustration','Dibujo e ilustración',[
 ['pencil-charcoal','lapiz-carboncillo','Pencil & charcoal','Lápiz y carboncillo'],['ink','tinta','Ink','Tinta'],['illustration','ilustracion','Illustration','Ilustración'],['comics-zines','comics-fanzines','Comics & zines','Cómics y fanzines'],['childrens-books','libros-infantiles',"Children's books",'Libros infantiles'],['printmaking','grabado-serigrafia','Printmaking','Grabado y serigrafía']]],
 ['digital-art-design','arte-digital-diseno','Digital art & design','Arte digital y diseño',[
 ['digital-illustration','ilustracion-digital','Digital illustration','Ilustración digital'],['digital-painting','pintura-digital','Digital painting','Pintura digital'],['3d','3d','3D','3D'],['pixel-art','pixel-art','Pixel art','Pixel art'],['logo-branding','logo-marca','Logo & branding','Logo y marca'],['graphic-design','diseno-grafico','Graphic design','Diseño gráfico'],['lettering-typography','lettering-tipografia','Lettering & typography','Lettering y tipografía'],['packaging','empaque','Packaging','Empaque'],['web-design','diseno-web','Web design','Diseño web'],['ux-ui-design','diseno-ux-ui','UX/UI design','Diseño UX/UI']]],
 ['photography','fotografia','Photography','Fotografía',[
 ['portrait','retrato','Portrait','Retrato'],['events-weddings','eventos-y-bodas','Events & weddings','Eventos y bodas'],['product','producto','Product','Producto'],['fine-art','fotografia-artistica','Fine art','Fotografía artística'],['documentary','documental','Documentary','Documental'],['film-analog','analogica','Film & analog','Analógica']]],
 ['film-video-animation','cine-video-animacion','Film, video & animation','Cine, video y animación',[
 ['videography','videografia','Videography','Videografía'],['video-editing','edicion-video','Video editing','Edición de video'],['animation','animacion','Animation','Animación'],['motion-graphics','motion-graphics','Motion graphics','Motion graphics'],['music-videos','videoclips','Music videos','Videoclips'],['short-film','cortometraje','Short film','Cortometraje'],
 ['acting','actuacion','Acting','Actuación'],
 ['voice-acting-dubbing','locucion-doblaje','Voice acting & dubbing','Locución y doblaje'],
 ['directing','direccion','Directing','Dirección'],
 ['cinematography-camera','direccion-fotografia-camara','Cinematography & camera','Dirección de fotografía y cámara'],
 ['production-ad','produccion-asistencia-direccion','Production & assistant directing','Producción y asistencia de dirección'],
 ['lighting-gaffer-grip','iluminacion-gaffer-tramoya','Lighting, gaffer & grip','Iluminación, gaffer y tramoya'],
 ['production-sound','sonido-directo','Production sound','Sonido directo'],
 ['art-direction-set-design','direccion-arte-escenografia','Art direction & set design','Dirección de arte y escenografía'],
 ['wardrobe-costume','vestuario','Wardrobe & costume','Vestuario'],
 ['editing-color-grading','edicion-etalonaje','Editing & color grading','Edición y etalonaje'],
 ['casting','casting','Casting','Casting'],
 ['stunts','dobles-accion','Stunts','Dobles de acción'],
 ['dance-choreography','danza-coreografia','Dance & choreography','Danza y coreografía']]],
 ['music-sound','musica-sonido','Music & sound','Música y sonido',[
 ['singer','cantante','Singer','Cantante'],['songwriter','compositor','Songwriter','Compositor(a)'],['instrumentalist','instrumentista','Instrumentalist','Instrumentista'],['producer-beats','productor-beats','Producer & beats','Productor(a) y beats'],['dj','dj','DJ','DJ'],['sound-design','diseno-sonoro','Sound design','Diseño sonoro'],['scoring-film-games','musica-cine-videojuegos','Scoring for film & games','Música para cine y videojuegos'],
 ['recording-mixing-engineer','ingenieria-grabacion-mezcla','Recording & mixing engineer','Ingeniería de grabación y mezcla'],
 ['live-sound-stage-crew','sonido-vivo-escenario','Live sound & stage crew','Sonido en vivo y equipo de escenario']]],
 ['sculpture-objects','escultura-objetos','Sculpture & objects','Escultura y objetos',[
 ['ceramics','ceramica','Ceramics','Cerámica'],['sculpture','escultura','Sculpture','Escultura'],['woodwork','madera','Woodwork','Madera'],['jewelry','joyeria','Jewelry','Joyería'],['glass','vidrio','Glass','Vidrio'],['installation','instalacion','Installation','Instalación']]],
 ['textile-fiber','textil-fibra','Textile & fiber','Textil y fibra',[
 ['crochet-knitting','crochet-tejido','Crochet & knitting','Crochet y tejido'],['embroidery','bordado','Embroidery','Bordado'],['weaving','telar','Weaving','Telar'],['macrame','macrame','Macramé','Macramé'],['fashion-clothing','moda-ropa','Fashion & clothing','Moda y ropa']]],
 ['body-art','arte-corporal','Body art','Arte corporal',[
 ['tattoo','tatuaje','Tattoo','Tatuaje'],['piercing','piercing','Piercing','Piercing'],['makeup','maquillaje','Makeup','Maquillaje'],['nail-art','arte-unas','Nail art','Arte de uñas']]],
 ['writing','escritura','Writing','Escritura',[
 ['poetry','poesia','Poetry','Poesía'],['fiction','ficcion','Fiction','Ficción'],['essay-nonfiction','ensayo-no-ficcion','Essay & nonfiction','Ensayo y no ficción'],['screenwriting','guion','Screenwriting','Guion'],['editing-proofreading','edicion-correccion','Editing & proofreading','Edición y corrección']]],
] as const;
export const formatCatalog = [
 ['original','original','Original','Original'],['limited-edition','edicion-limitada','Limited edition','Edición limitada'],['print','impresion','Print','Impresión'],['poster','poster','Poster','Póster'],['sticker','sticker','Sticker','Sticker'],['apparel-merch','ropa-merch','Apparel & merch','Ropa y merch'],['book-zine','libro-fanzine','Book & zine','Libro y fanzine'],['recording','grabacion','Recording','Grabación'],['functional-object','objeto-funcional','Functional object','Objeto funcional'],['digital-download','descarga-digital','Digital download','Descarga digital'],['showcase-only','solo-exhibicion','Showcase only','Solo exhibición'],
] as const;
export const styleCatalog = [
 ['abstract','abstracto','Abstract','Abstracto'],['landscape','paisaje','Landscape','Paisaje'],['portrait','retrato','Portrait','Retrato'],['figurative','figurativo','Figurative','Figurativo'],['still-life','naturaleza-muerta','Still life','Naturaleza muerta'],['botanical','botanico','Botanical','Botánico'],['animals','animales','Animals','Animales'],['urban','urbano','Urban','Urbano'],['minimal','minimalista','Minimal','Minimalista'],['pop','pop','Pop','Pop'],['folk-traditional','popular-tradicional','Folk & traditional','Popular y tradicional'],['honduran-culture','cultura-hondurena','Honduran culture','Cultura hondureña'],['fantasy','fantasia','Fantasy','Fantasía'],['black-white','blanco-negro','Black & white','Blanco y negro'],['risograph','risografia','Risograph','Risografía'],['giclee','giclee','Giclée','Giclée'],
] as const;
export const taxonomyCopy = {
 en: {mediums:'Mediums',specialties:'Specialties',format:'Format',styles:'Style & subject',main:'Main medium',all:'All',art:'Art',artists:'Artists',services:'Services',events:'Events',price:'Price',city:'City',anywhere:'Anywhere',anyPrice:'Any price',under50:'Under $50',under250:'Under $250',over250:'$250+',empty:'Nothing here yet. Try another filter.',intro:'Explore pieces and meet independent artists working in',studio:'Studio',admin:'Taxonomy',suggestions:'Suggestions',settings:'Settings',suggest:'Suggest',suggested:'Suggestion sent for review.',pending:'Pending',approve:'Approve',merge:'Merge',reject:'Reject',save:'Save',saved:'Saved for this sample session.',sorting:'File work by the final piece: digital prints, stickers and posters → Digital art & design; hand-pulled prints → Drawing & illustration / Printmaking; painting scans → Painting, format Print.',limits:'Choose up to',of:'of',free:'Free',pro:'Pro',pieces:'Pieces',addPiece:'Add piece',title:'Title',edition:'Edition of N',media:'Media',image:'Image',video:'Video',audio:'Audio',link:'Media link',upload:'Choose a file',duration:'Duration (seconds)',poster:'Poster image',coming:'Coming soon',showcase:'Showcase only',play:'Play',pause:'Pause',review:'Awaiting first-room media review',stub:'Sample upload — compression, storage and review are not connected.',notice:'Sample notification',labelEn:'English label',labelEs:'Spanish label',slug:'English slug',slugEs:'Spanish slug',introEn:'English intro',introEs:'Spanish intro',status:'Status',active:'Active',hidden:'Hidden',order:'Order',add:'Add entry',kind:'Kind',parent:'Medium',by:'Suggested by',used:'Artists using it',selectArtist:'Artist',sample:'Sample studio',sale:'For sale',allWork:'All work',limitError:'Selection exceeds your plan limits.',parentError:'Choose specialties only from your selected mediums.',mainError:'Choose exactly one main medium.',durationError:'This upload is longer than your plan allows.',pieceError:'Your room has reached its piece limit.',linkError:'Use YouTube, Vimeo, SoundCloud, Spotify or Bandcamp.',required:'Complete both labels and slugs.',rejected:'Suggestion rejected.',updated:'Artists updated; notification preview added.',name:'Suggested name',remove:'Remove',videoLimit:'Video upload seconds',audioLimit:'Audio upload seconds',login:'Log in',join:'Join',edit:'Edit',cancel:'Cancel',byMedium:'Browse by medium',sortBy:'Sort by',sortRecommended:'Recommended',sortPopular:'Most popular',sortNew:'New arrivals',sortRated:'Top rated',sortPriceAsc:'Price: low to high',sortPriceDesc:'Price: high to low',listen:'Listen & watch',mediaTab:'Audio & video',addMedia:'Add audio or video',emptyMedia:'No audio or video yet.',sizeError:'This file is larger than your plan allows.',videoSize:'Video upload MB',audioSize:'Audio upload MB',unlimited:'Unlimited'},
 es: {mediums:'Medios',specialties:'Especialidades',format:'Formato',styles:'Estilo y tema',main:'Medio principal',all:'Todos',art:'Arte',artists:'Artistas',services:'Servicios',events:'Eventos',price:'Precio',city:'Ciudad',anywhere:'Cualquier lugar',anyPrice:'Cualquier precio',under50:'Menos de $50',under250:'Menos de $250',over250:'$250+',empty:'Todavía no hay nada. Probá otro filtro.',intro:'Explorá obras y conocé artistas independientes que trabajan en',studio:'Estudio',admin:'Taxonomía',suggestions:'Sugerencias',settings:'Ajustes',suggest:'Sugerir',suggested:'Sugerencia enviada a revisión.',pending:'Pendiente',approve:'Aprobar',merge:'Combinar',reject:'Rechazar',save:'Guardar',saved:'Guardado para esta sesión de muestra.',sorting:'Clasificá por la obra final: impresiones digitales, stickers y pósters → Arte digital y diseño; grabados manuales → Dibujo e ilustración / Grabado y serigrafía; escaneos de pinturas → Pintura, formato Impresión.',limits:'Elegí hasta',of:'de',free:'Gratis',pro:'Pro',pieces:'Obras',addPiece:'Añadir obra',title:'Título',edition:'Edición de N',media:'Medios de la obra',image:'Imagen',video:'Video',audio:'Audio',link:'Enlace multimedia',upload:'Elegir archivo',duration:'Duración (segundos)',poster:'Imagen de portada',coming:'Próximamente',showcase:'Solo exhibición',play:'Reproducir',pause:'Pausar',review:'Pendiente de revisión de la primera sala',stub:'Carga de muestra: compresión, almacenamiento y revisión no conectados.',notice:'Notificación de muestra',labelEn:'Nombre en inglés',labelEs:'Nombre en español',slug:'Slug en inglés',slugEs:'Slug en español',introEn:'Introducción en inglés',introEs:'Introducción en español',status:'Estado',active:'Activo',hidden:'Oculto',order:'Orden',add:'Añadir entrada',kind:'Tipo',parent:'Medio',by:'Sugerido por',used:'Artistas que lo usan',selectArtist:'Artista',sample:'Estudio de muestra',sale:'En venta',allWork:'Todas las obras',limitError:'La selección supera los límites de tu plan.',parentError:'Elegí especialidades de tus medios seleccionados.',mainError:'Elegí exactamente un medio principal.',durationError:'Esta carga supera la duración permitida.',pieceError:'Tu sala alcanzó el límite de obras.',linkError:'Usá YouTube, Vimeo, SoundCloud, Spotify o Bandcamp.',required:'Completá ambos nombres y slugs.',rejected:'Sugerencia rechazada.',updated:'Artistas actualizados; notificación de muestra añadida.',name:'Nombre sugerido',remove:'Eliminar',videoLimit:'Segundos de video',audioLimit:'Segundos de audio',login:'Iniciar sesión',join:'Unirse',edit:'Editar',cancel:'Cancelar',byMedium:'Explorar por medio',sortBy:'Ordenar por',sortRecommended:'Recomendados',sortPopular:'Más populares',sortNew:'Lo más nuevo',sortRated:'Mejor valorados',sortPriceAsc:'Precio: de menor a mayor',sortPriceDesc:'Precio: de mayor a menor',listen:'Escuchá y mirá',mediaTab:'Audio y video',addMedia:'Agregá audio o video',emptyMedia:'Todavía no hay audio ni video.',sizeError:'Este archivo supera el tamaño que permite tu plan.',videoSize:'MB de video',audioSize:'MB de audio',unlimited:'Sin límite'}
};

export const taxonomyIntro = (en:string,es:string)=>en==='Muralist'
 ? {intro_en:'Explore murals and meet independent muralists on quadreria.',intro_es:'Explorá murales y conocé muralistas independientes en quadreria.'}
 : {intro_en:`Explore ${en.toLowerCase()} and meet independent artists on quadreria.`,intro_es:`Explorá ${es.toLowerCase()} y conocé artistas independientes en quadreria.`};

export const artistSpecialtyCopy: Record<Language, Record<string, string>> = {
 en: { mural: 'Muralist', 'editing-proofreading': 'Editor', acting: 'Actor' },
 es: { mural: 'Muralista', 'editing-proofreading': 'Editor(a)', acting: 'Actor o actriz' },
};
export const specialtyPageCopy: Record<Language, Record<string, string>> = {
 en: { mural: 'Murals & muralists' },
 es: { mural: 'Murales y muralistas' },
};
export const serviceTypeCopy = { en: { types: 'Service types', type: 'Service type', untyped: 'Other service', linked: 'Medium / specialty' }, es: { types: 'Tipos de servicio', type: 'Tipo de servicio', untyped: 'Otro servicio', linked: 'Medio / especialidad' } };
/** Service types use the same bilingual entry shape; the final value is their canonical taxonomy parent. */
export const serviceCatalog = [
 ['video-editing','edicion-video','Video editing','Edición de video','medium:film-video-animation:video-editing'],
 ['web-design','diseno-web','Web design','Diseño web','medium:digital-art-design:web-design'],
 ['ux-ui-design','diseno-ux-ui','UX/UI design','Diseño UX/UI','medium:digital-art-design:ux-ui-design'],
 ['logo-branding','logo-marca','Logo & branding','Logo y marca','medium:digital-art-design:logo-branding'],
 ['social-media-content','contenido-redes-sociales','Social media content','Contenido para redes sociales','medium:digital-art-design:graphic-design'],
 ['illustration-commissions','ilustraciones-encargo','Illustration commissions','Ilustraciones por encargo','medium:drawing-illustration:illustration'],
 ['portrait-commissions','retratos-encargo','Portrait commissions','Retratos por encargo','medium:painting'],
 ['mural-painting','pintura-murales','Mural painting','Pintura de murales','medium:painting:mural'],
 ['photo-sessions','sesiones-fotos','Photo sessions','Sesiones de fotos','medium:photography:portrait'],
 ['event-wedding-photography','fotografia-eventos-bodas','Event & wedding photography','Fotografía de eventos y bodas','medium:photography:events-weddings'],
 ['videography','videografia','Videography','Videografía','medium:film-video-animation:videography'],
 ['animation','animacion','Animation','Animación','medium:film-video-animation:animation'],
 ['music-production-beats','produccion-musical-beats','Music production & beats','Producción musical y beats','medium:music-sound:producer-beats'],
 ['mixing-mastering','mezcla-masterizacion','Mixing & mastering','Mezcla y masterización','medium:music-sound:producer-beats'],
 ['live-music-dj','musica-vivo-dj','Live music & DJ for events','Música en vivo y DJ para eventos','medium:music-sound:dj'],
 ['tattoo','tatuaje','Tattoo','Tatuaje','medium:body-art:tattoo'],
 ['nail-art','arte-unas','Nail art','Arte de uñas','medium:body-art:nail-art'],
 ['makeup','maquillaje','Makeup','Maquillaje','medium:body-art:makeup'],
 ['custom-pieces-commissions','piezas-personalizadas-encargos','Custom pieces & commissions (ceramics, textile, jewelry)','Piezas personalizadas y encargos','medium:sculpture-objects'],
 ['classes-workshops','clases-talleres','Classes & workshops','Clases y talleres','medium:textile-fiber'],
 ['writing-copywriting-translation','redaccion-copywriting-traduccion','Writing, copywriting & translation','Redacción, copywriting y traducción','medium:writing'],
 ['editing-proofreading','edicion-correccion-textos','Editing & proofreading','Edición y corrección de textos','medium:writing:editing-proofreading'],
 ['actors-for-projects','actores-para-proyectos','Actors for your project','Actores para tu proyecto','medium:film-video-animation:acting'],
 ['film-crew-for-hire','equipo-filmacion','Film crew for hire','Equipo de filmación para contratar','medium:film-video-animation:cinematography-camera'],
] as const;
export const sampleServiceCopy = {
 en: { video: { title: 'A short film, beautifully edited', note: 'Video editing for a short film or social clip.' }, web: { title: 'A website with your own character', note: 'Web design for an independent artist or small project.' } },
 es: { video: { title: 'Tu cortometraje, bien editado', note: 'Edición de video para un cortometraje o clip para redes.' }, web: { title: 'Un sitio web con tu propio carácter', note: 'Diseño web para artistas independientes o proyectos pequeños.' } },
};
