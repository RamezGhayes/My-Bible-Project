// usage: node tools/nt/app.mjs Matt 1 [from] [to]  -> SBLGNT apparatus entries (readings of WH, Treg, NA28, NIV, RP) for the verses.
// Left of ] is the SBLGNT reading with the editions that agree; right of ] the differing readings. NA28 is named where it agrees or differs.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const GK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../.gk/sblgnt-app/data/sblgntapp/text');
const [bk, ch, a = 1, z = 999] = process.argv.slice(2);
const t = fs.readFileSync(path.join(GK, bk + '.txt'), 'utf8').split(/\n(?=\S+ \d+:\d+\n)/);
for (const blk of t) { const m = /^\S+(?: \S+)? (\d+):(\d+)\n/.exec(blk); if (!m) continue; if (+m[1] === +ch && +m[2] >= +a && +m[2] <= +z) console.log(blk.trim() + '\n'); }
