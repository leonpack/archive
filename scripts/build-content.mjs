import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const enMdPath = path.join(rootDir, 'personal-philosophy-archive.md');
const viMdPath = path.join(rootDir, 'personal-philosophy-archive.vi.md');
const entriesDir = path.join(rootDir, 'entries');
const outputPath = path.join(rootDir, 'assets', 'archive-data.js');

const CANONICAL_SECTION_KEYS = {
  '01': 'purpose',
  '02': 'current-worldview',
  '03': 'thoughts-on-artificial-intelligence',
  '04': 'philosophy',
  '05': 'approach',
  '06': 'questions',
  '07': 'principles',
  '08': 'personal-statement'
};

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { meta: {}, body: normalized };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { meta: {}, body: normalized };
  }
  const fmBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5);
  const meta = {};
  let currentKey = null;

  for (const line of fmBlock.split('\n')) {
    if (/^\s+/.test(line) && currentKey) {
      meta[currentKey] = `${meta[currentKey]} ${line.trim()}`.trim();
      continue;
    }
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (match) {
      currentKey = match[1];
      let val = match[2].trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      meta[currentKey] = val;
    }
  }
  return { meta, body };
}

function cleanTypography(text) {
  return text
    .replace(/\s+---\s+/g, ' — ')
    .replace(/---/g, '—')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseBlocks(lines) {
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed || /^-{3,}$/.test(trimmed)) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      const text = cleanTypography(qLines.join(' '));
      const isDirectQuote = text.startsWith('"') || text.startsWith('\u201c');
      blocks.push({
        type: 'blockquote',
        text,
        isVerbatim: isDirectQuote
      });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (/^[-*]\s+/.test(cur)) {
          items.push(cur.replace(/^[-*]\s+/, ''));
          i += 1;
        } else if (cur && /^\s+/.test(lines[i]) && items.length > 0) {
          items[items.length - 1] += ' ' + cur;
          i += 1;
        } else {
          break;
        }
      }
      blocks.push({
        type: 'ul',
        items: items.map(cleanTypography)
      });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (/^\d+\.\s+/.test(cur)) {
          items.push(cur.replace(/^\d+\.\s+/, ''));
          i += 1;
        } else if (cur && /^\s+/.test(lines[i]) && items.length > 0) {
          items[items.length - 1] += ' ' + cur;
          i += 1;
        } else {
          break;
        }
      }
      blocks.push({
        type: 'ol',
        items: items.map(cleanTypography)
      });
      continue;
    }

    const pLines = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith('>') ||
        cur.startsWith('#') ||
        /^[-*]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur) ||
        /^-{3,}$/.test(cur)
      ) {
        break;
      }
      pLines.push(cur);
      i += 1;
    }
    if (pLines.length > 0) {
      blocks.push({
        type: 'p',
        text: cleanTypography(pLines.join(' '))
      });
    }
  }

  return blocks;
}

function slugify(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function classifyVoiceByKey(key) {
  if (key === 'questions') return 'question';
  if (key === 'approach' || key === 'editorial-note') return 'interpretation';
  if (key === 'philosophy') return 'lens';
  return 'direct';
}

function parseMainDocument(raw) {
  const { meta, body } = parseFrontmatter(raw);
  const lines = body.split('\n');

  let title = meta.title || 'A Personal Philosophy Archive';
  let epigraph = '';
  const sections = [];

  let i = 0;
  while (i < lines.length && !lines[i].startsWith('## ')) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('# ')) {
      title = cleanTypography(trimmed.slice(2));
      i += 1;
    } else if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      epigraph = cleanTypography(qLines.join(' '));
    } else {
      i += 1;
    }
  }

  while (i < lines.length) {
    if (lines[i].startsWith('## ')) {
      const rawHeading = cleanTypography(lines[i].slice(3));
      const numMatch = rawHeading.match(/^(\d+)\.\s+(.*)$/);
      const number = numMatch ? numMatch[1].padStart(2, '0') : null;
      const heading = numMatch ? numMatch[2] : rawHeading;
      const key = number && CANONICAL_SECTION_KEYS[number]
        ? CANONICAL_SECTION_KEYS[number]
        : 'editorial-note';
      const id = slugify(heading) || key;
      i += 1;

      const sectionLines = [];
      while (i < lines.length && !lines[i].startsWith('## ')) {
        sectionLines.push(lines[i]);
        i += 1;
      }

      const introLines = [];
      const subsections = [];
      let j = 0;
      while (j < sectionLines.length && !sectionLines[j].startsWith('### ')) {
        introLines.push(sectionLines[j]);
        j += 1;
      }

      const sectionVoice = classifyVoiceByKey(key);

      while (j < sectionLines.length) {
        if (sectionLines[j].startsWith('### ')) {
          const subHeading = cleanTypography(sectionLines[j].slice(4));
          j += 1;
          const subLines = [];
          while (j < sectionLines.length && !sectionLines[j].startsWith('### ')) {
            subLines.push(sectionLines[j]);
            j += 1;
          }
          const subIdx = subsections.length;
          let subVoice = sectionVoice;
          if (key === 'philosophy') {
            subVoice = subIdx < 2 ? 'lens' : 'interpretation';
          } else if (key === 'thoughts-on-artificial-intelligence' && subIdx === 0) {
            subVoice = 'question';
          }
          subsections.push({
            id: slugify(subHeading) || `${key}-${subIdx + 1}`,
            title: subHeading,
            voice: subVoice,
            blocks: parseBlocks(subLines)
          });
        } else {
          j += 1;
        }
      }

      sections.push({
        key,
        id,
        number,
        title: heading,
        voice: sectionVoice,
        intro: parseBlocks(introLines),
        subsections
      });
    } else {
      i += 1;
    }
  }

  return {
    meta: {
      title,
      subtitle: cleanTypography(meta.subtitle || ''),
      lastUpdated: meta.last_updated || '',
      type: meta.type || 'living document',
      greekTitle: 'Τὰ εἰς ἑαυτόν'
    },
    epigraph,
    sections
  };
}

function parseEntryFile(file) {
  const raw = fs.readFileSync(path.join(entriesDir, file), 'utf8');
  const { meta, body } = parseFrontmatter(raw);
  const dateFromName = file.match(/^(\d{4}-\d{2}-\d{2})/)?.[1] || '';
  const isVi = file.endsWith('.vi.md');
  const baseSlug = file.replace(/\.vi\.md$/, '').replace(/\.md$/, '');
  return {
    baseSlug,
    locale: isVi ? 'vi' : 'en',
    id: slugify(file.replace(/\.md$/, '')),
    filename: file,
    date: meta.date || dateFromName || 'Undated',
    title: cleanTypography(meta.title || baseSlug),
    kind: (meta.kind || 'fragment').toLowerCase(),
    voice: (meta.voice || 'direct').toLowerCase(),
    revisits: meta.revisits || '',
    blocks: parseBlocks(body.split('\n')),
    source: 'repository'
  };
}

function parseLocalizedEntries() {
  if (!fs.existsSync(entriesDir)) return { en: [], vi: [] };
  const files = fs
    .readdirSync(entriesDir)
    .filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md');

  const parsed = files.map(parseEntryFile);
  const enMap = new Map();
  const viMap = new Map();

  for (const item of parsed) {
    if (item.locale === 'vi') viMap.set(item.baseSlug, item);
    else enMap.set(item.baseSlug, item);
  }

  const allSlugs = new Set([...enMap.keys(), ...viMap.keys()]);
  const enEntries = [];
  const viEntries = [];

  for (const slug of allSlugs) {
    const enItem = enMap.get(slug) || viMap.get(slug);
    const viItem = viMap.get(slug) || enMap.get(slug);
    if (enItem) enEntries.push(enItem);
    if (viItem) viEntries.push(viItem);
  }

  enEntries.sort((a, b) => b.date.localeCompare(a.date));
  viEntries.sort((a, b) => b.date.localeCompare(a.date));
  return { en: enEntries, vi: viEntries };
}

const enDoc = parseMainDocument(fs.readFileSync(enMdPath, 'utf8'));
const viDoc = fs.existsSync(viMdPath)
  ? parseMainDocument(fs.readFileSync(viMdPath, 'utf8'))
  : enDoc;

const entriesByLocale = parseLocalizedEntries();

const payload = {
  generatedAt: new Date().toISOString(),
  defaultLocale: 'en',
  document: enDoc,
  entries: entriesByLocale.en,
  locales: {
    en: {
      document: enDoc,
      entries: entriesByLocale.en
    },
    vi: {
      document: viDoc,
      entries: entriesByLocale.vi
    }
  }
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
const jsOutput = `// Auto-generated from personal-philosophy-archive.md, personal-philosophy-archive.vi.md, and entries/*.md\n// Run \`npm run build\` after editing markdown files.\nwindow.ARCHIVE_DATA = ${JSON.stringify(payload, null, 2)};\n`;
fs.writeFileSync(outputPath, jsOutput, 'utf8');

console.log(
  `Built assets/archive-data.js (EN: ${enDoc.sections.length} sections / ${entriesByLocale.en.length} entries, VI: ${viDoc.sections.length} sections / ${entriesByLocale.vi.length} entries).`
);
