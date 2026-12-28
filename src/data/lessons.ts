export type LessonBlock =
  | { type: 'prose'; paragraphs: string[] }
  | { type: 'heading'; text: string }
  | { type: 'note'; text: string }
  | { type: 'vocab'; items: string[] }
  | { type: 'columns'; headers: string[]; rows: string[][] }
  | { type: 'verbs'; title: string; entries: { lemma: string; forms: string }[] }
  | { type: 'verbTable'; title: string; headers: string[]; rows: string[][] };

export type Lesson = {
  number: number;
  title: string;
  sponsorId?: string;
  /** Per-lesson CEFR / Curzio level, when it differs from the series label. */
  levelLabel?: string;
  /** Short lead shown on the lesson page. */
  summary?: string;
  /** Public path to the printable PDF, when the lesson is published as a PDF. */
  pdf?: string;
  blocks?: LessonBlock[];
};

export type LessonSeries = {
  id: string;
  title: string;
  shortTitle: string;
  levelLabel: string;
  description: string;
  sortOrder: number;
  status: 'published' | 'coming';
  lessons: Lesson[];
};

export const seriesList: LessonSeries[] = [
  {
    id: 'in-vacanza',
    title: 'Parliamo Italiano in vacanza',
    shortTitle: 'In Vacanza',
    levelLabel: 'Livello facile · Easy Level',
    description:
      'Phrases and vocabulary for a trip to Italy — greetings, bags, airports, a first night in Rome, then a camper journey through Abruzzo.',
    sortOrder: 1,
    status: 'published',
    lessons: [
      {
        number: 1,
        title: 'In vacanza',
        sponsorId: 'chiappetta',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua prima lezione di italiano prima di andare in vacanza. Fare le vacanze in Italia è molto divertente, ma bisogna sempre essere pronti per dei problemi.',
              'Quali frasi devi memorizzare? Cosa devi preparare in caso di necessità?',
            ],
          },
          {
            type: 'heading',
            text: 'Comunicare con italiani che non parlano inglese',
          },
          {
            type: 'columns',
            headers: ['con adulti / con rispetto', 'con bambini / amici'],
            rows: [
              ['Il saluto: buongiorno', 'ciao'],
              ['buona sera', ''],
            ],
          },
          {
            type: 'note',
            text: 'Attenzione: buongiorno dalla mattina alla sera — circa le 17. Buona sera dopo le 17. Buona notte — solo prima di andare a letto.',
          },
          {
            type: 'heading',
            text: 'I numeri',
          },
          {
            type: 'prose',
            paragraphs: [
              'uno – due – tre – quattro – cinque – sei – sette – otto – nove – dieci – undici – dodici',
              'Che ora è / che ore sono? È la una — sono le due, sono le tre.',
              'Sono le dodici o è mezzogiorno o è mezzanotte.',
            ],
          },
          {
            type: 'heading',
            text: 'Dopo il saluto',
          },
          {
            type: 'columns',
            headers: ['con adulti / con rispetto', 'con bambini / amici'],
            rows: [
              ['Scusi, ho bisogno di aiuto', 'scusa, aiutami per favore'],
              ['È del posto?', 'Sei di qui, sei del posto?'],
              ['Parlo poco italiano, parli lentamente per favore', 'parla lentamente, ti prego'],
              ['ripeta per cortesia', 'ripeti, ti prego'],
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'l’uomo adulto',
              'la donna adulta',
              'il bambino',
              'la bambina',
              'signore',
              'signora',
              'il ragazzo',
              'la ragazza',
            ],
          },
          {
            type: 'verbs',
            title: 'Verbi imperativi',
            entries: [
              { lemma: 'Parlare (308)', forms: 'parla · parli' },
              { lemma: 'Dire (134)', forms: 'dimmi · mi dica' },
              { lemma: 'Ripetere (384)', forms: 'ripeti · ripeta' },
              { lemma: 'Aiutare (21)', forms: 'aiutami p.f. · mi aiuti per favore' },
              { lemma: 'Scusare (413)', forms: 'scusami · mi scusi' },
            ],
          },
          {
            type: 'verbTable',
            title: 'Verbi presente indicativo',
            headers: ['', 'io', 'tu', 'lui/lei'],
            rows: [
              ['Abitare (5)', 'abito', 'abiti', 'abita'],
              ['Partire (310)', 'parto', 'parti', 'parte'],
              [
                'Passeggiare (312)',
                'passeggio con te',
                'passeggi con me',
                'passeggia con lui / con lei',
              ],
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Il bagaglio',
        sponsorId: 'zarletti',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua seconda lezione di italiano prima di andare in vacanza. Fare le vacanze in Italia è molto divertente, ma bisogna sempre essere pronti per dei problemi, forse con i bagagli?',
              'Quali frasi devi memorizzare? Cosa devi preparare in caso di necessità?',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'Il bagaglio a mano',
              'i bagagli',
              'la valigia',
              'le valigie che vanno in stiva',
              'La borsa',
              'la borsetta',
              'il sacco',
              'L’aereo atterra in anticipo',
              'atterra puntualmente',
              'l’aereo atterra in ritardo',
              'Le valigie si ritirano nell’Area Ritiro Bagagli',
              'Le valigie sono sul nastro trasportatore',
              'il carosello dei bagagli',
              'Dove si può reclamare la perdita del bagaglio?',
              'Non trovo la mia valigia!',
              'Sai descrivere la tua valigia?',
              'La mia valigia è nera o è blu? No, la mia valigia è rossa.',
              'Di che materiale è fatta? È fatta di fibra lucida? Di metallo? Di tessuto Nylon?',
              'Che forma ha? È piccola o grande? È lunga o corta?',
              'La tua valigia ha le rotelle?',
              'La mia valigia ha un’etichetta con il mio nome e numero di telefono.',
              'Posso lasciare i bagagli in deposito?',
              'Dov’è il deposito dei bagagli?',
            ],
          },
          {
            type: 'verbTable',
            title: 'Verbi ausiliari',
            headers: ['', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [
              ['Essere (171)', 'sono', 'sei', 'è', 'siamo', 'siete', 'sono'],
              ['Avere (49)', 'ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'],
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Dopo aver ritirato il bagaglio',
        sponsorId: 'zarletti',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua terza lezione di italiano prima di andare in vacanza. Dove arrivi? A Roma, a Milano, o in un aeroporto più piccolo? Venezia, Bergamo, Torino, Tortolì (Sardegna), Palermo o Catania (Sicilia), Lamezia Terme (Calabria)?',
              'Cosa vuoi fare appena dopo il ritiro del bagaglio? Vuoi andare subito in albergo o vuoi fare una passeggiata? Lasci il bagaglio in deposito all’aeroporto o in stazione ferroviaria.',
              'Noleggi una vettura o prendi un tassì? O prendi il treno o l’autobus?',
              'Troviamo un ristorante, o una trattoria per un pranzetto, o mangiamo uno spuntino in un bar?',
              'Cosa vuoi mangiare? Un panino, una pizza, un piatto di pasta?',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'L’uscita dell’aeroporto',
              'il tassì',
              'l’autobus',
              'il treno',
              'La periferia',
              'il centro città',
            ],
          },
          {
            type: 'verbTable',
            title: 'Verbi modali',
            headers: ['', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [
              ['Dovere (156)', 'devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'],
              ['Potere (331)', 'posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'],
              ['Volere (498)', 'voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'],
            ],
          },
          {
            type: 'note',
            text: 'Attenzione: «L’erba voglio non esiste nemmeno nel giardino del re!» È più cortese esprimere un desiderio con il verbo volere al condizionale.',
          },
          {
            type: 'verbTable',
            title: 'Volere — condizionale',
            headers: ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [['vorrei', 'vorresti', 'vorrebbe', 'vorremmo', 'vorreste', 'vorrebbero']],
          },
        ],
      },
      {
        number: 4,
        title: 'Il primo pranzo',
        sponsorId: 'sallese',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Missed connection in Rome: find a room, get into the city, and sit down for a first meal.',
        pdf: '/lessons/A1-Vacanza_4.pdf',
      },
      {
        number: 5,
        title: 'Cerchiamo una stanza per una notte',
        sponsorId: 'chiappetta',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Look for an inexpensive room in central Rome for one night before the flight to Sardinia.',
        pdf: '/lessons/A1-Vacanza_5.pdf',
      },
      {
        number: 6,
        title: 'Cerchiamo un ristorante',
        sponsorId: 'zarletti',
        levelLabel: 'A1 · Livello facile',
        summary:
          'You have a room in Rome and you are hungry: choose a restaurant, order, and ask for the bill.',
        pdf: '/lessons/A1-Vacanza_6.pdf',
      },
      {
        number: 7,
        title: 'Dopo cena',
        sponsorId: 'zarletti',
        levelLabel: 'A1 · Livello facile',
        summary:
          'After dinner, walk the center, look for shops, and find your way back to the hotel.',
        pdf: '/lessons/A1-Vacanza_7.pdf',
      },
      {
        number: 8,
        title: 'Cambiamo idea',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Change of plan: rent a camper in Rome instead of flying on to Sardinia.',
        pdf: '/lessons/A1-Vacanza_8.pdf',
      },
      {
        number: 9,
        title: 'In autostrada',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Leave Rome on the A24/A25 toward Abruzzo, with road signs, Telepass, and a stop for cappuccino.',
        pdf: '/lessons/A1-Vacanza_9.pdf',
      },
      {
        number: 10,
        title: 'Una passeggiata in montagna',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'A mountain walk from the Volpe Rossa camper area up to Castel Mancino above Pescasseroli.',
        pdf: '/lessons/A1-Vacanza_10.pdf',
      },
      {
        number: 11,
        title: 'La contrada di Rizzacorno',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Drive to visit Nunzia in the contrada of Rizzacorno, a hamlet of Lanciano.',
        pdf: '/lessons/A1-Vacanza_11.pdf',
      },
      {
        number: 12,
        title: 'Aperitivo da Nunzia',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Arrive at Nunzia’s house for an aperitivo before lunch. Also listed under Al ristorante.',
        pdf: '/lessons/A1-Vacanza_12.pdf',
      },
      {
        number: 13,
        title: 'A pranzo con Nunzia',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Lunch at Nando’s trattoria: reserve a table, order, and toast the meal. Also listed under Al ristorante.',
        pdf: '/lessons/A1-Vacanza_13.pdf',
      },
    ],
  },
  {
    id: 'per-gioco',
    title: 'Parliamo Italiano per gioco',
    shortTitle: 'Per gioco',
    levelLabel: 'Livello facile · Easy Level',
    description: 'Italian for fun — coming soon.',
    sortOrder: 2,
    status: 'coming',
    lessons: [],
  },
  {
    id: 'per-cantare',
    title: 'Parliamo Italiano per cantare o per pregare',
    shortTitle: 'Per pregare',
    levelLabel: 'A1–B1 · Various levels',
    description:
      'Italian through prayer — the Sign of the Cross and the Our Father. Lessons 1 and 2 are A1; lesson 3 is B1.',
    sortOrder: 3,
    status: 'published',
    lessons: [
      {
        number: 1,
        title: 'Il segno della croce',
        sponsorId: 'giuseppe',
        levelLabel: 'A1 · Livello facile',
        summary: 'Begin prayer with the Sign of the Cross, then learn the family and prayer vocabulary around it.',
        pdf: '/lessons/A1-Segno_della_Croce.pdf',
      },
      {
        number: 2,
        title: 'Padre Nostro',
        sponsorId: 'giuseppe',
        levelLabel: 'A1 · Livello facile',
        summary: 'Learn the most common Our Father without changes, with vocabulary and imperative verbs.',
        pdf: '/lessons/A1-PadreNostro_1.pdf',
      },
      {
        number: 3,
        title: 'Padre Nostro — versioni alternative',
        sponsorId: 'giuseppe',
        levelLabel: 'B1 · Livello medio',
        summary:
          'Compare alternate wordings of the Our Father and talk about whether a prayer must always be recited the same way.',
        pdf: '/lessons/B1-PadreNostro_2.pdf',
      },
    ],
  },
  {
    id: 'in-cucina',
    title: 'Parliamo Italiano in cucina o al ristorante',
    shortTitle: 'Al ristorante',
    levelLabel: 'A1 · Livello facile',
    description:
      'Restaurant Italian — aperitivo at a friend’s house, then lunch at a trattoria. These are the same PDFs as In Vacanza lessons 12 and 13.',
    sortOrder: 4,
    status: 'published',
    lessons: [
      {
        number: 1,
        title: 'Aperitivo da Nunzia',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Arrive for an aperitivo before lunch. Same lesson as In Vacanza 12.',
        pdf: '/lessons/A1-Vacanza_12.pdf',
      },
      {
        number: 2,
        title: 'A pranzo con Nunzia',
        sponsorId: 'lamacchia',
        levelLabel: 'A1 · Livello facile',
        summary:
          'Order lunch at the trattoria and share the meal. Same lesson as In Vacanza 13.',
        pdf: '/lessons/A1-Vacanza_13.pdf',
      },
    ],
  },
  {
    id: 'per-lavoro',
    title: 'Parliamo Italiano per lavoro o per studiare',
    shortTitle: 'Per lavoro o studiare',
    levelLabel: 'Medium Level',
    description: 'Work and study Italian — coming soon.',
    sortOrder: 5,
    status: 'coming',
    lessons: [],
  },
  {
    id: 'cittadinanza',
    title: 'Parliamo Italiano per residenza o cittadinanza',
    shortTitle: 'Residenza / Cittadinanza',
    levelLabel: 'Special focus',
    description:
      'Permesso di residenza in Italia or Switzerland, or Italian / Swiss citizenship — coming soon.',
    sortOrder: 6,
    status: 'coming',
    lessons: [],
  },
  {
    id: 'dialett',
    title: 'Parliamo nell’Antica Lingua Insubrica, Dialétt Ticines',
    shortTitle: 'Dialétt Ticines',
    levelLabel: 'Advanced · Dialect',
    description: 'Ticinese dialect — challenging pronunciation and writing — coming soon.',
    sortOrder: 7,
    status: 'coming',
    lessons: [],
  },
];

export function getSeries(id: string): LessonSeries | undefined {
  return seriesList.find((s) => s.id === id);
}

export function getPublishedSeries(): LessonSeries[] {
  return seriesList.filter((s) => s.status === 'published');
}

export function getLesson(
  seriesId: string,
  number: number
): { series: LessonSeries; lesson: Lesson; index: number } | undefined {
  const series = getSeries(seriesId);
  if (!series) return undefined;
  const index = series.lessons.findIndex((l) => l.number === number);
  if (index === -1) return undefined;
  return { series, lesson: series.lessons[index], index };
}

export function lessonPath(seriesId: string, number: number): string {
  return `/lessons/${seriesId}/${number}`;
}

export function seriesPath(seriesId: string): string {
  return `/lessons/${seriesId}`;
}
