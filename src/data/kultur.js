// Entwicklungsmodell Unternehmenskultur und Kulturdiagnose.
// Quelle: Konzept «Kulturdiagnose und Entwicklungsmodell Unternehmenskultur», Stand 28. November 2026.

export const quadranten = [
  {
    name: 'Wir wollen',
    farbe: '#00476e',
    text: '#00476e',
    journal: '/journal/die-vision-in-der-krise',
    felder: [
      ['Vision', 'Gemeinsames Zukunftsbild, das Orientierung und Sinn gibt'],
      ['Strategie', 'Klare Ziele und Prioritäten, die im Alltag gelten'],
      ['Struktur', 'Rollen, Zuständigkeiten, Abläufe und Entscheidungswege'],
    ],
  },
  {
    name: 'Wir sollen',
    farbe: '#6cb42d',
    text: '#3f7a12',
    journal: '/journal/kulturrevolution-in-12-schritten',
    felder: [
      ['Werte', 'Verhalten, das erwartet und vorgelebt wird'],
      ['Kommunikation', 'Information, Offenheit und Feedback'],
      ['Zusammenarbeit', 'Miteinander im Team und über Bereichsgrenzen'],
    ],
  },
  {
    name: 'Wir dürfen',
    farbe: '#00998e',
    text: '#00766e',
    journal: '/journal/wir-duerfen-entfesseln',
    felder: [
      ['Kompetenz', 'Fachwissen stärken und Entwicklung ermöglichen'],
      ['Befähigung', 'Potenziale freisetzen und Hindernisse abbauen'],
      ['Engagement', 'Motivation durch Sinn, Anerkennung und Gemeinschaft'],
    ],
  },
  {
    name: 'Wir können',
    farbe: '#2f7fb5',
    text: '#1f6696',
    journal: '/journal/kultur-als-erfolgsfaktor',
    felder: [
      ['Lernfähigkeit', 'Aus Erfahrung lernen und Wissen teilen'],
      ['Veränderungswille', 'Bereitschaft, Bestehendes in Frage zu stellen'],
      ['Umsetzungsstärke', 'Beschlossenes zuverlässig zu Ende bringen'],
    ],
  },
];

export const teile = [
  {
    name: 'Selbsttest',
    zweck: 'Erkennen, ob eine Diagnose nötig ist',
    text: '48 Aussagen, rund 10 Minuten, eine Person. Du siehst deine Sicht auf die zwölf Handlungsfelder im Spiderweb und die drei Felder mit dem grössten Bedarf.',
    link: ['/kultur-selbsttest', 'Selbsttest starten'],
  },
  {
    name: 'Begleitete Kulturdiagnose',
    zweck: 'Die Kultur im Team oder Unternehmen fundiert erheben',
    text: '144 Aussagen zum Ist, das Soll pro Feld und drei offene Fragen, anonym vom ganzen Team ausgefüllt. Dazu Interviews und die Sichtung von Dokumenten. Das Spiderweb zeigt Ist und Soll, die Streuung im Team und wo Führung und Mitarbeitende es unterschiedlich sehen.',
  },
  {
    name: 'Entwicklungsmodell',
    zweck: 'Vom Befund zur Massnahme',
    text: 'Jedes Feld erhält einen von vier Reifegraden. Daraus leiten wir Massnahmen für höchstens drei Felder pro Zyklus ab. Weniger Felder, dafür mit Wirkung.',
  },
];

export const reifegrade = [
  ['Zufällig', '0 bis 39', 'Das Feld ist kein Thema. Was gut läuft, hängt an einzelnen Personen.'],
  ['Erkannt', '40 bis 59', 'Das Feld ist als Thema erkannt. Es gibt Absichten und erste Ansätze, die Wirkung ist lückenhaft.'],
  ['Gelebt', '60 bis 79', 'Das Feld ist im Alltag der meisten spürbar. Es gibt klare Regeln und Routinen.'],
  ['Verankert', '80 bis 100', 'Das Feld trägt sich selbst. Das Team hält es ohne Anstoss von oben aufrecht und entwickelt es weiter.'],
];

export const ablauf = [
  ['Kontakt', 'Erstes Gespräch mit Kennenlernen. Kontext klären und Vertrauen aufbauen. Unverbindlich.'],
  ['Vereinbarung', 'Fragestellung, Erwartungen und Ziel klären. Wir legen fest, wer den Fragebogen ausfüllt, wie viele Interviews es braucht und welche Dokumente ich sichte.'],
  ['Erhebung von Ist und Soll', 'Fragebogen im Team, Interviews und Dokumentensichtung. Die Resultate besprechen wir im Workshop am Spiderweb.'],
  ['Massnahmenkatalog', 'Reifegrad pro Feld bestimmen, höchstens drei Felder auswählen und Massnahmen ableiten.'],
  ['Umsetzung', 'Definierte Handlungen ausführen, Interventionen, Übungen und Transfer.'],
  ['Review', 'Messung im Team wiederholen und mit der ersten vergleichen. Aufwand und Hürden prüfen, nächste Schritte ableiten.'],
  ['Abschluss', 'Vorher und Nachher im Spiderweb. Gegenseitiges Feedback und formale Beendigung des Kontrakts.'],
];
