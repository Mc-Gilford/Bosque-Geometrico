/**
 * Content layer: local data and an optional CMS provider use the same contract.
 * No rendering, DOM manipulation or secret keys belong here.
 */
import {DEFAULT_BOOKING_ENGINE_URL,normalizeBookingEngineURL} from './booking.js';
const OFFICIAL = 'https://bosquegeometrico.com';
export const SITE_CONFIG = Object.freeze({
  useContentstack: false,
  // Enable only after deploying the example server-side CMS adapter.
  contentEndpoint: '/api/content/bosque-home',
  timeoutMs: 3500
});

export const DEFAULT_CONTENT = {
  hero: {
    kicker: 'TEPOZTLÁN · MORELOS',
    title: 'Un refugio',
    subtitle: 'fuera del tiempo.',
    description: 'Arquitectura geométrica, naturaleza y momentos que se quedan contigo. Desconecta del ruido y despierta entre las montañas.'
  },
  heroSlides: [
    {image:'./assets/aerial.jpg',alt:'Vista aérea de las cabañas esféricas entre el bosque',caption:'Entre las copas de los árboles'},
    {image:'./assets/views/hero-panorama.webp',alt:'Arquitectura geométrica entre flores y vegetación',caption:'Arquitectura y naturaleza'},
    {image:'./assets/views/fuego-paine.webp',alt:'Alberca y cabaña Paine entre árboles',caption:'Un refugio para desconectar'},
    {image:'./assets/views/fuego-interior.webp',alt:'Sala con ventanales y vista al bosque',caption:'Espacios para vivir el momento'}
  ],
  facts: ['Solo adultos (18+)', 'Pet friendly', 'Albercas privadas o compartidas'],
  zones: [
    { id:'agua', name:'Agua', meaning:'Calma y renovación', symbol:'◇', image:'./assets/agua.webp', alt:'Cabaña de la zona Agua', description:'Refugios entre las copas de los árboles y el sonido del agua.', cabins:['Monte Tláloc','K2','Monte Rainier'], detail:'Cabañas con alberca privada y vistas para una escapada de pareja.', gallery:[
      {image:'./assets/agua.webp',alt:'Vista general de la zona Agua',caption:'Zona Agua'},
      {image:'./assets/views/agua-tlaloc.webp',alt:'Acceso entre árboles a Monte Tláloc',caption:'Monte Tláloc · exterior'},
      {image:'./assets/views/agua-alberca.webp',alt:'Alberca rodeada de naturaleza',caption:'Monte Tláloc · alberca'},
      {image:'./assets/views/agua-k2.webp',alt:'Cabaña K2 en forma de esfera',caption:'K2 · exterior'},
      {image:'./assets/views/agua-rainier.webp',alt:'Refugio geométrico entre el bosque',caption:'Monte Rainier · exterior'}] },
    { id:'fuego', name:'Fuego', meaning:'Energía y pasión', symbol:'△', image:'./assets/fuego.webp', alt:'Cabaña de la zona Fuego', description:'Geometría singular y espacios para disfrutar el atardecer.', cabins:['Paine','Eiger','Mont Blanc'], detail:'Alberca privada en Paine y Eiger; Mont Blanc cuenta con alberca compartida.', gallery:[
      {image:'./assets/fuego.webp',alt:'Vista general de la zona Fuego',caption:'Zona Fuego'},
      {image:'./assets/views/fuego-paine.webp',alt:'Cabaña Paine y su alberca',caption:'Paine · exterior'},
      {image:'./assets/views/fuego-interior.webp',alt:'Sala de Paine con ventanales',caption:'Paine · interior'},
      {image:'./assets/views/fuego-eiger.webp',alt:'Vista aérea de Eiger y alberca',caption:'Eiger · exterior'},
      {image:'./assets/views/fuego-montblanc.webp',alt:'Cabaña Mont Blanc y terraza',caption:'Mont Blanc · exterior'}] },
    { id:'tierra', name:'Tierra', meaning:'Equilibrio y conexión', symbol:'□', image:'./assets/tierra.webp', alt:'Cabañas de la zona Tierra', description:'Jardines, formas íntimas y una pausa junto a la naturaleza.', cabins:['Fitz Roy','Denali','Makalu','Cervino','La Casita del Bosque'], detail:'Cabañas y casita con alberca compartida y espacios naturales.', gallery:[
      {image:'./assets/tierra.webp',alt:'Vista general de la zona Tierra',caption:'Zona Tierra'},
      {image:'./assets/views/tierra-exterior.webp',alt:'Cabaña Cervino entre árboles',caption:'Cervino · exterior'},
      {image:'./assets/views/tierra-interior.webp',alt:'Interior de una cabaña de Tierra',caption:'Cabañas Tierra · interior'},
      {image:'./assets/views/tierra-jardin.webp',alt:'Vista interior del alojamiento',caption:'Cabañas Tierra · estancia'},
      {image:'./assets/views/tierra-casita.webp',alt:'Cocina de la Casita del Bosque',caption:'La Casita del Bosque · cocina'}] }
  ],
  experiences: [
    { symbol:'✦', icon:'heart', title:'Espiral', description:'Una ambientación romántica para sorprender a tu pareja.', url:OFFICIAL+'/experiencias/' },
    { symbol:'◈', icon:'utensils', title:'Fractal', description:'Una cena especial para compartir entre dos.', url:OFFICIAL+'/experiencias/' },
    { symbol:'☽', icon:'sparkles', title:'Conoce las experiencias', description:'Descubre las opciones disponibles en el bosque.', url:OFFICIAL+'/experiencias/' }
  ],
  nightGallery: [
    {image:'./assets/experiences/romance.webp',alt:'Cena con iluminación cálida y plantas',caption:'Una velada entre la naturaleza'},
    {image:'./assets/experiences/espiral.webp',alt:'Cama con decoración romántica y pétalos',caption:'Espiral · sorpresa romántica'},
    {image:'./assets/experiences/fractal.webp',alt:'Mesa preparada para una cena íntima',caption:'Fractal · cena especial'}
  ],
  servicePanels: [
    {id:'masajes',kicker:'BIENESTAR',title:'Masajes',description:'Un instante para bajar el ritmo y disfrutar de los servicios de bienestar en el bosque.',highlights:['Relajante','Piedras calientes','Descontracturante'],cta:'Conoce los masajes',url:OFFICIAL+'/spa/',gallery:[
      {image:'./assets/experiences/spa-vista.webp',alt:'Masaje con piedras calientes',caption:'Un momento de bienestar'},
      {image:'./assets/experiences/masajes.webp',alt:'Masaje relajante en el spa',caption:'Espacio de relajación'}
    ]},
    {id:'pet-friendly',kicker:'COMPAÑÍA INSEPARABLE',title:'Pet friendly',description:'Comparte la escapada con tu perro o gato y exploren juntos el bosque, respetando sus reglas de convivencia.',highlights:['Perros y gatos','Convivencia responsable'],cta:'Consulta las políticas',url:OFFICIAL+'/pet-friendly/',gallery:[
      {image:'./assets/experiences/pet3.webp',alt:'Tres perros mirando a la cámara',caption:'Aventuras de cuatro patas'},
      {image:'./assets/experiences/pet1.webp',alt:'Perro de pelaje blanco y negro',caption:'El bosque también es para ellos'}
    ]}
  ],
  visitLinks: [
    {title:'Preguntas frecuentes', icon:'help', url:OFFICIAL+'/preguntas-frecuentes/'},
    {title:'Mapa del bosque', icon:'map', url:OFFICIAL+'/mapa/'},
    {title:'Conoce la galería', icon:'gallery', url:OFFICIAL+'/fotos/'}
  ],
  bookingUrl: OFFICIAL+'/precios-de-cabanas/',
  bookingEngineUrl: DEFAULT_BOOKING_ENGINE_URL
};

export class LocalContentProvider {
  async getHome() { return structuredClone(DEFAULT_CONTENT); }
}

export class ContentstackProvider {
  constructor(endpoint, timeoutMs = 3500) {
    this.endpoint = endpoint; this.timeoutMs = timeoutMs;
  }
  async getHome() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const response = await fetch(this.endpoint, {signal:controller.signal, headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('CMS response '+response.status);
      const content = await response.json();
      if (!content || typeof content !== 'object') throw new Error('Invalid CMS content');
      return content;
    } finally { clearTimeout(timer); }
  }
}

/** Validate entire CMS records before handing them to display components. */
const plain = value => typeof value === 'string' && value.trim().length > 0;
export function safeURL(value, fallback = '#visita') {
  if (!plain(value)) return fallback;
  if (value.startsWith('./assets/') || value.startsWith('#')) return value;
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : fallback; }
  catch { return fallback; }
}
function normalizeGallery(input,fallback) {
  const images=Array.isArray(input)?input.filter(x=>x&&plain(x.image)&&plain(x.alt)&&plain(x.caption)).map(x=>({...x,image:safeURL(x.image,fallback[0]?.image??'./assets/aerial.jpg')})):[];
  return images.length?images:fallback;
}
function validate(content) {
  const local = DEFAULT_CONTENT;
  const hero = Object.fromEntries(Object.entries(local.hero).map(([k,v]) => [k, plain(content.hero?.[k]) ? content.hero[k] : v]));
  const zones = Array.isArray(content.zones) ? content.zones.filter(z => z && ['id','name','image','alt','description','detail'].every(k=>plain(z[k])) && Array.isArray(z.cabins) && z.cabins.every(plain)).map(z=>({...z,meaning:plain(z.meaning)?z.meaning:(local.zones.find(x=>x.id===z.id)?.meaning??'Conexión con la naturaleza'),symbol:plain(z.symbol)?z.symbol:'◇',image:safeURL(z.image,local.zones[0].image),gallery:normalizeGallery(z.gallery,local.zones.find(x=>x.id===z.id)?.gallery??[{image:safeURL(z.image,local.zones[0].image),alt:z.alt,caption:z.name}])})) : [];
  const facts = Array.isArray(content.facts) ? content.facts.filter(plain) : [];
  const experiences = Array.isArray(content.experiences) ? content.experiences.filter(x=>x&&plain(x.title)&&plain(x.description)&&plain(x.url)).map(x=>({...x,symbol:plain(x.symbol)?x.symbol:'✦',url:safeURL(x.url)})) : [];
  const servicePanels=local.servicePanels.map(base=>{
    const item=Array.isArray(content.servicePanels)?content.servicePanels.find(x=>x?.id===base.id):null;
    if(!item)return base;
    return {...base,...Object.fromEntries(['kicker','title','description','cta'].map(k=>[k,plain(item[k])?item[k]:base[k]])),
      url:safeURL(item.url,base.url),gallery:normalizeGallery(item.gallery,base.gallery),
      highlights:Array.isArray(item.highlights)&&item.highlights.filter(plain).length?item.highlights.filter(plain):base.highlights};
  });
  const visitLinks = Array.isArray(content.visitLinks) ? content.visitLinks.filter(x=>x&&plain(x.title)&&plain(x.url)).map(x=>({...x,url:safeURL(x.url)})) : [];
  return {hero,heroSlides:normalizeGallery(content.heroSlides,local.heroSlides),zones:zones.length?zones:local.zones,facts:facts.length?facts:local.facts,experiences:experiences.length?experiences:local.experiences,nightGallery:normalizeGallery(content.nightGallery,local.nightGallery),servicePanels,visitLinks:visitLinks.length?visitLinks:local.visitLinks,bookingUrl:safeURL(content.bookingUrl,local.bookingUrl),bookingEngineUrl:normalizeBookingEngineURL(content.bookingEngineUrl)};
}

export class ContentRepository {
  constructor(config=SITE_CONFIG) {
    this.local = new LocalContentProvider();
    this.remote = config.useContentstack ? new ContentstackProvider(config.contentEndpoint,config.timeoutMs) : null;
  }
  async getHome() {
    if (!this.remote) return this.local.getHome();
    try { return validate(await this.remote.getHome()); }
    catch(error) { console.warn('CMS no disponible. Se utilizará contenido local.',error); return this.local.getHome(); }
  }
}
