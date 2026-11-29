// Kultur-Selbsttest von tricomm.ch: Code per E-Mail, Bestätigung, Versand des Resultats.
//
// Aktionen (POST, JSON):
//   { aktion: 'status' }                                 sagt, ob der Mailversand eingerichtet ist
//   { aktion: 'anonym', antworten }                      speichert Antworten ohne Adresse (solange kein Mailversand läuft)
//   { aktion: 'start', email, einwilligung, antworten }  speichert die Anfrage und schickt einen sechsstelligen Code
//   { aktion: 'pruefen', id, code }                      prüft den Code und schickt das Resultat an die Person und an triCOMM
//
// Geheimnisse der Funktion (im Supabase-Dashboard gesetzt, nie im Code):
//   RESEND_API_KEY     Schlüssel von resend.com. Fehlt er, antwortet 'start' mit ohneMail: true.
//   KULTURTEST_FROM    Absender, Standard "triCOMM <website@tricomm.ch>" (Domain muss bei Resend verifiziert sein)
//   KULTURTEST_KOPIE   Empfänger der Kopie, Standard ptributsch@tricomm.ch
// SUPABASE_URL und SUPABASE_SERVICE_ROLE_KEY stellt Supabase selbst bereit.
//
// daten.json ist ein Auszug aus src/data/kulturtest.json (npm run kulturtest:sync).

import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import daten from './daten.json' with { type: 'json' };

const ERLAUBT = ['https://www.tricomm.ch', 'https://tricomm.ch', 'https://tricomm-website.vercel.app'];
const GUELTIG_MINUTEN = 15;
const MAX_VERSUCHE = 5;
const MAX_PRO_ADRESSE_STUNDE = 3;
const MAX_PRO_TAG = 200;
const MAX_ANONYM_PRO_TAG = 500;

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

const auf100 = (m: number) => Math.round(((m - 1) / 5) * 100);
const stufeVon = (w: number) => (w < 40 ? 0 : w < 60 ? 1 : w < 80 ? 2 : 3);
// Branche und Grösse: kurze Texte aus der Auswahl am Anfang des Tests.
const kurz = (v: unknown) => String(v || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 60) || null;

function auswerten(a: number[][]) {
  const felder = a.map((x, i) => {
    let tief = 0;
    for (let k = 1; k < 4; k++) if (x[k] < x[tief]) tief = k;
    const wert = auf100((x[0] + x[1] + x[2] + x[3]) / 4);
    return { i, wert, stufe: stufeVon(wert), tief };
  });
  const quadranten = [0, 1, 2, 3].map((q) => {
    let s = 0;
    for (let i = q * 3; i < q * 3 + 3; i++) s += a[i][0] + a[i][1] + a[i][2] + a[i][3];
    return auf100(s / 12);
  });
  const blickwinkel = [0, 1, 2, 3].map((k) => auf100(a.reduce((s, x) => s + x[k], 0) / 12));
  const bedarf = felder.slice().sort((x, y) => x.wert - y.wert || x.i - y.i).slice(0, 3);
  return { felder, quadranten, blickwinkel, bedarf };
}

function antwortenGueltig(a: unknown): a is number[][] {
  return Array.isArray(a) && a.length === 12 &&
    a.every((x) => Array.isArray(x) && x.length === 4 && x.every((v) => Number.isInteger(v) && v >= 1 && v <= 6));
}

async function hash(text: string) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
}

function neuerCode() {
  const z = new Uint32Array(1);
  crypto.getRandomValues(z);
  return String(100000 + (z[0] % 900000));
}

async function mail(an: string, betreff: string, text: string, antwortAn?: string) {
  const key = Deno.env.get('RESEND_API_KEY');
  if (!key) return false;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: Deno.env.get('KULTURTEST_FROM') || 'triCOMM <website@tricomm.ch>',
      to: [an],
      reply_to: antwortAn,
      subject: betreff,
      text,
    }),
  });
  if (!r.ok) console.error('Resend', r.status, await r.text());
  return r.ok;
}

function resultatText(a: number[][]) {
  const r = auswerten(a);
  const z: string[] = [];
  z.push('Die vier Quadranten (0 bis 100)');
  daten.quadranten.forEach((q, i) => z.push(`  ${q}: ${r.quadranten[i]}`));
  z.push('', 'Die zwölf Handlungsfelder');
  r.felder.forEach((f) => z.push(`  ${daten.felder[f.i].name}: ${f.wert}, Stufe ${f.stufe + 1} ${daten.stufen[f.stufe]}`));
  z.push('', 'Die drei Felder mit dem grössten Bedarf');
  r.bedarf.forEach((b) => {
    const f = daten.felder[b.i];
    z.push('', `${f.name} (Wert ${b.wert}, Stufe ${b.stufe + 1} ${daten.stufen[b.stufe]})`);
    z.push(`  Heute: ${f.stufen[b.stufe]}`);
    z.push(`  Es liegt vor allem an: ${daten.blickwinkel[b.tief]}`);
    z.push(`  Erster Schritt: ${f.schritte[b.tief]}`);
  });
  return { text: z.join('\n'), werte: r };
}

Deno.serve(async (req: Request) => {
  const herkunft = req.headers.get('origin') || '';
  const cors: Record<string, string> = {
    'Access-Control-Allow-Origin': ERLAUBT.includes(herkunft) ? herkunft : ERLAUBT[0],
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
  const antwort = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (req.method !== 'POST') return antwort(405, { ok: false, fehler: 'Nur POST ist erlaubt.' });

  let b: Record<string, unknown> = {};
  try { b = await req.json(); } catch { /* leer */ }

  try {
    if (b.aktion === 'status') return antwort(200, { ok: true, mail: Boolean(Deno.env.get('RESEND_API_KEY')) });

    if (b.aktion === 'anonym') {
      if (!antwortenGueltig(b.antworten)) return antwort(400, { ok: false, fehler: 'Die Antworten sind unvollständig.' });
      const seit = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      const heute = await db.from('kulturtest_anfragen').select('id', { count: 'exact', head: true }).is('email', null).gte('erstellt_am', seit);
      if (heute.error) console.error('kulturtest anonym zaehlen', heute.error);
      let gespeichert = false;
      if ((heute.count || 0) < MAX_ANONYM_PRO_TAG) {
        const eintrag = await db.from('kulturtest_anfragen').insert({ antworten: b.antworten, werte: auswerten(b.antworten), branche: kurz(b.branche), groesse: kurz(b.groesse) });
        if (eintrag.error) console.error('kulturtest anonym speichern', eintrag.error);
        else gespeichert = true;
      }
      // Das Resultat zeigt die Seite selbst. Ein Speicherfehler soll die Person nicht aufhalten, steht aber im Protokoll.
      return antwort(200, { ok: true, gespeichert });
    }

    if (b.aktion === 'start') {
      // Honigtopf: Bots füllen dieses Feld aus, Menschen sehen es nicht.
      if (typeof b.falle === 'string' && b.falle.trim()) return antwort(200, { ok: true, id: crypto.randomUUID() });
      if (!antwortenGueltig(b.antworten)) return antwort(400, { ok: false, fehler: 'Die Antworten sind unvollständig.' });
      const email = String(b.email || '').trim().toLowerCase().slice(0, 200);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return antwort(400, { ok: false, fehler: 'Bitte gib eine gültige E-Mail-Adresse ein.' });
      if (b.einwilligung !== true) return antwort(400, { ok: false, fehler: 'Bitte bestätige die Einwilligung.' });

      const werte = auswerten(b.antworten);

      // Ohne Mailversand: Antworten ohne Adresse speichern, die Seite zeigt das Resultat direkt.
      if (!Deno.env.get('RESEND_API_KEY')) {
        const eintrag = await db.from('kulturtest_anfragen').insert({ antworten: b.antworten, werte, branche: kurz(b.branche), groesse: kurz(b.groesse) });
        if (eintrag.error) console.error('kulturtest ohne Mail speichern', eintrag.error);
        return antwort(200, { ok: false, ohneMail: true });
      }

      // Aufräumen: unbestätigte Anfragen mit Adresse nach 24 Stunden löschen.
      const gestern = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      await db.from('kulturtest_anfragen').delete().is('bestaetigt_am', null).not('email', 'is', null).lt('erstellt_am', gestern);

      const stunde = new Date(Date.now() - 3600 * 1000).toISOString();
      const proAdresse = await db.from('kulturtest_anfragen').select('id', { count: 'exact', head: true }).eq('email', email).gte('erstellt_am', stunde);
      if ((proAdresse.count || 0) >= MAX_PRO_ADRESSE_STUNDE) return antwort(429, { ok: false, fehler: 'Zu viele Versuche mit dieser Adresse. Versuch es in einer Stunde nochmals.' });
      const proTag = await db.from('kulturtest_anfragen').select('id', { count: 'exact', head: true }).not('email', 'is', null).gte('erstellt_am', gestern);
      if ((proTag.count || 0) >= MAX_PRO_TAG) return antwort(429, { ok: false, fehler: 'Im Moment sind zu viele Anfragen offen. Versuch es später nochmals.' });

      const id = crypto.randomUUID();
      const code = neuerCode();
      const eintrag = await db.from('kulturtest_anfragen').insert({
        id,
        email,
        einwilligung: true,
        code_hash: await hash(id + code),
        code_laeuft_ab: new Date(Date.now() + GUELTIG_MINUTEN * 60 * 1000).toISOString(),
        antworten: b.antworten,
        werte,
        branche: kurz(b.branche),
        groesse: kurz(b.groesse),
      });
      if (eintrag.error) throw eintrag.error;

      const gesendet = await mail(
        email,
        `Dein Code für den Kultur-Selbsttest: ${code}`,
        `Dein Code lautet ${code}.\n\nGib ihn auf tricomm.ch ein, um dein Resultat zu sehen. Er gilt ${GUELTIG_MINUTEN} Minuten.\n\nWenn du den Selbsttest nicht ausgefüllt hast, kannst du diese Nachricht ignorieren.\n\nPatrick Tributsch\ntriCOMM GmbH`,
      );
      if (!gesendet) {
        await db.from('kulturtest_anfragen').update({ email: null, code_hash: null, code_laeuft_ab: null, einwilligung: false }).eq('id', id);
        return antwort(200, { ok: false, ohneMail: true });
      }
      return antwort(200, { ok: true, id });
    }

    if (b.aktion === 'pruefen') {
      const id = String(b.id || '');
      const code = String(b.code || '').replace(/\D/g, '');
      if (!/^[0-9a-f-]{36}$/.test(id) || code.length !== 6) return antwort(400, { ok: false, fehler: 'Der Code hat sechs Ziffern.' });

      const { data: zeile } = await db.from('kulturtest_anfragen').select('*').eq('id', id).maybeSingle();
      if (!zeile || !zeile.code_hash) {
        if (zeile && zeile.bestaetigt_am) return antwort(200, { ok: true });
        return antwort(400, { ok: false, fehler: 'Der Code stimmt nicht. Fordere bitte einen neuen an.' });
      }
      if (zeile.versuche >= MAX_VERSUCHE) return antwort(429, { ok: false, fehler: 'Zu viele Fehlversuche. Fordere bitte einen neuen Code an.' });
      if (new Date(zeile.code_laeuft_ab).getTime() < Date.now()) return antwort(400, { ok: false, fehler: 'Der Code ist abgelaufen. Fordere bitte einen neuen an.' });

      if ((await hash(id + code)) !== zeile.code_hash) {
        await db.from('kulturtest_anfragen').update({ versuche: zeile.versuche + 1 }).eq('id', id);
        return antwort(400, { ok: false, fehler: 'Der Code stimmt nicht. Prüf die sechs Ziffern und versuch es nochmals.' });
      }

      await db.from('kulturtest_anfragen').update({ bestaetigt_am: new Date().toISOString(), code_hash: null }).eq('id', id);

      const kopie = Deno.env.get('KULTURTEST_KOPIE') || 'ptributsch@tricomm.ch';
      const { text } = resultatText(zeile.antworten);
      const angaben = `Branche: ${zeile.branche || 'keine Angabe'}\nGrösse: ${zeile.groesse || 'keine Angabe'}`;
      await mail(
        zeile.email,
        'Dein Resultat im Kultur-Selbsttest',
        `Danke, dass du den Kultur-Selbsttest ausgefüllt hast. Hier ist dein Resultat.\n\n${angaben}\n\n${text}\n\nDas Resultat zeigt deine persönliche Einschätzung. Ob dein Team dasselbe sieht, zeigt erst die begleitete Kulturdiagnose.\n\nWenn du darüber reden willst, antworte einfach auf diese Nachricht.\n\nPatrick Tributsch\ntriCOMM GmbH\nhttps://www.tricomm.ch`,
        kopie,
      );
      await mail(
        kopie,
        `Kultur-Selbsttest ausgefüllt: ${zeile.email}`,
        `Adresse: ${zeile.email}\n${angaben}\nZeit: ${new Date().toISOString()}\n\n${text}\n\nAntworten (12 Felder, je Haltung, Klarheit, Fähigkeit, Spielraum):\n${JSON.stringify(zeile.antworten)}`,
        zeile.email,
      );
      return antwort(200, { ok: true });
    }

    return antwort(400, { ok: false, fehler: 'Unbekannte Aktion.' });
  } catch (e) {
    console.error('kulturtest', e);
    return antwort(500, { ok: false, fehler: 'Das hat nicht geklappt. Versuch es bitte nochmals.' });
  }
});
