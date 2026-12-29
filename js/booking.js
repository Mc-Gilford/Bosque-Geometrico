/** Calendar and reservation adapter. Cloudbeds owns availability, rates, guest details and payment. */
export const DEFAULT_BOOKING_ENGINE_URL='https://us2.cloudbeds.com/es/reservation/1LOu0c/guests';
const PROPERTY_TIMEZONE='America/Mexico_City';
const DAY_MS=86400000;

/** Accept only HTTPS Cloudbeds reservation pages; discard any stale dates/tracking. */
export function normalizeBookingEngineURL(value){
  try {
    const url=new URL(value);
    if(url.protocol!=='https:' || !['us2.cloudbeds.com','hotels.cloudbeds.com'].includes(url.hostname) ||
      url.username || url.password || url.port ||
      !/^\/(?:[a-z]{2}\/)?reservation\/[A-Za-z0-9]+(?:\/guests)?\/?$/.test(url.pathname)) {
      return DEFAULT_BOOKING_ENGINE_URL;
    }
    url.search='';url.hash='';return url.href;
  }catch{return DEFAULT_BOOKING_ENGINE_URL;}
}
export function hotelToday(now=new Date()){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{
    timeZone:PROPERTY_TIMEZONE,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(now).map(({type,value})=>[type,value]));
  return [parts.year,parts.month,parts.day].join('-');
}
function dateNumber(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return NaN;
  const timestamp=Date.parse(value+'T00:00:00Z');
  if(!Number.isFinite(timestamp)||new Date(timestamp).toISOString().slice(0,10)!==value)return NaN;
  return timestamp;
}
export function addDays(value,amount){
  const time=dateNumber(value);
  return Number.isFinite(time)?new Date(time+amount*DAY_MS).toISOString().slice(0,10):'';
}
export function countNights(checkin,checkout){
  const difference=(dateNumber(checkout)-dateNumber(checkin))/DAY_MS;
  return Number.isInteger(difference)&&difference>0?difference:0;
}
export function validDates(checkin,checkout,today=hotelToday()){
  return Number.isFinite(dateNumber(checkin))&&checkin>=today&&countNights(checkin,checkout)>0;
}

export class BookingCalendar{
  constructor(form,url){
    this.form=form;
    this.arrival=form.querySelector('[name="checkin"]');
    this.departure=form.querySelector('[name="checkout"]');
    this.status=form.querySelector('[data-booking-status]');
    this.url=normalizeBookingEngineURL(url);
  }
  mount(){
    const today=hotelToday();
    this.form.action=this.url;
    this.arrival.min=today;
    this.arrival.value=today;
    this.departure.value=addDays(today,1);
    this.sync(true);
    this.arrival.addEventListener('change',()=>this.sync(true));
    this.departure.addEventListener('change',()=>this.sync(false));
    this.form.addEventListener('submit',event=>{
      this.sync(false);
      if(!validDates(this.arrival.value,this.departure.value)){
        event.preventDefault();
        this.form.reportValidity();
      }
      // Native GET form passes ISO dates and currency directly to the official engine.
    });
  }
  sync(adjustDeparture){
    const today=hotelToday();
    const arrival=this.arrival.value;
    this.arrival.min=today;
    this.arrival.setCustomValidity(arrival&&arrival<today?'Elige una fecha de llegada a partir de hoy.':'');
    this.departure.min=addDays(arrival||today,1);
    if(adjustDeparture&&arrival&&arrival>=today&&(!this.departure.value||this.departure.value<this.departure.min)){
      this.departure.value=this.departure.min;
    }
    const departure=this.departure.value;
    const nights=countNights(arrival,departure);
    this.departure.setCustomValidity(departure&&arrival&&!nights?'La salida debe ser después de la llegada.':'');
    const valid=validDates(arrival,departure,today);
    this.status.textContent=valid?`${nights} ${nights===1?'noche':'noches'} de estancia`:'Selecciona fechas válidas de llegada y salida.';
  }
}
