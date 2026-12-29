/** Small local outline icon set. No icon font, network, or text-glyph alignment. */
const shapes=Object.freeze({
  diamond:'M12 3 21 12 12 21 3 12Z',
  triangle:'M12 3 22 21H2Z',
  square:'M4 4H20V20H4Z',
  heart:'M12 20.5 4.5 13A4.7 4.7 0 0 1 12 7.5 4.7 4.7 0 0 1 19.5 13Z',
  utensils:'M4 3v7a3 3 0 0 0 6 0V3M7 3v18M19 3c-3 0-5 4-5 8v2h5m0-10v18',
  sparkles:'M12 2 14.7 8.5 21 11l-6.3 2.5L12 20l-2.7-6.5L3 11l6.3-2.5L12 2ZM20 2v4m-2-2h4M4 17v4m-2-2h4',
  spa:'M12 19c-2-4-3-7 0-13 3 6 2 9 0 13ZM12 19C4 19 2 13 2 8c5 1 8 4 10 11Zm0 0c8 0 10-6 10-11-5 1-8 4-10 11Z',
  paw:'M12 12c-3 0-4 3-6 5-2 3 1 5 4 3l2-1 2 1c3 2 6 0 4-3-2-2-3-5-6-5ZM5 11a2 3 0 1 0 0-6 2 3 0 1 0 0 6Zm7-2a2 3 0 1 0 0-6 2 3 0 1 0 0 6Zm7 2a2 3 0 1 0 0-6 2 3 0 1 0 0 6Z',
  person:'M12 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8ZM4 21v-2a8 8 0 0 1 16 0v2',
  waves:'M2 7c2 0 3 2 5 2s3-2 5-2 3 2 5 2 3-2 5-2M2 12c2 0 3 2 5 2s3-2 5-2 3 2 5 2 3-2 5-2M2 17c2 0 3 2 5 2s3-2 5-2 3 2 5 2 3-2 5-2',
  cabin:'M3 11 12 3l9 8M5 10v11h14V10M10 21v-6h4v6',
  help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9 9a3 3 0 1 1 5 2.2c-1.4 1-2 1.6-2 3M12 18h.01',
  map:'M3 6 9 3l6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15',
  gallery:'M3 5h18v14H3ZM3 16l6-6 4 4 3-3 5 5M16.5 9a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1Z',
  calendar:'M4 5h16v16H4ZM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
  pin:'M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13Zm0-10a3 3 0 1 0 0-6 3 3 0 1 0 0 6Z',
  leaf:'M20 3c1 9-3 16-10 16-4 0-6-3-6-6 0-7 7-9 16-10ZM4 21 16 9'
});
export function icon(name,className=''){
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');
  svg.setAttribute('stroke-width','1.65');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
  svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
  svg.setAttribute('class','icon'+(className?' '+className:''));
  const path=document.createElementNS(ns,'path');
  path.setAttribute('d',Object.hasOwn(shapes,name)?shapes[name]:shapes.leaf);
  svg.append(path);return svg;
}
