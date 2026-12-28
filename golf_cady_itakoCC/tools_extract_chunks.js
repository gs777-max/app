// Extract every unique caddy speech chunk exactly as the app generates it.
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
function sliceBetween(startMarker, endMarker) {
  const a = html.indexOf(startMarker);
  const b = html.indexOf(endMarker, a);
  if (a < 0 || b < 0) throw new Error('marker not found: ' + startMarker + ' / ' + endMarker);
  return html.slice(a, b);
}
const holesCode = sliceBetween('const HOLES_DATA = [', 'function computeTeeTotals');
const normalizeCode = sliceBetween('function normalizeForSpeech', 'function buildHoleCaddyChunks');
const buildCode = sliceBetween('function buildHoleCaddyChunks', 'function clearStepHighlights');
const code = holesCode + '\n' + normalizeCode + '\n' + buildCode +
  '\n;module.exports = { HOLES_DATA, buildHoleCaddyChunks, normalizeForSpeech };';
const m = { exports: {} };
new Function('module', 'exports', code)(m, m.exports);
const { HOLES_DATA, buildHoleCaddyChunks } = m.exports;
const seen = new Map();
for (const hole of HOLES_DATA) {
  for (const tee of ['black', 'blue', 'white']) {
    for (const style of ['detail', 'quick']) {
      for (const chunk of buildHoleCaddyChunks(hole, tee, style)) {
        if (!seen.has(chunk.speech)) {
          seen.set(chunk.speech, { hole: hole.id, tee, style, stepKey: chunk.stepKey, speech: chunk.speech });
        }
      }
    }
  }
}
const chunks = [...seen.values()];
fs.writeFileSync(process.argv[3], JSON.stringify({ holes: HOLES_DATA.map(h => ({id:h.id,par:h.par,hdcp:h.hdcp,black:h.black,blue:h.blue,white:h.white})), chunks }, null, 1));
console.log('holes', HOLES_DATA.length, 'unique chunks', chunks.length,
  'total chars', chunks.reduce((s,c)=>s+c.speech.length,0));
