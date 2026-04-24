import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const dir = 'c:/Users/abdellah/OneDrive/Desktop/nidham-website/site/components';

// Each pair: [corrupted_string (mojibake), correct_unicode]
// Derived from the actual codepoints found in the files via inspection.
const replacements = [
  // en-dash – (U+2013): UTF-8 E2 80 93, Win-1252 → U+00E2 U+20AC U+201C
  ['â€“', '–'],
  // em-dash — (U+2014): UTF-8 E2 80 94, Win-1252 → U+00E2 U+20AC U+201D
  ['â€”', '—'],
  // × multiplication (U+00D7): UTF-8 C3 97, Win-1252 → U+00C3 U+2014
  ['Ã—', '×'],
  // © copyright (U+00A9): UTF-8 C2 A9, Win-1252 → U+00C2 U+00A9
  ['Â©', '©'],
  // → right arrow (U+2192): UTF-8 E2 86 92, Win-1252 → U+00E2 U+2020 U+2019
  ['â†’', '→'],
  // ✓ checkmark (U+2713): UTF-8 E2 9C 93, Win-1252 → U+00E2 U+0153 U+201C
  ['âœ“', '✓'],
  // ✕ (U+2715): UTF-8 E2 9C 95, Win-1252 → U+00E2 U+0153 U+2022
  ['âœ•', '✕'],
  // ✨ sparkles (U+2728): UTF-8 E2 9C A8, Win-1252 → U+00E2 U+0153 U+00A8
  ['âœ¨', '✨'],
  // ★ black star (U+2605): UTF-8 E2 98 85, Win-1252 → U+00E2 U+02DC U+2026
  ['â˜…', '★'],
  // ⚡ lightning (U+26A1): UTF-8 E2 9A A1, Win-1252 → U+00E2 U+0161 U+00A1
  ['âš¡', '⚡'],
  // ─ box drawing light horizontal (U+2500): UTF-8 E2 94 80, Win-1252 → U+00E2 U+201D U+20AC
  ['â”€', '─'],
  // 🔌 electric plug (U+1F50C): UTF-8 F0 9F 94 8C, Win-1252 → U+00F0 U+0178 U+201D U+0152
  ['ðŸ”Œ', '🔌'],
  // 📊 bar chart (U+1F4CA): UTF-8 F0 9F 93 8A, Win-1252 → U+00F0 U+0178 U+201C U+0160
  ['ðŸ“Š', '📊'],
  // 🤝 handshake (U+1F91D): UTF-8 F0 9F A4 9D, Win-1252 → U+00F0 U+0178 U+00A4 U+009D
  ['ðŸ¤', '🤝'],
  // 🗓️ calendar+VS (U+1F5D3 U+FE0F): UTF-8 F0 9F 97 93 EF B8 8F
  ['ðŸ—“ï¸', '🗓️'],
  // 🦷 tooth (U+1F9B7): UTF-8 F0 9F 9B B7, Win-1252 → U+00F0 U+0178 U+00A6 U+00B7
  ['ðŸ¦·', '🦷'],
  // 🏥 hospital (U+1F3E5): UTF-8 F0 9F 8F A5, Win-1252 → U+00F0 U+0178 U+008F U+00A5
  ['ðŸ¥', '🏥'],
  // نظام Arabic (U+0646 U+0638 U+0627 U+0645): Win-1252 → U+00D9 U+2020 U+00D8 U+00B8 U+00D8 U+00A7 U+00D9 U+2026
  ['Ù†Ø¸Ø§Ù…', 'نظام'],
];

const files = readdirSync(dir).filter(f => f.endsWith('.tsx'));
let totalFixed = 0;

for (const file of files) {
  const filePath = join(dir, file);
  let content = readFileSync(filePath, 'utf8');
  // Strip UTF-8 BOM if present
  if (content.charCodeAt(0) === 0xFEFF) content = content.slice(1);
  let changed = false;

  for (const [from, to] of replacements) {
    while (content.includes(from)) {
      content = content.split(from).join(to);
      changed = true;
    }
  }

  if (changed) {
    writeFileSync(filePath, content, 'utf8');
    console.log('Fixed:', file);
    totalFixed++;
  }
}

console.log('\nDone. Fixed', totalFixed, 'files.');
