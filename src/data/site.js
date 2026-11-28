export const kontakt = {
  tel: '+41 79 103 57 52',
  telLink: '+41791035752',
  mail: 'ptributsch@tricomm.ch',
  strasse: 'Flaachtalstrasse 8c',
  ort: '8412 Hünikon',
  uid: 'CHE-373.864.340',
};

export const saeulen = {
  coaching: { name: 'Coaching', fuer: 'Für dich als Person und das Team.', href: '/coaching' },
  consulting: { name: 'Consulting', fuer: 'Für Strategie, Prozesse und Projekte.', href: '/consulting' },
  culture: { name: 'Culture', fuer: 'Für dein Unternehmen.', href: '/culture' },
};

export const formen = [
  { name: 'Einzel- und Gruppencoaching', saeule: 'coaching', href: '/coaching' },
  { name: 'Walking. Talking. Coaching.', saeule: 'coaching', href: '/walking-talking-coaching' },
  { name: 'Beratungsmandat', saeule: 'consulting', href: '/consulting#beratungsmandat' },
  { name: 'Projektmanagement', saeule: 'consulting', href: '/consulting#projektmanagement' },
  { name: 'Verwaltungsratsmandat', saeule: 'consulting', href: '/consulting#verwaltungsrat' },
  { name: 'Schulung im Mandat', saeule: 'consulting', href: '/consulting#schulung' },
  { name: 'Teamentwicklung draussen', saeule: 'coaching', href: '/coaching#teamentwicklung' },
  { name: 'Kulturdiagnose', saeule: 'culture', href: '/culture#kulturdiagnose' },
];

const f = (name) => formen.find((x) => x.name === name);

export const themen = [
  {
    slug: 'startup',
    name: 'Startup',
    kurz: 'Von der Idee zur ersten Version. Mit der Erfahrung aus eigenen Gründungen.',
    bild: '/img/eis.webp',
    bildAlt: 'Eiskletterer im Vorstieg an einem gefrorenen Wasserfall',
    lead: 'Ein Startup ist kein kleines Unternehmen. Es ist die Suche nach etwas, das funktioniert. Ich begleite dich auf dieser Suche, weil ich sie selbst mehrmals gemacht habe.',
    absaetze: [
      'Ich habe eigene Firmen gegründet und mitgegründet: die triCOMM GmbH, die JMTP GmbH und die LV4E AG, die ich acht Jahre als Verwaltungsratspräsident geführt habe. Heute baue ich mit alpinGURU und Opisometer zwei Apps auf, vom ersten Problem bis zur Beta.',
      'Ich weiss deshalb, wie sich die Fragen anfühlen, die am Anfang stehen: Was ist das eigentliche Problem? Was bauen wir zuerst? Wer macht was, wenn alle alles machen? Und wie bleibt ein Gründerteam ein Team, wenn es eng wird?',
    ],
    formen: [
      [f('Einzel- und Gruppencoaching'), 'Für Gründerinnen und Gründer, die einen Gesprächspartner von aussen brauchen.'],
      [f('Beratungsmandat'), 'Für Geschäftsmodell, Aufbau und die nächsten Schritte.'],
      [f('Projektmanagement'), 'Wenn aus der Idee ein Produkt werden soll und jemand den Weg dorthin führen muss.'],
      [f('Verwaltungsratsmandat'), 'Wenn dein Startup einen Verwaltungsrat braucht, der mitdenkt und anpackt.'],
      [f('Teamentwicklung draussen'), 'Für Gründerteams, die wissen wollen, wie sie unter Druck zusammenarbeiten.'],
    ],
    beleg: { text: 'Wie ein Vorhaben bei mir entsteht, siehst du an meinen eigenen Projekten.', href: '/projekte', label: 'Zu den Projekten' },
  },
  {
    slug: 'digitalisierung',
    name: 'Digitalisierung',
    kurz: 'Werkzeuge einführen, die im Alltag wirklich genutzt werden.',
    bild: '/img/grat.webp',
    bildAlt: 'Felsgrat über einem Wolkenmeer, von einer Seite zieht Nebel auf',
    lead: 'Digitalisierung scheitert selten an der Technik. Sie scheitert daran, dass Menschen ein neues Werkzeug bekommen, aber niemand mit ihnen geklärt hat, wozu.',
    absaetze: [
      'Bei der UBS habe ich die Schnittstelle zwischen Geschäft und IT geführt, zuletzt als Verantwortlicher für das Change-Portfolio und Business Technology im Wealth Management. Die Digitalisierung von Produkten und Prozessen gehört seit Jahren zu meiner Arbeit.',
      'Neue Zusammenarbeitsformen und Technologien einfach so einzuführen, wird nur bedingt funktionieren. Die Unternehmenskultur muss bereit sein, einen solchen Wandel mitzutragen. Darum schaue ich zuerst auf die Menschen und die Abläufe und erst dann auf die Werkzeuge.',
    ],
    formen: [
      [f('Beratungsmandat'), 'Für die Frage, was digital werden soll und was besser bleibt, wie es ist.'],
      [f('Projektmanagement'), 'Für die Einführung, vom Entscheid bis zum Alltag.'],
      [f('Schulung im Mandat'), 'Damit die Menschen, die damit arbeiten, es auch können und wollen.'],
      [f('Kulturdiagnose'), 'Wenn du wissen willst, ob deine Organisation für den Wandel bereit ist.'],
      [f('Einzel- und Gruppencoaching'), 'Für Führungskräfte, die ihr Team durch die Veränderung führen.'],
    ],
    beleg: { text: 'Warum Kultur vor der Technik kommt, habe ich im Journal beschrieben.', href: '/journal/fruehstueck-in-der-krise', label: 'Frühstück in der Krise' },
  },
  {
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    kurz: 'Herausfinden, wo AI in deinem Betrieb Arbeit abnimmt, und es umsetzen.',
    bild: '/img/firn.webp',
    bildAlt: 'Verschneiter Firngrat mit spitzem Gipfel vor tiefblauem Himmel',
    lead: 'Über AI wird viel geredet. Ich arbeite jeden Tag damit. alpinGURU und Opisometer baue ich mit AI-Werkzeugen, und ich sage das offen.',
    absaetze: [
      'So sind zwei Plattformen entstanden, die in der Beta laufen und von echten Menschen getestet werden. Das zeigt, was heute möglich ist, wenn man weiss, was man will, und sauber arbeitet.',
      'Genau diese Erfahrung bringe ich mit: nicht die Theorie, was AI einmal können wird, sondern die Praxis, was sie heute kann, wo sie Fehler macht und wie man damit umgeht.',
    ],
    formen: [
      [f('Beratungsmandat'), 'Wir finden heraus, wo AI in deinem Betrieb wirklich Arbeit abnimmt.'],
      [f('Projektmanagement'), 'Ich setze ein AI-Vorhaben mit dir um, vom ersten Versuch bis zum Betrieb.'],
      [f('Schulung im Mandat'), 'Ich bringe deinem Team bei, mit AI-Werkzeugen sicher und selbstständig zu arbeiten.'],
      [f('Verwaltungsratsmandat'), 'Für Gremien, die das Thema nicht delegieren, sondern verstehen wollen.'],
      [f('Einzel- und Gruppencoaching'), 'Für Führungskräfte, die ihren eigenen Umgang mit AI finden wollen.'],
    ],
    beleg: { text: 'Die beiden Apps kannst du dir ansehen und ausprobieren.', href: '/projekte', label: 'Zu den Projekten' },
  },
  {
    slug: 'prozessoptimierung',
    name: 'Prozessoptimierung',
    kurz: 'Abläufe vereinfachen, bevor man sie digitalisiert.',
    bild: '/img/spur.webp',
    bildAlt: 'Aufstiegsspur im Schnee in einem Hochtal, im Vordergrund der Schatten eines Skitourengängers',
    lead: 'Schlanke, intuitive Prozesse reduzieren Reibungsverluste und geben den Mitarbeitenden die Freiheit, sich auf das Wesentliche zu konzentrieren.',
    absaetze: [
      'Die Struktur einer Organisation wuchert über die Jahre. Jede Ausnahme bekommt ihre Regel, jede Regel ihr Formular. Irgendwann arbeitet das Team für den Prozess statt umgekehrt.',
      'Bei Raiffeisen Schweiz habe ich Projekte in der Restrukturierung geleitet, bei der UBS ein Team von zehn Business Consultants geführt. Ich gehe Abläufe mit den Menschen durch, die sie täglich ausführen. Sie wissen meistens schon, wo es klemmt. Meine Aufgabe ist, daraus eine Lösung zu machen, die hält.',
    ],
    formen: [
      [f('Beratungsmandat'), 'Abläufe aufnehmen, hinterfragen und neu aufsetzen.'],
      [f('Projektmanagement'), 'Die Umsetzung begleiten, bis der neue Ablauf sitzt.'],
      [f('Schulung im Mandat'), 'Das Team in den neuen Abläufen schulen.'],
      [f('Kulturdiagnose'), 'Wenn Prozesse immer wieder zurückfallen, liegt es selten am Prozess.'],
    ],
    beleg: { text: 'Wie Befähigung und einfache Prozesse zusammenhängen, steht im Journal.', href: '/journal/wir-duerfen-entfesseln', label: '«Wir dürfen» entfesseln' },
  },
];

export const prozess = [
  ['Kontakt', 'Erstes Gespräch mit Kennenlernen. Kontext klären und Vertrauen aufbauen. Unverbindlich.'],
  ['Vereinbarung', 'Klärung der Fragestellung und der Erwartungen. Zielsetzung, Planung und Strukturierung.'],
  ['Analyse', 'Ursachen und Symptome erforschen. Potenzial und Blockaden analysieren. Soll und Ist herausarbeiten.'],
  ['Lösungsfindung', 'Ausarbeitung von Handlungsoptionen. Unterstützung zur Selbsthilfe.'],
  ['Umsetzung', 'Handlungen ausführen, Interventionen, Übungen und Transfer.'],
  ['Review', 'Zielerreichung kontrollieren. Erfolgsmessung, Aufwand und Hürden. Ableitung neuer Handlungsschritte.'],
  ['Abschluss', 'Gegenseitiges Feedback. Bewertung des Prozesses. Formale Beendigung des Kontrakts.'],
];

// Kacheln ohne eigene Themenseite. Die Detailseiten folgen spaeter.
export const themenWeitere = [
  { name: 'Schulungen', kurz: 'Schulungskonzepte erarbeiten und die Schulung auf Wunsch gleich selbst halten.', href: '/kontakt?thema=Schulung' },
  { name: 'Finanzielle Führung', kurz: 'Zahlen verstehen und damit führen. Mit einem Master in Corporate Finance.', href: '/kontakt?thema=Finanzielle%20F%C3%BChrung' },
];
