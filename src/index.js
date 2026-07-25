export function slugify(input) {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function capitalize(input) {
  const s = String(input);
  if (s.length === 0) return '';
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

export function wordCount(input) {
  const s = String(input).trim();
  if (s.length === 0) return 0;
  return s.split(/\s+/).length;
}

export function truncate(input, max = 20, ellipsis = '…') {
  const s = String(input);
  if (s.length <= max) return s;
  return s.slice(0, max - ellipsis.length) + ellipsis;
}

export function reverse(input) {
  return String(input).split('').reverse().join('');
}
