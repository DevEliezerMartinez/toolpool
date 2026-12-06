/**
 * CRM de solicitudes ToolPool — recibe los envíos del formulario del sitio y los guarda en la hoja.
 * Instrucciones de publicación: ver README.md en esta carpeta.
 *
 * El formulario (src/components/ui/ContactForm.astro) manda: id (del envío), nombre, whatsapp,
 * tipo, producto, mensaje, pagina y empresa (campo trampa).
 *
 * El script busca cada columna por su encabezado en la fila 1 (no por su posición), así que se
 * pueden mover columnas o agregar otras sin romperlo. Encabezados que usa:
 * Folio | Fecha y hora | Nombre | WhatsApp | Tipo | Producto | Mensaje | Página de origen |
 * Estatus | Primer contacto | Días para responder | Próximo seguimiento | Notas
 * Primer contacto, Próximo seguimiento y Notas se llenan a mano.
 *
 * Listas desplegables: si una columna tiene una lista (validación de datos) y el valor que llega
 * no está en ella, esa celda se deja vacía y el valor se anota en Notas. Así el envío nunca falla
 * por eso. Para evitarlo, agrega a la lista los valores del formulario (ver README.md).
 */

// Sin token: la URL del script es pública (va en el código de la página), así que un token no
// protegería nada. El campo trampa y las validaciones frenan el spam básico.
const HOJA = 'Solicitudes';
const PREFIJO_FOLIO = 'TP-';

// Hoja de cálculo donde se guardan las solicitudes (lo que va entre /d/ y /edit en su URL).
// configurar() la guarda en las propiedades del script.
const ID_HOJA_DE_CALCULO = '1hGQ5cCSqvSCJsy-OKLCLMOmLCGFswq1bSauozflhieU';

const ENCABEZADOS = [
  'Folio', 'Fecha y hora', 'Nombre', 'WhatsApp', 'Tipo', 'Producto', 'Mensaje',
  'Página de origen', 'Estatus', 'Primer contacto', 'Días para responder',
  'Próximo seguimiento', 'Notas',
];

/**
 * Ejecútala una vez desde el editor (elige "configurar" arriba y da clic en Ejecutar).
 * Vincula la hoja (o crea una nueva si ID_HOJA_DE_CALCULO está vacío), crea la pestaña
 * Solicitudes con sus encabezados si no existe y muestra la URL de la hoja en el registro.
 */
function configurar() {
  const libro = ID_HOJA_DE_CALCULO
    ? SpreadsheetApp.openById(ID_HOJA_DE_CALCULO)
    : SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create('CRM ToolPool');
  PropertiesService.getScriptProperties().setProperty('ID_HOJA', libro.getId());

  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    // En una hoja nueva se reutiliza la pestaña vacía "Hoja 1" / "Sheet1"
    const unica = libro.getSheets().length === 1 ? libro.getSheets()[0] : null;
    hoja = unica && unica.getLastRow() === 0 ? unica.setName(HOJA) : libro.insertSheet(HOJA);
  }
  if (hoja.getLastRow() === 0) {
    hoja.getRange(1, 1, 1, ENCABEZADOS.length).setValues([ENCABEZADOS]).setFontWeight('bold');
    hoja.setFrozenRows(1);
  }

  Logger.log('Listo. Las solicitudes se guardan en: ' + libro.getUrl());
  revisarHoja();
}

/**
 * Diagnóstico: ejecútala desde el editor para ver en el registro qué encabezados faltan y qué
 * columnas tienen listas desplegables, con los valores que aceptan.
 */
function revisarHoja() {
  const hoja = abrirLibro().getSheetByName(HOJA);
  if (!hoja) return Logger.log('No existe la pestaña "' + HOJA + '"');

  const columnas = mapaDeColumnas(hoja);
  const faltan = ENCABEZADOS.filter(function (h) { return !columnas[normalizar(h)]; });
  Logger.log(faltan.length ? 'Faltan encabezados: ' + faltan.join(', ') : 'Encabezados completos.');

  const fila = leerFolios(hoja, columnas).siguienteFila;
  ENCABEZADOS.forEach(function (h) {
    const col = columnas[normalizar(h)];
    const lista = col && valoresDeLista(hoja.getRange(fila, col).getDataValidation());
    if (lista) Logger.log('"' + h + '" tiene lista desplegable: ' + lista.join(' | '));
  });
}

// Hoja de cálculo vinculada: la que guardó configurar(); si no hay, la del ID de arriba.
function abrirLibro() {
  const id = PropertiesService.getScriptProperties().getProperty('ID_HOJA') || ID_HOJA_DE_CALCULO;
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

// Cualquier error sin atrapar se registra (Apps Script → Ejecuciones) y se responde en JSON:
// si no, Google devuelve su página de error en HTML y el navegador no la puede leer.
function doPost(e) {
  try {
    return guardarSolicitud(e);
  } catch (err) {
    console.error('doPost', err);
    return respuesta({ ok: false, error: 'Error al guardar' });
  }
}

function guardarSolicitud(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return respuesta({ ok: false, error: 'json' });
  }

  // Campo trampa: si viene lleno es un bot. Se responde "ok" sin guardar nada.
  if (d.empresa) return respuesta({ ok: true, folio: '' });

  const nombre = limpiar(d.nombre, 80);
  const tel = normalizarTelefono(d.whatsapp);
  const tipo = limpiar(d.tipo, 60);
  const producto = limpiar(d.producto, 120);
  const mensaje = limpiar(d.mensaje, 1000);
  const pagina = limpiar(d.pagina, 200);

  if (!nombre) return respuesta({ ok: false, error: 'Falta el nombre' });
  if (tel.length !== 10) return respuesta({ ok: false, error: 'WhatsApp inválido' });
  if (!tipo) return respuesta({ ok: false, error: 'Falta el tipo' });

  // Id del envío que genera el formulario. Si llega uno ya guardado (un reintento porque el
  // navegador no pudo leer la respuesta), se devuelve el mismo folio sin duplicar la fila.
  const idEnvio = limpiar(d.id, 64);
  const cache = CacheService.getScriptCache();

  const lock = LockService.getScriptLock();
  try {
    // Bloqueo: dos envíos simultáneos no pueden obtener el mismo folio ni la misma fila
    lock.waitLock(20000);

    const folioPrevio = idEnvio && cache.get('envio:' + idEnvio);
    if (folioPrevio) return respuesta({ ok: true, folio: folioPrevio });

    const libro = abrirLibro();
    if (!libro) return respuesta({ ok: false, error: 'Sin hoja vinculada: ejecuta configurar()' });
    const hoja = libro.getSheetByName(HOJA);
    if (!hoja) return respuesta({ ok: false, error: 'No existe la hoja "' + HOJA + '"' });

    const columnas = mapaDeColumnas(hoja);
    if (!columnas[normalizar('Folio')]) return respuesta({ ok: false, error: 'Falta el encabezado Folio' });

    const folios = leerFolios(hoja, columnas);
    const fila = folios.siguienteFila;
    const folio = PREFIJO_FOLIO + String(folios.siguiente).padStart(4, '0');

    // Toda la fila se lee y se escribe de una vez: cada llamada a la hoja tarda, y celda por
    // celda el envío llegaba a 15 segundos.
    const ancho = hoja.getLastColumn();
    const rango = hoja.getRange(fila, 1, 1, ancho);
    // Si la fila ya trae fórmulas (por ejemplo, puestas a mano para toda la columna), se conservan
    const formulas = rango.getFormulas()[0];
    const valores = rango.getValues()[0].map(function (v, i) { return formulas[i] || v; });
    const formatos = rango.getNumberFormats()[0];
    const validaciones = rango.getDataValidations()[0];
    const notas = [];

    // Pone un valor en la columna de ese encabezado. Si la columna no existe, o tiene una lista
    // desplegable que no incluye el valor, el valor se anota en Notas.
    const poner = function (encabezado, valor, formato) {
      const col = columnas[normalizar(encabezado)];
      const lista = col && valoresDeLista(validaciones[col - 1]);
      if (!col || (lista && valor !== '' && lista.indexOf(String(valor)) === -1)) {
        if (col) console.warn('"' + valor + '" no está en la lista de "' + encabezado + '"');
        if (valor !== '') notas.push(encabezado + ': ' + valor);
        return 0;
      }
      valores[col - 1] = valor;
      if (formato) formatos[col - 1] = formato;
      return col;
    };

    poner('Folio', folio);
    const colFecha = poner('Fecha y hora', new Date(), 'dd/mm/yyyy hh:mm');
    const colTel = poner('WhatsApp', tel, '@');
    poner('Nombre', nombre);
    poner('Tipo', tipo);
    poner('Producto', producto);
    const colMensaje = poner('Mensaje', mensaje);
    poner('Página de origen', pagina);
    poner('Estatus', 'Nuevo');

    // Formatos de las columnas que se llenan a mano
    ['Primer contacto', 'Próximo seguimiento'].forEach(function (h) {
      const col = columnas[normalizar(h)];
      if (col) formatos[col - 1] = 'dd/mm/yyyy';
    });

    // Días para responder: se calcula solo cuando se llena Primer contacto
    const colContacto = columnas[normalizar('Primer contacto')];
    const colDias = columnas[normalizar('Días para responder')];
    if (colFecha && colContacto && colDias) {
      const c = letra(colContacto) + fila;
      const b = letra(colFecha) + fila;
      valores[colDias - 1] = '=IF(' + c + '="","",INT(' + c + ')-INT(' + b + '))';
      formatos[colDias - 1] = '0';
    }

    if (notas.length) poner('Notas', 'Revisar: ' + notas.join(' · '));

    rango.setNumberFormats([formatos]);
    rango.setValues([valores]);
    if (colMensaje) hoja.getRange(fila, colMensaje).setWrap(true);

    // El número de WhatsApp queda como link: un clic abre el chat.
    if (colTel) {
      hoja.getRange(fila, colTel).setRichTextValue(
        SpreadsheetApp.newRichTextValue().setText(tel).setLinkUrl('https://wa.me/52' + tel).build()
      );
    }

    if (idEnvio) cache.put('envio:' + idEnvio, folio, 21600); // 6 horas
    return respuesta({ ok: true, folio: folio });
  } catch (err) {
    console.error('guardarSolicitud', err);
    return respuesta({ ok: false, error: 'Error al guardar' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

// Para probar la URL desde el navegador. También avisa si falta vincular la hoja.
function doGet() {
  const libro = abrirLibro();
  if (!libro) return respuesta({ ok: false, error: 'Sin hoja vinculada: ejecuta configurar()' });
  if (!libro.getSheetByName(HOJA)) return respuesta({ ok: false, error: 'No existe la hoja "' + HOJA + '"' });
  return respuesta({ ok: true, mensaje: 'Formulario de ToolPool activo' });
}

// { encabezado normalizado: número de columna } a partir de la fila 1.
function mapaDeColumnas(hoja) {
  const ultima = Math.max(hoja.getLastColumn(), 1);
  const encabezados = hoja.getRange(1, 1, 1, ultima).getValues()[0];
  const mapa = {};
  encabezados.forEach(function (h, i) {
    const clave = normalizar(h);
    if (clave && !mapa[clave]) mapa[clave] = i + 1;
  });
  return mapa;
}

// Sin acentos, mayúsculas ni espacios extra: "Página de origen" = "pagina de origen".
function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

// Valores que acepta una regla de validación (lista desplegable), o null si no es una lista.
function valoresDeLista(regla) {
  if (!regla) return null;
  const tipo = regla.getCriteriaType();
  const args = regla.getCriteriaValues();
  if (tipo === SpreadsheetApp.DataValidationCriteria.VALUE_IN_LIST) return args[0].map(String);
  if (tipo === SpreadsheetApp.DataValidationCriteria.VALUE_IN_RANGE) {
    return args[0].getValues().reduce(function (a, r) { return a.concat(r); }, [])
      .filter(function (v) { return v !== ''; }).map(String);
  }
  return null;
}

// Lee la columna Folio una sola vez y devuelve:
// - siguienteFila: la primera fila después del último folio (no usa appendRow, así las fórmulas
//   o formatos en otras columnas no mueven la fila de destino).
// - siguiente: el número de folio que sigue, a partir del mayor escrito (no del número de fila,
//   por si se borran filas).
function leerFolios(hoja, columnas) {
  const col = columnas[normalizar('Folio')] || 1;
  const folios = hoja.getRange(1, col, Math.max(hoja.getLastRow(), 1), 1).getValues();
  let ultima = 1;
  let max = 0;
  folios.forEach(function (r, i) {
    if (r[0] !== '') ultima = i + 1;
    const m = String(r[0]).match(/^TP-(\d+)$/);
    if (m) max = Math.max(max, Number(m[1]));
  });
  return { siguienteFila: ultima + 1, siguiente: max + 1 };
}

// Número de columna → letra (1 → A, 27 → AA).
function letra(col) {
  let s = '';
  while (col > 0) {
    const r = (col - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    col = Math.floor((col - 1) / 26);
  }
  return s;
}

// Deja los últimos 10 dígitos (quita +52, 52 o 521 si vienen).
function normalizarTelefono(valor) {
  const digitos = String(valor || '').replace(/\D/g, '');
  return digitos.length >= 10 ? digitos.slice(-10) : digitos;
}

// Recorta el texto y evita que un valor que empiece con = + - @ se interprete como fórmula.
function limpiar(valor, max) {
  const t = String(valor == null ? '' : valor).trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
