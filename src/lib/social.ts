/**
 * Redes sociales de ToolPool. Las usan el pie de página y la página /gracias.
 * icon: nombre del ícono de simple-icons (astro-icon).
 * pitch: qué encuentra la persona en esa red (se muestra en /gracias).
 */
export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  handle: string;
  pitch: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61595525404876',
    icon: 'simple-icons:facebook',
    handle: 'ToolPool',
    pitch: 'Novedades, consejos de cuidado y avisos.',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/toolpoolmx/',
    icon: 'simple-icons:instagram',
    handle: '@toolpoolmx',
    pitch: 'Fotos de albercas y jacuzzis en los que hemos trabajado.',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@toolpool.mx',
    icon: 'simple-icons:tiktok',
    handle: '@toolpool.mx',
    pitch: 'Videos cortos del día a día en obra y mantenimiento.',
  },
];
