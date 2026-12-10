// Turns a Preopen run into the small file behind the map. Names, street addresses and dots only: no phone numbers, no owner data.
// Usage: node scripts/build_data.mjs <folder of a fresh preopen run>
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const D = process.argv[2];
const parse = (t) => { const rows = []; let r = [], c = '', q = false; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; } else if (ch === '"') q = true; else if (ch === ',') { r.push(c); c = ''; } else if (ch === '\n') { r.push(c.replace(/\r$/, '')); rows.push(r); r = []; c = ''; } else c += ch; } if (c || r.length) { r.push(c); rows.push(r); } const h = rows.shift(); return rows.filter((x) => x.length > 5).map((x) => Object.fromEntries(h.map((k, i) => [k, x[i]]))); };
const snaps = readdirSync(join(D, 'data/snapshots')).sort(); const snap = JSON.parse(readFileSync(join(D, 'data/snapshots', snaps.at(-1)), 'utf8'));
const at = new Map(snap.rows.map((r) => [r.camis, [Number(r.latitude), Number(r.longitude)]]));
const before = new Set(snaps.length > 1 ? JSON.parse(readFileSync(join(D, 'data/snapshots', snaps[0]), 'utf8')).rows.map((r) => r.camis) : []);
const rows = parse(readFileSync(join(D, 'leads/hubspot_companies.csv'), 'utf8'));
// a filing under a person's own name is left out: it names someone, not a place
const given = new Set('aaron abdul abdullah abraham adam adrian ahmed alan albert alejandro alex alexander alfredo ali alicia amanda amir ana andrea andres andrew angel angela anna anthony antonio ariel arthur ashley barbara benjamin brandon brian bruce carlos carmen carol catherine charles chen christian christina christopher claudia cristian daniel david deborah dennis diana diego donald edgar eduardo edward elena elizabeth emily eric erica eva fatima felix fernando francisco frank fred gabriel george gloria gregory hassan hector henry hugo ibrahim ivan jack jacob james jason javier jean jeffrey jennifer jesus john johnny jonathan jorge jose joseph joshua juan julia julio justin karen kenneth kevin kim laura lawrence leonardo linda lisa louis lucas luis manuel marco marcos maria mario mark martin mary matthew maurice michael miguel mohamed mohammad mohammed monica muhammad nancy natalia nelson nicholas nishit omar oscar pablo patricia patrick paul pedro peter philip rafael ramon raul raymond rebecca ricardo richard robert roberto rosa ruben ryan samuel sandra santiago sara sarah scott sergio sharon sonia stephanie stephen steven susan teresa thomas tiffany timothy tony victor victoria vincent walter wei william yolanda yusuf'.split(' '));
const food = /cafe|coffee|bar|grill|kitchen|pizza|bakery|deli|market|restaurant|food|taco|sushi|noodle|chicken|burger|house|tea|juice|cuisine|bistro|diner|place|corner|express|bbq|wine|bagel|bread|sweet|garden|halal|grocery|lounge|pub|tavern|ramen|thai|pho|dim|dumpling|crepe|ice|cream|smoothie|salad|soup|steak|fish|sea|eatery|eats|street|avenue|brooklyn|york|nyc/i;
const isPerson = (n) => { const t = n.toLowerCase().replace(/[^a-z ]/g, '').split(/\s+/).filter(Boolean); if (food.test(n) || /['\u2019]s?\b/.test(n)) return false; return (t.length >= 2 && t.length <= 3 && given.has(t[0])) || /^[A-Z]\.? ?[A-Z]?\.? [A-Z][a-z]+$/.test(n.trim()); };
const hoods = [], boros = [], types = []; const id = (a, v) => { let i = a.indexOf(v); if (i < 0) { a.push(v); i = a.length - 1; } return i; };
const spots = []; let people = 0, nowhere = 0;
for (const r of rows) {
  const p = at.get(r['preopen camis']); if (!p || !(p[0] > 40.4 && p[0] < 41) || !(p[1] < -73.6 && p[1] > -74.3)) { nowhere++; continue; }
  if (isPerson(r['Company name'])) { people++; continue; }
  spots.push([r['Company name'].replace(/([A-Za-z])[-‐-―]+(?=[A-Za-z])/g, '$1 '), r['Street Address'], id(hoods, /park, cemetery|airport/i.test(r['preopen neighborhood']) ? 'Parks and other places' : r['preopen neighborhood'].replace('Co, op City', 'Co op City')), id(boros, r['City'] === 'New York' ? 'Manhattan' : r['City']), id(types, r['preopen business type']), r['Postal Code'], +p[0].toFixed(5), +p[1].toFixed(5), before.size && !before.has(r['preopen camis']) ? 1 : 0]);
}
const kept = new Set(spots.map((s) => s[6] + ',' + s[7]));
const dim = [...new Set(snap.rows.map((r) => [Number(r.latitude), Number(r.longitude)]).filter((p) => p[0] > 40.4 && p[0] < 41 && p[1] < -73.6 && p[1] > -74.3).map((p) => p.map((v) => +v.toFixed(4)).join(',')))].map((s) => s.split(',').map(Number)).filter((p) => !kept.has(p.join(',')));
const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'America/New_York' }).format(new Date(snap.fetchedAt));
const out = { asOf: day, filed: snap.rows.length, hoods, boros, types, spots, dim };
const text = JSON.stringify(out); if (/\+1\d{10}|\(\d{3}\) ?\d{3}/.test(text)) { console.error('a phone number got in, stopping'); process.exit(1); }
writeFileSync('data/food.json', text);
console.log(`spots ${spots.length}, new since ${snaps[0].slice(0, 8)}: ${spots.filter((s) => s[8]).length}, person names left out ${people}, no place on the map ${nowhere}, dim ${dim.length}, ${hoods.length} neighborhoods, types ${types.join(', ')}, boroughs ${boros.join(', ')}, ${Math.round(text.length / 1024)} KB, as of ${day}`);
