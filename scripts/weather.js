// Reads the latest Los Angeles temperature from the US National Weather Service and writes a small file:
// {"f":58,"at":"2026-12-26T15:47:00+00:00"}. .github/workflows/weather.yml runs it; the menu shows the number.
// Usage: node scripts/weather.js <output file>   (no dependencies)
const fs = require('fs');

// downtown Los Angeles first, then the airport if downtown has no reading
const STATIONS = ['KCQT', 'KLAX'];
const MAX_AGE = 2 * 60 * 60 * 1000;

function parse(body, now = Date.now()) {
  const p = (body && body.properties) || {}, t = p.temperature || {}, age = now - Date.parse(p.timestamp);
  if (typeof t.value !== 'number' || t.unitCode !== 'wmoUnit:degC') return null;
  if (!(age > -600000 && age < MAX_AGE)) return null;
  const f = Math.round(t.value * 9 / 5 + 32);
  return f > -20 && f < 135 ? { f, at: p.timestamp } : null;
}

async function latest(get = fetch) {
  for (const id of STATIONS) {
    try {
      const r = await get(`https://api.weather.gov/stations/${id}/observations/latest`, {
        headers: { 'User-Agent': 'static-site-weather', Accept: 'application/geo+json' }, signal: AbortSignal.timeout(20000),
      });
      const w = r.ok ? parse(await r.json()) : null;
      if (w) return w;
      console.error(`${id}: no usable reading (HTTP ${r.status})`);
    } catch (e) { console.error(`${id}: ${e.message}`); }
  }
  return null;
}

module.exports = { parse, latest };
if (require.main === module) {
  latest().then(w => {
    // keep the last file: the menu drops the temperature by itself once it's two hours old
    if (!w) { console.error('No reading. The old file stays.'); process.exit(1); }
    fs.writeFileSync(process.argv[2] || 'weather.json', JSON.stringify(w) + '\n');
    console.log(w);
  });
}
