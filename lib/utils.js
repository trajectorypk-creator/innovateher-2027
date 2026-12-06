export function randomId(length = 4) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export function makeRegId() {
  return `IHER-2027-${randomId(4)}`;
}

export function makeVolId() {
  return `IHER-VOL-${randomId(4)}`;
}

export function formatPKR(amount) {
  const n = Number(amount) || 0;
  return `PKR ${n.toLocaleString('en-PK')}`;
}

/** Convert an array of objects to a CSV string. */
export function toCSV(rows, columns) {
  const escape = (val) => {
    if (val === null || val === undefined) return '';
    const s = String(val).replace(/"/g, '""');
    return /[",\n]/.test(s) ? `"${s}"` : s;
  };
  const header = columns.map((c) => escape(c.label)).join(',');
  const body = rows.map((row) => columns.map((c) => escape(c.value(row))).join(',')).join('\n');
  return `${header}\n${body}`;
}

export function isoDate(d) {
  try {
    return new Date(d).toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return '';
  }
}
