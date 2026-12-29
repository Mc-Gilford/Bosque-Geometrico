/**
 * Optional Node/serverless example. This file is NOT deployed to the static site.
 * Connect it to GET /api/content/bosque-home in your backend/serverless runtime.
 * Configure a Contentstack delivery token, API key, environment, Content Type
 * UID and Entry UID. Do not place those credentials into the browser bundle.
 * Content Type "bosque_home" should mirror the shape defined in content.js.
 * Your CMS field mapping can be adjusted independently from UI components.
 */
export async function getBosqueHome(env = process.env) {
  const {CONTENTSTACK_API_KEY,CONTENTSTACK_DELIVERY_TOKEN,CONTENTSTACK_ENVIRONMENT,
    CONTENTSTACK_CONTENT_TYPE='bosque_home',CONTENTSTACK_ENTRY_UID,
    CONTENTSTACK_CDA_HOST='https://cdn.contentstack.io'} = env;
  if (![CONTENTSTACK_API_KEY,CONTENTSTACK_DELIVERY_TOKEN,CONTENTSTACK_ENVIRONMENT,CONTENTSTACK_ENTRY_UID].every(Boolean)) {
    throw new Error('Contentstack configuration missing');
  }
  const url = new URL('/v3/content_types/'+encodeURIComponent(CONTENTSTACK_CONTENT_TYPE)+'/entries/'+encodeURIComponent(CONTENTSTACK_ENTRY_UID),CONTENTSTACK_CDA_HOST);
  url.searchParams.set('environment',CONTENTSTACK_ENVIRONMENT);
  const response = await fetch(url,{headers:{api_key:CONTENTSTACK_API_KEY,access_token:CONTENTSTACK_DELIVERY_TOKEN,Accept:'application/json'}});
  if(!response.ok)throw new Error('CMS delivery error '+response.status);
  const {entry}=await response.json();
  // Adjust these mappings for the real Content Type's field UIDs.
  return {
    hero:entry.hero,
    heroSlides:entry.hero_slides?.map(slide=>({...slide,image:slide.image?.url??slide.image})),
    facts:entry.facts,
    zones:entry.zones?.map(zone=>({...zone,image:zone.image?.url??zone.image,gallery:zone.gallery?.map(slide=>({...slide,image:slide.image?.url??slide.image}))})),
    experiences:entry.experiences,
    nightGallery:entry.night_gallery?.map(slide=>({...slide,image:slide.image?.url??slide.image})),
    servicePanels:entry.service_panels?.map(panel=>({...panel,gallery:panel.gallery?.map(slide=>({...slide,image:slide.image?.url??slide.image}))})),
    visitLinks:entry.visit_links, bookingUrl:entry.booking_url, bookingEngineUrl:entry.booking_engine_url
  };
}
// Express example (configure a real server before uncommenting):
// app.get('/api/content/bosque-home', async (req,res) => {
//   try { res.set('Cache-Control','public,max-age=120').json(await getBosqueHome()); }
//   catch { res.status(503).json({error:'Content temporarily unavailable'}); }
// });
