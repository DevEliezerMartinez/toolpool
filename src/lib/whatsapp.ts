/** Número de WhatsApp de ToolPool: 52 (México) + 10 dígitos. */
export const WHATSAPP_NUMBER = '+525539816599';

export const PHONE_DISPLAY = '55 3981 6599';

/** Enlace para llamar (mismo número que WhatsApp). */
export const PHONE_TEL = `tel:+${WHATSAPP_NUMBER}`;

/** Correo público de contacto. (El aviso de privacidad usa gerencia@, que es el del responsable.) */
export const EMAIL = 'contacto@toolpool.mx';

/** Horario de atención. Si cambia, actualizar también OPENING_HOURS en src/lib/seo.ts. */
export const HOURS = 'Lunes a viernes, 9:00 a 18:00';

/** Tienda de ToolPool en Mercado Libre. */
export const MERCADO_LIBRE_URL = 'https://listado.mercadolibre.com.mx/_CustId_2530901467';

/**
 * Enlace a WhatsApp con mensaje prellenado.
 * Cada botón del sitio manda un mensaje distinto para saber de qué sección llegó el chat.
 */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
