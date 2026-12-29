/** Small, accessible, reusable rendering primitives. Text is never injected as HTML. */
import {safeURL} from './content.js';
import {Slider} from './slider.js';
import {icon} from './icons.js';
export function element(tag, className='', text='') {
  const node=document.createElement(tag);
  if(className) node.className=className;
  if(text) node.textContent=text;
  return node;
}
export function renderCollection(container, items, render) {
  container.replaceChildren(...items.map(render));
}
export function link(label,url,className='') {
  const a=element('a',className,label);
  a.href=safeURL(url); if(a.href.startsWith('https:')) {a.target='_blank';a.rel='noopener noreferrer';}
  return a;
}
// Use the zone's stable CMS identifier to select the site's design token.
export function elementTheme(id) {
  return ['agua','fuego','tierra'].includes(String(id).toLowerCase()) ? String(id).toLowerCase() : 'bosque';
}
export class ZoneCard {
  constructor(data,onSelect) { this.data=data; this.onSelect=onSelect; }
  render(index=0) {
    // Article avoids nesting the slide controls inside a button.
    const card=element('article','zone-card reveal');
    card.dataset.element=elementTheme(this.data.id);
    card.style.transitionDelay=`${index*65}ms`;
    const visual=element('div','zone-card__image');
    const gallery=this.data.gallery?.length?this.data.gallery:[{image:this.data.image,alt:this.data.alt,caption:this.data.name}];
    const sliders=new Slider(visual,{slides:gallery,name:`Galería de la zona ${this.data.name}`,mode:'gallery'});
    sliders.mount();
    const body=element('div','zone-card__body');
    const identity=element('div','zone-identity');
    const mark=element('span','zone-mark');
    const shape={agua:'diamond',fuego:'triangle',tierra:'square'}[elementTheme(this.data.id)]??'leaf';
    mark.append(icon(shape));
    const copy=element('div','zone-identity__copy');
    copy.append(element('h3','',this.data.name),element('p','zone-meaning',this.data.meaning));
    identity.append(mark,copy);
    body.append(identity,element('p','',this.data.description));
    const action=element('button','zone-card__action');
    action.type='button';action.setAttribute('aria-controls','zone-details');action.setAttribute('aria-expanded','false');
    const indicator=element('span','zone-card__indicator','+');indicator.setAttribute('aria-hidden','true');action.append(element('span','','Explorar cabañas'),indicator);
    body.append(action);card.append(visual,body);
    action.addEventListener('click',()=>this.onSelect(this.data,card));
    return card;
  }
}
export class ZoneCatalog {
  constructor(container,details,bookingUrl) {this.container=container;this.details=details;this.bookingUrl=bookingUrl;this.selected=null;}
  render(zones) {
    renderCollection(this.container,zones,(zone,index)=>new ZoneCard(zone,(data,card)=>this.select(data,card)).render(index));
  }
  select(zone,card) {
    const same=this.selected===card;
    const update=(item,active)=>{
      item.classList.toggle('is-selected',active);
      item.querySelector('.zone-card__action').setAttribute('aria-expanded',String(active));
      item.querySelector('.zone-card__action span:last-child').textContent=active?'−':'+';
    };
    for(const item of this.container.querySelectorAll('.zone-card'))update(item,false);
    if(same){this.details.hidden=true;this.selected=null;return;}
    this.selected=card;update(card,true);
    this.details.dataset.element=elementTheme(zone.id);
    const title=element('h3','',`Zona ${zone.name}`);
    const list=element('ul');renderCollection(list,zone.cabins,name=>{const li=element('li');li.append(icon('cabin'),element('span','',name));return li;});
    this.details.replaceChildren(title,element('p','',zone.detail),list,link('Ver información y tarifas',this.bookingUrl,'btn btn--dark'));
    this.details.hidden=false;this.details.classList.add('is-visible');
    if(window.matchMedia('(max-width:720px)').matches) this.details.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
}
export function experienceCard(item) {
  const a=link('',item.url,'experience-link');const symbol=element('span','experience-link__symbol');symbol.append(icon(item.icon??'sparkles'));
  const copy=element('span');copy.append(element('strong','',item.title),element('small','',item.description));a.append(symbol,copy);return a;
}
/** Shared feature panel, driven by the same gallery and CMS data contract. */
export class ServicePanel {
  constructor(data){this.data=data;}
  mount(target){
    if(!target)return;
    const d=this.data;
    target.dataset.service=d.id;
    const stage=element('div','service-panel__visual');
    const body=element('div','service-panel__body');
    const heading=element('h3','',d.title);heading.id=d.id+'-title';
    const titleRow=element('div','service-title');
    const mark=element('span','service-mark');
    mark.append(icon(d.id==='masajes'?'spa':'paw'));
    titleRow.append(mark,heading);
    const tags=element('ul','service-panel__highlights');
    renderCollection(tags,d.highlights,x=>element('li','',x));
    body.append(element('p','eyebrow',d.kicker),titleRow,element('p','service-panel__description',d.description),tags,link(d.cta,d.url,'btn btn--dark'));
    target.replaceChildren(stage,body);
    new Slider(stage,{slides:d.gallery,name:'Galería de '+d.title,mode:'gallery'}).mount();
  }
}
export function applyContent(content) {
  const get=(path)=>path.split('.').reduce((value,key)=>value?.[key],content);
  for(const node of document.querySelectorAll('[data-field]')) { const value=get(node.dataset.field); if(typeof value==='string') node.textContent=value; }
  new Slider(document.getElementById('hero-slider'),{slides:content.heroSlides,controls:document.getElementById('hero-controls'),name:'Fotografías del bosque',autoplay:true,interval:6800,mode:'hero'}).mount();
  renderCollection(document.getElementById('facts'),content.facts,item=>{
    const fact=element('span','fact');
    const label=item.toLowerCase();
    const name=label.includes('adult')?'person':label.includes('pet')||label.includes('mascot')?'paw':label.includes('alberca')?'waves':'leaf';
    fact.append(icon(name),element('span','',item));return fact;
  });
  new ZoneCatalog(document.getElementById('zones'),document.getElementById('zone-details'),content.bookingUrl).render(content.zones);
  renderCollection(document.getElementById('experiences-list'),content.experiences,experienceCard);
  new Slider(document.getElementById('night-slider'),{slides:content.nightGallery,controls:document.getElementById('night-controls'),name:'Experiencias en el bosque',mode:'gallery'}).mount();
  content.servicePanels.forEach(data=>new ServicePanel(data).mount(document.getElementById(data.id)));
  renderCollection(document.getElementById('visit-links'),content.visitLinks,item=>{
    const a=link('',item.url,'quick-link');a.append(icon(item.icon??'help'),element('span','',item.title));return a;
  });
  document.querySelectorAll('[data-icon]').forEach(node=>node.prepend(icon(node.dataset.icon)));
  document.querySelectorAll('a[href="https://bosquegeometrico.com/precios-de-cabanas/"]').forEach(a=>a.href=content.bookingUrl);
}
