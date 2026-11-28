// Auswertung und Spiderweb des Kultur-Selbsttests.
// Reine Funktionen, damit Seite und Tests dieselbe Logik verwenden.
// Dieselbe Rechnung steht in supabase/functions/kulturtest/index.ts für die E-Mail.

export const auf100 = (mittel) => Math.round(((mittel - 1) / 5) * 100);
export const stufeVon = (wert) => (wert < 40 ? 0 : wert < 60 ? 1 : wert < 80 ? 2 : 3);

// antworten: 12 Felder mit je 4 Werten von 1 bis 6 (Haltung, Klarheit, Fähigkeit, Spielraum)
export function auswerten(antworten) {
  const felder = antworten.map((a, i) => {
    let tief = 0;
    for (let k = 1; k < 4; k++) if (a[k] < a[tief]) tief = k;
    const wert = auf100((a[0] + a[1] + a[2] + a[3]) / 4);
    return { i, wert, stufe: stufeVon(wert), tief };
  });
  const quadranten = [0, 1, 2, 3].map((q) => {
    let s = 0;
    for (let i = q * 3; i < q * 3 + 3; i++) s += antworten[i][0] + antworten[i][1] + antworten[i][2] + antworten[i][3];
    return auf100(s / 12);
  });
  const blickwinkel = [0, 1, 2, 3].map((k) => {
    let s = 0;
    for (let i = 0; i < 12; i++) s += antworten[i][k];
    return auf100(s / 12);
  });
  const bedarf = felder.slice().sort((a, b) => a.wert - b.wert || a.i - b.i).slice(0, 3);
  return { felder, quadranten, blickwinkel, bedarf };
}

export const tiefster = (werte) => werte.reduce((m, v, i) => (v < werte[m] ? i : m), 0);
export const hoechster = (werte) => werte.reduce((m, v, i) => (v > werte[m] ? i : m), 0);

const punkt = (grad, r) => {
  const a = (grad * Math.PI) / 180;
  return [r * Math.sin(a), -r * Math.cos(a)];
};
const z = (n) => n.toFixed(1);

// Spiderweb in der Anordnung des Entwicklungsmodells:
// Wir wollen oben links, Wir sollen oben rechts, Wir dürfen unten rechts, Wir können unten links.
export function spiderweb(daten, werte) {
  const R = 200;
  const ecken = [[-390, -236, 'start'], [390, -236, 'end'], [390, 252, 'end'], [-390, 252, 'start']];
  let s = '<svg class="kt-web" viewBox="-396 -262 792 524" role="img" aria-label="Spiderweb mit zwölf Handlungsfeldern in vier Quadranten">';
  daten.quadranten.forEach((q) => {
    const a = punkt(q.start, R), b = punkt(q.start + 90, R);
    s += `<path d="M0 0 L${z(a[0])} ${z(a[1])} A${R} ${R} 0 0 1 ${z(b[0])} ${z(b[1])} Z" fill="${q.farbe}" opacity=".12"/>`;
  });
  [20, 40, 60, 80, 100].forEach((t) => {
    const stark = t === 40 || t === 60 || t === 80;
    s += `<circle r="${(R * t) / 100}" fill="none" stroke="#9fb3bf" stroke-width="${stark ? 1.4 : 0.8}"${stark ? '' : ' stroke-dasharray="3 4"'}/>`;
    if (stark) s += `<text x="4" y="${(-R * t) / 100 + 15}" font-size="14" fill="#35505e">${t}</text>`;
  });
  daten.felder.forEach((f) => {
    const e = punkt(f.winkel, R), l = punkt(f.winkel, R + 16);
    s += `<line x1="0" y1="0" x2="${z(e[0])}" y2="${z(e[1])}" stroke="#9fb3bf" stroke-width="1"/>`;
    s += `<text x="${z(l[0])}" y="${z(l[1] + 7)}" text-anchor="${l[0] > 0 ? 'start' : 'end'}" font-size="20" font-weight="600" fill="#0b2b3d" class="kt-achse">${f.name}</text>`;
  });
  const reihenfolge = daten.felder.map((f, i) => i).sort((a, b) => daten.felder[a].winkel - daten.felder[b].winkel);
  const poly = reihenfolge.map((i) => punkt(daten.felder[i].winkel, (R * werte[i]) / 100).map(z).join(',')).join(' ');
  s += `<polygon points="${poly}" fill="#00476e" fill-opacity=".2" stroke="#00476e" stroke-width="2.5" stroke-linejoin="round"/>`;
  daten.felder.forEach((f, i) => {
    const d = punkt(f.winkel, (R * werte[i]) / 100);
    s += `<circle cx="${z(d[0])}" cy="${z(d[1])}" r="5.5" fill="${daten.quadranten[f.quadrant].farbe}" stroke="#fff" stroke-width="2"><title>${f.name}: ${werte[i]}</title></circle>`;
  });
  daten.quadranten.forEach((q, i) => {
    s += `<text x="${ecken[i][0]}" y="${ecken[i][1]}" text-anchor="${ecken[i][2]}" font-size="22" font-weight="700" fill="${q.text}" class="kt-achse">${q.name}</text>`;
  });
  return s + '</svg>';
}
