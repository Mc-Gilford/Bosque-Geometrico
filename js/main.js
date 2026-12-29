import {ContentRepository} from './content.js';
import {applyContent} from './components.js';
import {BookingCalendar} from './booking.js';
import {RevealController,ParticleField,NavigationController,StarStorm} from './motion.js';

// Single entry point; UI classes do not need to know where their data comes from.
async function init(){
  new ParticleField(document.querySelector('[data-particles]'),{count:24,kind:'particle'}).init();
  new ParticleField(document.querySelector('[data-stars]'),{count:230,kind:'star'}).init();
  new StarStorm(document.getElementById('experiencias'),document.querySelector('[data-stars]')).init();
  const content=await new ContentRepository().getHome();
  applyContent(content);
  new BookingCalendar(document.getElementById('booking-form'),content.bookingEngineUrl).mount();
  new NavigationController(document.getElementById('header')).init();
  new RevealController().init();
}
init().catch(error=>console.error('No se pudo inicializar la página',error));
