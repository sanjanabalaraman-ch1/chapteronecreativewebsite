import { readFile, writeFile } from 'node:fs/promises';

// ============================================================
// FAQ structured data (schema.org FAQPage), generated from the
// visible FAQ so the two never drift apart.
// Edit the questions and answers in the <section id="faq"> of
// index.html, then run:  node scripts/faq-schema.mjs
// The "Refresh blog posts" Action runs this too, so an edit made
// straight on GitHub is picked up on its next run.
// ============================================================

const PAGE = 'index.html';
const START = '<!--FAQ-SCHEMA:START-->';
const END = '<!--FAQ-SCHEMA:END-->';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', middot: '·' };

// Visible text of an HTML fragment: tags dropped, entities decoded, whitespace collapsed.
function text(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/g, (m, name) => ENTITIES[name] ?? m)
    .replace(/\s+/g, ' ')
    .trim();
}

let html = await readFile(PAGE, 'utf8');

const markers = new RegExp(START + '[^]*?' + END);
const section = html.match(/<section id="faq"[^]*?<\/section>/);
if (!markers.test(html) || !section) {
  console.log('faq schema: markers or FAQ section not found, leaving', PAGE, 'unchanged');
  process.exit(0);
}

const entries = [...section[0].matchAll(/<details class="faq-item"[^>]*>([^]*?)<\/details>/g)]
  .map(([, body]) => ({
    q: text(body.match(/<span class="faq-q">([^]*?)<\/span>/)?.[1] ?? ''),
    a: text(body.match(/<div class="faq-a">([^]*?)<\/div>/)?.[1] ?? ''),
  }))
  .filter((e) => e.q && e.a);

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: entries.map((e) => ({
    '@type': 'Question',
    name: e.q,
    acceptedAnswer: { '@type': 'Answer', text: e.a },
  })),
};

// "<" is escaped so no answer text can ever close the script element early.
const json = JSON.stringify(schema, null, 2).replace(/</g, '\\u003c');
const block = entries.length
  ? START + '\n<script type="application/ld+json">\n' + json + '\n</script>\n' + END
  : START + '\n' + END;

const next = html.replace(markers, () => block);
if (next !== html) await writeFile(PAGE, next);
console.log('faq schema synced ->', PAGE, '(' + entries.length + ' questions)');
