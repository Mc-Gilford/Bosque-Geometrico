# Bosque Geométrico — rediseño conceptual
Demo no oficial realizada para la propuesta comercial de McGilford Studio. Sitio original intacto.

## Estructura
- index.html: secciones semánticas: inicio, reservas, cabanas, experiencias, masajes, pet-friendly y visita; los dos servicios comparten ServicePanel.
- css/main.css: tokens de marca, layout, clases reutilizables (container, section, btn, reveal, cards) y temas forest/sage/night (crema disponible como alternativa).
- js/content.js: datos locales, repositorio y proveedor opcional de Contentstack.
- js/components.js: componentes sin dependencias ZoneCard, ZoneCatalog, ServicePanel, enlaces, renderCollection.
- js/booking.js: calendario nativo de llegada/salida con validación, cálculo de noches y envío GET a Cloudbeds.
- js/icons.js: iconos vectoriales locales con viewBox consistente, reutilizados en elementos, servicios y acciones.
- js/slider.js: galería/carrusel reutilizable con rotación automática opcional, pausa, flechas, indicadores, teclado y gestos táctiles.
- js/motion.js: controladores reutilizables de revelado, partículas/estrellas y navegación.
- js/main.js: inicialización.
- cms/contentstack.example.mjs: ejemplo de integración server-side, no activa.

## Ejecutar
Desde la raíz: python3 -m http.server 8080
Abrir http://localhost:8080. En GitHub Pages publica el contenido de este ZIP como raíz; todas las rutas de assets son relativas. No se necesita npm ni frameworks.

## Contentstack
El modo predeterminado es local. Crea un tipo de contenido bosque_home con hero (group), hero_slides (grupo repetible image/alt/caption), facts (lista de textos), zones (grupo repetible con id/name/meaning/symbol/image/alt/description/cabins/detail/gallery [grupo repetible image/alt/caption]), experiences (grupo repetible con symbol/icon/title/description/url), night_gallery (grupo repetible image/alt/caption), service_panels (grupo repetible con id masajes/pet-friendly, kicker/title/description/highlights/cta/url/gallery), visit_links (grupo repetible title/icon/url), booking_url (enlace o texto a tarifas), booking_engine_url (enlace HTTPS oficial de Cloudbeds). Configura la API de tu backend con el ejemplo cms/contentstack.example.mjs; agrega las credenciales exclusivamente al entorno del servidor. Ajusta los UID de campos y formas de enlaces/activos a tu modelo. Cambia useContentstack a true y el contentEndpoint en content.js. Para GitHub Pages, usa un endpoint HTTPS externo con CORS configurado. Si el CMS falla, se usa el contenido local. El ejemplo no está conectado a una cuenta ni probado con credenciales reales.

## Activos y referencias
Paleta derivada del sitio de referencia: #101611, #1b251c, #394239, #aeb6aa, #f4efe5, #f7f3ea, #c79a65. Tema nocturno original #07162b. La variante forest/sage conserva los verdes de marca; los temas de elemento se aplican mediante data-element y variables CSS (Agua azul, Fuego rojo cálido, Tierra arena), sin duplicar componentes. Las fotografías de las zonas, acceso, vista aérea y el wordmark provienen del sitio https://bosquegeometrico.com/ y se usan únicamente como referencia para esta maqueta privada; solicitar autorización del titular para publicar las imágenes o sustituirlas. La fotografía del atardecer también proviene del sitio oficial. Las galerías contienen fotografías reales de los alojamientos, organizadas por zona. Las galerías de experiencias, masajes y mascotas muestran una selección representativa de fotografías del sitio oficial. Las estrellas son un efecto visual de la propuesta. El formulario de fechas envía checkin, checkout, currency y widget_source al enlace oficial de Cloudbeds proporcionado para esta propuesta. Cloudbeds controla el inventario, precios, restricciones, selección de huéspedes, confirmación y pagos; la demo no crea ni guarda reservaciones. Verificar el flujo externo con el cliente antes de entregar producción. No se inventan reseñas ni tarifas.

Animación inspirada en el portafolio de McGilford Studio: aparición por scroll, partículas, transiciones, carrusel de portada y tormenta de estrellas en la sección nocturna; respeta prefers-reduced-motion.
