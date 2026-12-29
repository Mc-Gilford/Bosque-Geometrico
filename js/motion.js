/** Reusable behaviors inspired by the portfolio: reveal, glow and particles. */
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export class RevealController {
  init() {
    if(reduced() || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('js-motion');
    const observer=new IntersectionObserver(entries=>{
      for(const item of entries) if(item.isIntersecting){item.target.classList.add('is-visible');observer.unobserve(item.target);}
    },{threshold:.12,rootMargin:'0px 0px -18px 0px'});
    document.querySelectorAll('.reveal').forEach(node=>observer.observe(node));
  }
}
export class ParticleField {
  constructor(container,{count,kind}) {this.container=container;this.count=count;this.kind=kind;}
  init() {
    if(!this.container)return;
    const random=seed=>{const x=Math.sin(seed*31.7+59.1)*43758.5453;return x-Math.floor(x);};
    const fragment=document.createDocumentFragment();
    const count=window.innerWidth<700?Math.floor(this.count*.65):this.count;
    for(let i=0;i<count;i++){
      const node=document.createElement('span');
      node.className=this.kind+(this.kind==='star'?(i%13===0?' star--spark':i%3===0?' star--blue':i%9===0?' star--gold':''):'');
      const vars={'--x':random(i+1)*100+'%','--y':random(i+333)*100+'%','--size':(random(i+701)*2.4+.8)+'px','--duration':(random(i+500)*5+3)+'s','--delay':-(random(i+800)*8)+'s','--opacity':(random(i+19)*.7+.25).toFixed(2),'--dx':(random(i+111)*50-25)+'px','--dy':(random(i+125)*64-32)+'px','--burst-x':(random(i+901)*380-190)+'px','--burst-y':(random(i+999)*300-150)+'px','--burst-delay':(random(i+771)*.22)+'s'};
      for(const [key,value] of Object.entries(vars)) node.style.setProperty(key,value);
      fragment.append(node);
    }
    if(this.kind==='star'&&!reduced()){
      for(let i=0;i<5;i++){
        const trail=document.createElement('span');trail.className='star-trail';
        trail.style.setProperty('--x',20+random(i+239)*58+'%');
        trail.style.setProperty('--y',6+random(i+989)*58+'%');
        trail.style.setProperty('--duration',(8+i*1.9)+'s');
        trail.style.setProperty('--delay',(-i*3.4)+'s');
        fragment.append(trail);
      }
    }
    this.container.replaceChildren(fragment);
  }
}
export class NavigationController {
  constructor(header){this.header=header;this.toggle=header.querySelector('.menu-toggle');this.nav=header.querySelector('.nav');}
  init(){
    const close=()=>{this.header.classList.remove('menu-open');this.toggle.setAttribute('aria-expanded','false');this.toggle.setAttribute('aria-label','Abrir menú');};
    this.toggle.addEventListener('click',()=>{if(this.header.classList.contains('menu-open'))close();else {this.header.classList.add('menu-open');this.toggle.setAttribute('aria-expanded','true');this.toggle.setAttribute('aria-label','Cerrar menú');}});
    this.nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'){close();this.toggle.focus();}});
    window.addEventListener('resize',()=>{if(innerWidth>1050)close();});
    const track=()=>{const scroll=window.scrollY;const full=document.documentElement.scrollHeight-window.innerHeight;this.header.classList.toggle('scrolled',scroll>28);this.header.style.setProperty('--scroll',(full>0?scroll/full*100:0)+'%');};
    let busy=false;window.addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(()=>{track();busy=false;});}},{passive:true});track();
    if('IntersectionObserver' in window) {
      const links=[...this.nav.querySelectorAll('a[href^="#"]')];
      const observer=new IntersectionObserver(entries=>{for(const item of entries)if(item.isIntersecting){links.forEach(a=>a.removeAttribute('aria-current'));links.find(a=>a.hash==='#'+item.target.id)?.setAttribute('aria-current','location');}},{rootMargin:'-30% 0px -45% 0px'});
      document.querySelectorAll('main section').forEach(section=>observer.observe(section));
    }
  }
}

/** Night-only, bounded animation on entering the viewport or a deliberate tap. */
export class StarStorm {
  constructor(section,field){this.section=section;this.field=field;this.active=false;this.timer=null;this.lastBurst=0;this.raf=0;}
  init(){
    if(!this.section||!this.field||reduced())return;
    const start=()=>this.burst();
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(item=>{
        if(item.isIntersecting&&!this.active){this.active=true;start();}
        else if(!item.isIntersecting)this.active=false;
      }),{threshold:.22});observer.observe(this.section);
    }
    this.section.addEventListener('pointermove',event=>{
      if(!this.active||event.pointerType==='touch')return;
      const rect=this.section.getBoundingClientRect();
      const x=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
      const y=Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));
      cancelAnimationFrame(this.raf);this.raf=requestAnimationFrame(()=>{
        this.section.style.setProperty('--pointer-x',x*100+'%');
        this.section.style.setProperty('--pointer-y',y*100+'%');
        this.field.style.setProperty('--parallax-x',(x-.5)*30+'px');
        this.field.style.setProperty('--parallax-y',(y-.5)*24+'px');
      });
    },{passive:true});
    this.section.addEventListener('pointerleave',()=>{
      this.field.style.setProperty('--parallax-x','0px');this.field.style.setProperty('--parallax-y','0px');
    });
    // Clicking a link or button never triggers a distracting effect.
    this.section.addEventListener('pointerdown',event=>{
      if(!event.target.closest('a,button'))start();
    },{passive:true});
  }
  burst(){
    const now=performance.now();
    if(now-this.lastBurst<2300 && this.lastBurst!==0)return;
    this.lastBurst=now;clearTimeout(this.timer);this.field.classList.remove('is-storm');
    requestAnimationFrame(()=>{this.field.classList.add('is-storm');this.timer=setTimeout(()=>this.field.classList.remove('is-storm'),2500);});
  }
}
