// Kontaktformular von tricomm.ch.
// Versand über Resend, sobald in Vercel die Umgebungsvariable RESEND_API_KEY gesetzt ist.
// Ohne Schlüssel antwortet die Funktion mit fallback: true, und die Seite öffnet das Mailprogramm.
//
// Umgebungsvariablen:
//   RESEND_API_KEY   Schlüssel von resend.com (Pflicht für den Versand)
//   CONTACT_TO       Empfänger, Standard ptributsch@tricomm.ch
//   CONTACT_FROM     Absender, Standard "triCOMM Website <website@tricomm.ch>" (Domain muss bei Resend verifiziert sein)

const sauber = (s, max) => String(s || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, fehler: 'Nur POST ist erlaubt.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // Honigtopf: Bots füllen dieses Feld aus, Menschen sehen es nicht.
  if (sauber(body.firma_website, 200)) return res.status(200).json({ ok: true });

  const name = sauber(body.name, 120);
  const email = sauber(body.email, 200);
  const telefon = sauber(body.telefon, 60);
  const thema = sauber(body.thema, 80);
  const nachricht = sauber(body.nachricht, 5000);

  if (!name || !nachricht || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, fehler: 'Bitte Name, gültige E-Mail und Nachricht angeben.' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ ok: false, fallback: true });

  const to = process.env.CONTACT_TO || 'ptributsch@tricomm.ch';
  const from = process.env.CONTACT_FROM || 'triCOMM Website <website@tricomm.ch>';
  const text = `Name: ${name}\nE-Mail: ${email}\nTelefon: ${telefon || '-'}\nThema: ${thema || '-'}\n\n${nachricht}`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Anfrage über tricomm.ch${thema ? ': ' + thema : ''}`,
        text,
        html: `<p>${html(text)}</p>`,
      }),
    });
    if (!r.ok) {
      console.error('Resend', r.status, await r.text());
      return res.status(502).json({ ok: false, fallback: true });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Kontaktformular', e);
    return res.status(502).json({ ok: false, fallback: true });
  }
}
