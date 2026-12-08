/**
 * Fotos de src/assets/img/galeria que usa el sitio.
 * Los archivos se nombran <tipo>_NN.jpeg (alberca_01, jacuzzi_03, limpieza_02, cuarto-maquinas_01…)
 * y su id es el nombre sin extensión.
 * Para usar una foto más: impórtala aquí, agrégala al mapa y pídela con photo('<id>').
 * Se importan una por una (y no toda la carpeta) para que al publicar solo viajen las que se usan.
 */
import agua from '../assets/img/agua.webp';
import jacuzzi02 from '../assets/img/galeria/jacuzzi_02.jpeg';
import alberca07 from '../assets/img/galeria/alberca_07.jpeg';
import jacuzzi04 from '../assets/img/galeria/jacuzzi_04.jpeg';
import alberca20 from '../assets/img/galeria/alberca_20.jpeg';
import limpieza02 from '../assets/img/galeria/limpieza_02.jpeg';
import alberca19 from '../assets/img/galeria/alberca_19.jpeg';
import alberca23 from '../assets/img/galeria/alberca_23.jpeg';
import limpieza03 from '../assets/img/galeria/limpieza_03.jpeg';
import alberca25 from '../assets/img/galeria/alberca_25.jpeg';
import alberca26 from '../assets/img/galeria/alberca_26.jpeg';
import jacuzzi06 from '../assets/img/galeria/jacuzzi_06.jpeg';
import alberca37 from '../assets/img/galeria/alberca_37.jpeg';
import cuartoMaquinas03 from '../assets/img/galeria/cuarto-maquinas_03.jpeg';
import alberca02 from '../assets/img/galeria/alberca_02.jpeg';
import alberca04 from '../assets/img/galeria/alberca_04.jpeg';
import alberca11 from '../assets/img/galeria/alberca_11.jpeg';
import alberca15 from '../assets/img/galeria/alberca_15.jpeg';
import alberca27 from '../assets/img/galeria/alberca_27.jpeg';
import alberca31 from '../assets/img/galeria/alberca_31.jpeg';
import alberca32 from '../assets/img/galeria/alberca_32.jpeg';
import jacuzzi07 from '../assets/img/galeria/jacuzzi_07.jpeg';
import jacuzzi08 from '../assets/img/galeria/jacuzzi_08.jpeg';
import destacada from '../assets/img/galeria/destacada.jpeg';

const photos: Record<string, ImageMetadata> = {
  'jacuzzi_02': jacuzzi02, // jacuzzi exterior con deck gris
  'alberca_07': alberca07, // alberca techada de agua clara
  'jacuzzi_04': jacuzzi04, // jacuzzi con muro de piedra
  'alberca_20': alberca20, // alberca de borde infinito, mosaico azul
  'limpieza_02': limpieza02, // limpieza de alberca techada
  'alberca_19': alberca19, // alberca iluminada de noche
  'alberca_23': alberca23, // alberca al pie de un edificio
  'limpieza_03': limpieza03, // limpieza de alberca techada (otra toma)
  'alberca_25': alberca25, // alberca en jardín de casa blanca
  'alberca_26': alberca26, // alberca techada con ventanales
  'jacuzzi_06': jacuzzi06, // jacuzzi exterior en conjunto residencial
  'alberca_37': alberca37, // alberca residencial junto a jardín
  'cuarto-maquinas_03': cuartoMaquinas03, // cuarto de máquinas
  'alberca_02': alberca02, // alberca residencial con muro gris
  'alberca_04': alberca04, // alberca en jardín con pasto
  'alberca_11': alberca11, // alberca azul recién terminada
  'alberca_15': alberca15, // alberca residencial con escalones
  'alberca_27': alberca27, // alberca techada con mosaico azul
  'alberca_31': alberca31, // alberca techada con mosaico a rayas
  'alberca_32': alberca32, // alberca en jardín de casa
  'jacuzzi_07': jacuzzi07, // jacuzzi exterior con camastros
  'jacuzzi_08': jacuzzi08, // jacuzzi interior
  'destacada': destacada, // foto vertical: alberca de mosaico negro con estrellas y escudo, junto a un muro verde
};

/**
 * Valor CSS de la foto de agua que se ve dentro del texto con la clase .water-text (global.css).
 * src/assets/img/agua.webp es un recorte del agua de la foto 'alberca_10' (alberca de borde
 * infinito), con el contraste de las ondas realzado y pasado a tonos de azul de la marca para que
 * se note dentro del texto y se lea sobre blanco.
 * Uso: style={`--water: ${waterTexture()}`}
 */
export function waterTexture(): string {
  return `url("${agua.src}")`;
}

export function photo(id: string): ImageMetadata {
  const image = photos[id];
  if (!image) throw new Error(`La foto de galería "${id}" no está registrada en src/lib/gallery.ts`);
  return image;
}

/**
 * Antes y después de un mantenimiento (src/assets/img/antes-despues). Lo usa el comparador
 * BeforeAfter en /servicios (bloque Mantenimiento) y en Proyectos de la portada.
 * Las dos fotos no se tomaron desde el mismo punto: cada una lleva su encuadre para que la
 * alberca coincida al deslizar. Si se cambian las fotos, reajustar beforeStyle y afterStyle.
 */
import antes from '../assets/img/antes-despues/antes.jpeg';
import despues from '../assets/img/antes-despues/despues.jpeg';

export const mantenimientoAntesDespues = {
  before: antes,
  after: despues,
  beforeAlt: 'Antes del mantenimiento: alberca residencial con hojas en el fondo y en la superficie',
  afterAlt: 'Después del mantenimiento: la misma alberca con el fondo limpio y el agua transparente',
  // Las dos se amplían igual (10 %) para poder moverlas en sentidos opuestos sin dejar bordes vacíos
  beforeStyle: 'object-position: 50% 50%; transform: scale(1.1) translateX(3.2%)',
  afterStyle: 'object-position: 50% 37%; transform: scale(1.1) translateX(-3.2%)',
};
