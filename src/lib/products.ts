/**
 * Productos que se muestran en la portada (featured) y en /productos (todos).
 * Imágenes en src/assets/img/productos.
 * url: enlace a la publicación en Mercado Libre, sin parámetros (hasta el MLMU…, sin "?" ni "#").
 * Si url está vacío, el producto lleva a WhatsApp con un mensaje que nombra el producto.
 * Descripciones: una línea de para qué sirve, sin precios ni existencias (cambian en Mercado Libre).
 */
import { whatsappUrl } from './whatsapp';
import motobomba from '../assets/img/productos/motobomba.webp';
import clorador90 from '../assets/img/productos/clorador-90.webp';
import filtroCarvin from '../assets/img/productos/filtro_carvin.webp';
import cascada from '../assets/img/productos/cascada.webp';
import clorador110 from '../assets/img/productos/clorador-110.webp';
import cloradorAutomatico from '../assets/img/productos/clorador_automatico.webp';
import burbujeador from '../assets/img/productos/burbujeador.webp';
import cartucho from '../assets/img/productos/cartucho.webp';
import pasamanos from '../assets/img/productos/pasamanos.webp';
import empaques from '../assets/img/productos/empaques.webp';
import timer from '../assets/img/productos/timer.webp';
import sellador from '../assets/img/productos/sellador.webp';
import kit from '../assets/img/productos/kit.webp';

export interface Product {
  name: string;
  image: ImageMetadata;
  alt: string;
  description: string;
  /** Publicación en Mercado Libre, sin parámetros. Vacío → lleva a WhatsApp. */
  url?: string;
  /** true: también se muestra en la portada */
  featured?: boolean;
}

export const products: Product[] = [
  {
    name: 'Motobomba Watex Relax II 1 HP',
    image: motobomba,
    alt: 'Motobomba Watex Relax II de 1 HP',
    description: 'Bomba de 1 HP para recircular y filtrar el agua de tu alberca. Modelo S10REII.',
    url: 'https://www.mercadolibre.com.mx/motobomba-watex-relax-ii-1-hp-s10reii/up/MLMU6096258866',
    featured: true,
  },
  {
    name: 'Clorador Salino Inter Water SCU-90',
    image: clorador90,
    alt: 'Clorador salino Inter Water SCU-90',
    description: 'Genera cloro a partir de sal para mantener el agua desinfectada sin agregar cloro a mano.',
    url: 'https://www.mercadolibre.com.mx/clorador-salino-inter-water-scu-90-para-piscinas/up/MLMU6096490018',
    featured: true,
  },
  {
    name: 'Filtro Carvin Laser 225',
    image: filtroCarvin,
    alt: 'Filtro de arena Carvin Laser 225',
    description: 'Filtro para alberca que retiene la suciedad y deja el agua cristalina. Modelo L225C-7.',
    url: 'https://www.mercadolibre.com.mx/filtro-carvin-laser-225-l225c-7-para-piscinas/up/MLMU6037462349',
    featured: true,
  },
  {
    name: 'Cascada Watex W-24"',
    image: cascada,
    alt: 'Cascada Watex de 24 pulgadas con labio blanco',
    description: 'Cascada decorativa de 24 pulgadas con labio blanco para darle una caída de agua a tu alberca.',
    url: 'https://www.mercadolibre.com.mx/cascada-watex-w-24-pulgadas-con-labio-blanco/up/MLMU6037494543',
    featured: true,
  },
  {
    name: 'Clorador Salino Inter Water SCU-110',
    image: clorador110,
    alt: 'Clorador salino Inter Water SCU-110',
    description: 'Clorador salino de mayor capacidad para albercas grandes. Genera cloro a partir de sal.',
    url: 'https://www.mercadolibre.com.mx/clorador-salino-inter-water-scu-110-para-piscinas/up/MLMU6037699077',
  },
  {
    name: 'Clorador Automático Hayward CL100',
    image: cloradorAutomatico,
    alt: 'Clorador automático Hayward CL100',
    description: 'Dosifica pastillas de cloro de forma continua conectado a la línea de tu alberca.',
    url: 'https://www.mercadolibre.com.mx/clorador-automatico-hayward-cl100/up/MLMU6096231606',
  },
  {
    name: 'Burbujeador Hayward ColorLogic',
    image: burbujeador,
    alt: 'Burbujeador Hayward ColorLogic WFB100',
    description: 'Burbujeador con iluminación de colores para darle efecto a tu alberca. Modelo WFB100.',
    url: 'https://www.mercadolibre.com.mx/burbujeador-hayward-wfb100-colorlogic/up/MLMU6096295196',
  },
  {
    name: 'Cartucho Hurón CH50',
    image: cartucho,
    alt: 'Cartucho de repuesto Hurón CH50',
    description: 'Cartucho de repuesto para filtros de cartucho Hurón.',
    url: 'https://www.mercadolibre.com.mx/cartucho-de-repuesto-huron-ch50-para-filtros/up/MLMU6096779956',
  },
  {
    name: 'Pasamanos IWPC60',
    image: pasamanos,
    alt: 'Pasamanos de acero inoxidable IWPC60',
    description: 'Pasamanos de acero inoxidable de 60 cm con 2 curvas para entrar y salir con seguridad.',
    url: 'https://www.mercadolibre.com.mx/pasamanos-iwpc60-60-2-curvas-acero-inox/up/MLMU6096846476',
  },
  {
    name: 'Kit De Empaques',
    image: empaques,
    alt: 'Kit de empaques para filtro de alberca',
    description: 'Juego de empaques de repuesto Super Pro (Aladdin), modelo GO-KIT32-9.',
    url: '', // TODO: enlace a la publicación
  },
  {
    name: 'Timer Mecánico',
    image: timer,
    alt: 'Timer mecánico para alberca',
    description: 'Programa el encendido y apagado de los equipos de tu alberca. Marca Panda, voltaje dual 110 V / 220 V.',
    url: '', // TODO: enlace a la publicación
  },
  {
    name: 'Sellador Pool Putty',
    image: sellador,
    alt: 'Sellador Pool Putty',
    description: 'Masilla epóxica de dos componentes para reparar grietas y fisuras. Atlas Epoxybond.',
    url: '', // TODO: enlace a la publicación
  },
  {
    name: 'Kit Analizador de Cloro y PH',
    image: kit,
    alt: 'Kit analizador de cloro y pH',
    description: 'Mide el cloro y el pH del agua con reactivos líquidos y una escala de color. Incluye estuche.',
    url: '', // TODO: enlace a la publicación
  },
];

/** Sin publicación en Mercado Libre: el producto se pide por WhatsApp con su nombre en el mensaje. */
export function productUrl(product: Product): string {
  return product.url || whatsappUrl(`Hola, visité la página y me interesa el producto ${product.name}.`);
}
