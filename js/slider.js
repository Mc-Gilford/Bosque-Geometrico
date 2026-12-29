import {safeURL} from './content.js';

/**
 * Slider component used by hero and zone galleries. A single implementation
 * handles keyboard, buttons, touch gestures, caption, dots & optional autoplay.
 * The stage and controls can be separated for the hero layout.
 */
export class Slider {
  constructor(stage, {slides=[], controls=null, name='Galería', autoplay=false, interval=6500, mode='gallery'}={}) {
    this.stage=stage; this.slides=slides; this.controls=controls; this.name=name;
    this.autoplay=autoplay; this.interval=interval; this.mode=mode;
    this.index=0; this.timer=null; this.pausedByUser=false;
    this.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.pauseReasons=new Set();
  }
  el(tag,className='',text=''){
    const node=document.createElement(tag); if(className)node.className=className;
    if(text)node.textContent=text;return node;
  }
  button(label, visible, cls, action) {
    const button=this.el('button',cls,visible);button.type='button';button.setAttribute('aria-label',label);
    button.addEventListener('click',action);return button;
  }
  mount(){
    if(!this.stage || !this.slides.length)return;
    this.stage.classList.add('slider',`slider--${this.mode}`);
    this.stage.setAttribute('role','region');this.stage.setAttribute('aria-roledescription','carrusel');this.stage.setAttribute('aria-label',this.name);
    const track=this.el('div','slider__track');
    this.frames=this.slides.map((slide,i)=>{
      const frame=this.el('figure','slider__frame');
      frame.setAttribute('aria-hidden',i?'true':'false');
      const img=this.el('img');img.src=safeURL(slide.image,'./assets/aerial.jpg');img.alt=slide.alt;
      img.decoding='async';img.loading=i===0&&this.mode==='hero'?'eager':'lazy';
      if(i===0&&this.mode==='hero')img.fetchPriority='high';
      frame.append(img);track.append(frame);
      return frame;
    });
    this.stage.replaceChildren(track);
    this.controls=this.controls??this.el('div','slider__controls');
    this.controls.classList.add('slider-controls',`slider-controls--${this.mode}`);
    this.caption=this.el('p','slider-caption');this.caption.setAttribute('aria-live',this.autoplay?'off':'polite');
    this.counter=this.el('span','slider-counter');
    const prev=this.button('Fotografía anterior','‹','slider-nav',()=>this.navigate(-1));
    const next=this.button('Siguiente fotografía','›','slider-nav',()=>this.navigate(1));
    const dots=this.el('div','slider-dots');
    this.dots=this.slides.map((slide,i)=>{
      const dot=this.button(`Mostrar fotografía ${i+1}: ${slide.caption}`,'','slider-dot',()=>this.go(i,true));
      dots.append(dot);return dot;
    });
    const line=this.el('div','slider-control-line');line.append(prev,dots,next);
    if(this.autoplay&&!this.reduced){
      this.playButton=this.button('Pausar reproducción automática','❚❚','slider-nav slider-pause',()=>{
        this.pausedByUser=!this.pausedByUser;
        this.playButton.textContent=this.pausedByUser?'▶':'❚❚';
        this.playButton.setAttribute('aria-label',this.pausedByUser?'Reanudar reproducción automática':'Pausar reproducción automática');
        this.restart();
      });line.append(this.playButton);
    }
    const meta=this.el('div','slider-meta');meta.append(this.caption,this.counter);
    this.controls.replaceChildren(meta,line);
    if(!this.controls.isConnected)this.stage.append(this.controls);
    for(const target of new Set([this.stage,this.controls])){
      target.addEventListener('keydown',event=>{
        if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();this.navigate(event.key==='ArrowLeft'?-1:1);}
      });
      if(this.autoplay) {
        target.addEventListener('mouseenter',()=>this.pause('hover'));
        target.addEventListener('mouseleave',()=>this.resume('hover'));
        target.addEventListener('focusin',()=>this.pause('focus'));
        target.addEventListener('focusout',e=>{if(!this.stage.contains(e.relatedTarget)&&!this.controls.contains(e.relatedTarget))this.resume('focus');});
      }
    }
    let start=null;
    this.stage.addEventListener('touchstart',e=>{if(e.touches.length===1)start={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
    this.stage.addEventListener('touchend',e=>{if(!start)return;const x=e.changedTouches[0].clientX-start.x,y=e.changedTouches[0].clientY-start.y;start=null;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4)this.navigate(x>0?-1:1);},{passive:true});
    this.stage.addEventListener('touchcancel',()=>{start=null;},{passive:true});
    if(this.autoplay){
      document.addEventListener('visibilitychange',()=>document.hidden?this.pause('hidden'):this.resume('hidden'));
      if('IntersectionObserver' in window){
        this.observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting?this.resume('offscreen'):this.pause('offscreen')),{threshold:.08});this.observer.observe(this.stage);
      }
    }
    this.go(0);return this;
  }
  pause(reason){this.pauseReasons.add(reason);this.restart();}
  resume(reason){this.pauseReasons.delete(reason);this.restart();}
  restart(){
    clearTimeout(this.timer);this.timer=null;
    if(!this.autoplay||this.reduced||this.pausedByUser||this.pauseReasons.size||this.slides.length<2)return;
    this.timer=setTimeout(()=>this.go(this.index+1),this.interval);
  }
  navigate(step){this.go(this.index+step,true);}
  go(index,manual=false){
    if(!this.frames?.length)return;
    this.index=(index+this.slides.length)%this.slides.length;
    this.frames.forEach((frame,i)=>{frame.classList.toggle('is-current',i===this.index);frame.setAttribute('aria-hidden',i===this.index?'false':'true');});
    this.dots.forEach((dot,i)=>{dot.classList.toggle('is-current',i===this.index);if(i===this.index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
    this.caption.textContent=this.slides[this.index].caption;this.counter.textContent=`${this.index+1} / ${this.slides.length}`;
    if(manual&&this.autoplay){this.caption.setAttribute('aria-live','polite');}
    else if(this.autoplay)this.caption.setAttribute('aria-live','off');
    this.restart();
  }
}
