/**
 * Non-blocking RFC-4180 CSV parser for SICOES datasets.
 * Yields control back to the browser event loop every CHUNK_SIZE rows
 * to keep the UI responsive when parsing tens of thousands of records.
 */

const CHUNK_SIZE = 4000;

const yieldToMain = () => new Promise((resolve) => setTimeout(resolve, 0));

/**
 * Parses a single CSV line respecting quoted fields and escaped double quotes ("").
 * @param {string} line
 * @returns {string[]}
 */
function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Parses raw CSV text into normalized record objects asynchronously.
 * @param {string} text
 * @returns {Promise<{ records: Object[], hasNumericAmount: boolean }>}
 */
export async function parseCsvAsync(text) {
  const lines = text.split(/\r?\n/);
  if (lines.length < 2) {
    return { records: [], hasNumericAmount: false };
  }

  const headers = parseCsvLine(lines[0]);
  const colIndex = {};
  headers.forEach((h, idx) => {
    colIndex[h.toLowerCase()] = idx;
  });

  // Detect optional numeric price/amount column if present in source
  const amountKey = headers.find((h) =>
    /precio|monto|importe|referencial|adjudicado/i.test(h)
  );
  const amountIdx = amountKey ? colIndex[amountKey.toLowerCase()] : -1;

  const getColIdx = (...names) => {
    for (const name of names) {
      if (name in colIndex) return colIndex[name];
    }
    return -1;
  };

  const idxCuce = getColIdx('cuce');
  const idxEntidad = getColIdx('entidad');
  const idxTipo = getColIdx('tipo_de_contratacion', 'tipo de contratación', 'tipo de contratacion');
  const idxModalidad = getColIdx('modalidad');
  const idxObjeto = getColIdx('objeto_de_contratacion', 'objeto de contratación', 'objeto de contratacion');
  const idxEstado = getColIdx('estado');
  const idxSubasta = getColIdx('subasta');
  const idxFechaPres = getColIdx('fecha_presentacion', 'fecha presentación', 'fecha presentacion');
  const idxFechaPub = getColIdx('fecha_publicacion', 'fecha publicación', 'fecha publicacion');
  const idxArchivos = getColIdx('archivos');
  const idxFormularios = getColIdx('formularios');
  const idxContacto = getColIdx('persona_contacto', 'persona contacto');
  const idxFechaAdj = getColIdx(
    'fecha_adjudicacion_desierta',
    'fecha adjudicación / desierta',
    'fecha adjudicacion / desierta'
  );
  const idxDepto = getColIdx('departamento');
  const idxNormativa = getColIdx('normativa');

  const records = [];
  let hasNumericAmount = false;

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;

    const cols = parseCsvLine(line);
    if (cols.length < 5) continue;

    let amount = null;
    if (amountIdx !== -1 && cols[amountIdx]) {
      const parsed = parseFloat(cols[amountIdx].replace(/[^0-9.-]/g, ''));
      if (!Number.isNaN(parsed)) {
        amount = parsed;
        hasNumericAmount = true;
      }
    }

    const col = (idx) => (idx !== -1 ? cols[idx] || '' : '');

    records.push({
      cuce: col(idxCuce),
      entidad: col(idxEntidad) || 'Sin entidad',
      tipo: col(idxTipo),
      modalidad: col(idxModalidad) || 'N/D',
      objeto: col(idxObjeto),
      estado: col(idxEstado) || 'Desconocido',
      subasta: col(idxSubasta).toLowerCase() === 'true',
      fechaPresentacion: col(idxFechaPres),
      fechaPublicacion: col(idxFechaPub),
      archivos: col(idxArchivos),
      formularios: col(idxFormularios),
      contacto: col(idxContacto),
      fechaAdjudicacion: col(idxFechaAdj),
      departamento: col(idxDepto) || 'Sin especificar',
      normativa: col(idxNormativa),
      monto: amount
    });

    if (i % CHUNK_SIZE === 0) {
      await yieldToMain();
    }
  }

  return { records, hasNumericAmount };
}

/**
 * Parses indice.csv (`mes,convocatorias`)
 * @param {string} text
 * @returns {Array<{mes: string, convocatorias: number, fileId: string}>}
 */
export function parseIndiceCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const list = [];
  for (let i = 1; i < lines.length; i++) {
    const [mes, count] = lines[i].split(',');
    if (!mes) continue;
    const cleanMes = mes.trim();
    const parts = cleanMes.split('-');
    if (parts.length >= 2) {
      list.push({
        mes: cleanMes,
        convocatorias: parseInt(count, 10) || 0,
        fileId: `${parts[0]}${parts[1]}`
      });
    }
  }
  return list;
}
