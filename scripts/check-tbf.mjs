// Fails while any content value still contains <TBF by MC>. <SOON> is allowed.
// Usage: node scripts/check-tbf.mjs [content-dir]
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import console from 'node:console';
import process from 'node:process';

const TOKEN = '<TBF by MC>';
const dir = process.argv[2] ?? 'src/content';
const found = [];

function walk(value, path) {
  if (typeof value === 'string') {
    if (value.includes(TOKEN)) found.push(path);
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      walk(child, Array.isArray(value) ? `${path}[${key}]` : `${path}.${key}`);
    }
  }
}

for (const file of readdirSync(dir)
  .filter((f) => f.endsWith('.json'))
  .sort()) {
  walk(JSON.parse(readFileSync(join(dir, file), 'utf8')), file);
}

if (found.length) {
  console.error(`${found.length} field(s) still contain ${TOKEN}:`);
  for (const path of found) console.error(`  ${path}`);
  process.exit(1);
}
console.log(`No ${TOKEN} placeholders in ${dir}.`);
