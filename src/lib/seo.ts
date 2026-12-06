/**
 * Datos estructurados (Schema.org, JSON-LD) del negocio. Los inserta BaseLayout.astro en todas las páginas
 * para que Google entienda quién es ToolPool, dónde trabaja, cómo contactarla y sus redes.
 *
 * No se publica la calle: el domicilio del aviso de privacidad puede ser particular.
 * Validar en https://search.google.com/test/rich-results después de publicar.
 */
import { WHATSAPP_NUMBER, EMAIL } from './whatsapp';
import { socialLinks } from './social';

/** Horario para Google. Debe coincidir con HOURS en src/lib/whatsapp.ts. */
const OPENING_HOURS = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  opens: '09:00',
  closes: '18:00',
};

interface Options {
  /** URL absoluta del sitio (Astro.site) */
  site: URL;
  /** URL absoluta del logo */
  logo: string;
  /** URL absoluta de una foto representativa */
  image: string;
}

export function businessJsonLd({ site, logo, image }: Options): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': new URL('/#negocio', site).href,
    name: 'ToolPool',
    slogan: 'Tu proyecto, nuestro compromiso.',
    description:
      'Construcción, mantenimiento, rehabilitación, equipamiento y tratamiento del agua para albercas y jacuzzis residenciales y comerciales.',
    url: site.href,
    logo,
    image,
    telephone: `+${WHATSAPP_NUMBER}`,
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ciudad de México',
      addressCountry: 'MX',
    },
    areaServed: [
      { '@type': 'City', name: 'Ciudad de México' },
      { '@type': 'Place', name: 'Zona Metropolitana del Valle de México' },
      { '@type': 'Country', name: 'México' },
    ],
    openingHoursSpecification: [OPENING_HOURS],
    sameAs: socialLinks.map((s) => s.url),
  };

  // "<" escapado para que ningún texto pueda cerrar la etiqueta <script>
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
