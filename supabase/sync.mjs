// Schreibt den Auszug der Testdaten, den die Edge Function für die E-Mail braucht.
import { readFileSync, writeFileSync } from 'node:fs';
const d = JSON.parse(readFileSync(new URL('../src/data/kulturtest.json', import.meta.url), 'utf8'));
const aus = {
  quadranten: d.quadranten.map((q) => q.name),
  blickwinkel: d.blickwinkel,
  stufen: d.stufen,
  felder: d.felder.map((f) => ({ name: f.name, stufen: f.stufen, schritte: f.schritte })),
};
writeFileSync(new URL('./functions/kulturtest/daten.json', import.meta.url), JSON.stringify(aus) + '\n');
