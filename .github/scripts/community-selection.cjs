const fs = require('node:fs');

function normalize(text) {
  if (typeof text !== 'string') return '';
  return text.normalize('NFKC').trim().replace(/\s+/gu, ' ');
}

function missingFrom(content, ...fields) {
  const key = entry => JSON.stringify(
    fields.map(field => normalize(typeof entry === 'string' ? entry : entry?.[field])),
  );
  const existing = new Set(content.map(key));
  return entry => fields.every(field => normalize(entry?.[field])) &&
    !existing.has(key(entry));
}

function missingNote() {
  const files = new Map();
  return ({ file, text }) => {
    if (!/^docs\/community-notes\/[\w-]+\.md$/.test(file) ||
        !normalize(text) || !fs.existsSync(file)) return false;
    if (!files.has(file)) {
      const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
      files.set(file, new Set(lines.map(normalize)));
    }
    return !files.get(file).has(normalize(text));
  };
}

function findRandomEligible(items, predicate) {
  if (!Array.isArray(items)) return null;
  const eligible = items.filter(
    item => item && !item.issued && !item.completed && predicate(item),
  );
  return eligible[Math.floor(Math.random() * eligible.length)] ?? null;
}

module.exports = { findRandomEligible, missingFrom, missingNote };
