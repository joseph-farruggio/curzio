export type LessonBlock =
  | { type: 'prose'; paragraphs: string[] }
  | { type: 'heading'; text: string }
  | { type: 'note'; text: string }
  | { type: 'vocab'; items: string[] }
  | { type: 'columns'; headers: string[]; rows: string[][] }
  | { type: 'verbs'; title: string; entries: { lemma: string; forms: string }[] }
  | { type: 'verbTable'; title: string; headers: string[]; rows: string[][] }
  | { type: 'verse'; lines: string[] }
  | { type: 'dialogue'; turns: { speaker: string; text: string }[] };

export type Lesson = {
  /** Stable URL id. May differ from display order when later lessons are inserted. */
  number: number;
  /** Position in the series listing. Defaults to `number`. */
  order?: number;
  title: string;
  sponsorId?: string;
  /** Per-lesson CEFR / Curzio level, when it differs from the series label. */
  levelLabel?: string;
  blocks: LessonBlock[];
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
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua quarta lezione di italiano prima di andare in vacanza. Ancora sei all’aeroporto e devi decidere se restare “in zona” o prendere un mezzo per andare in centro.',
              'O prima vuoi andare a prendere la camera? Sì, perché pernottiamo a Roma. Abbiamo perso il volo per la Sardegna. A causa del ritardo perdiamo la coincidenza – il volo di coincidenza parte un paio d’ore dopo l’arrivo del volo dall’America. E tutti i voli per la Sardegna oggi sono pieni.',
              'Cerchiamo un albergo vicino all’aeroporto, o una pensioncina in centro?',
              'Andiamo in centro e cerchiamo una pensioncina a buon mercato.',
              'Lasciamo i bagagli in camera e poi mangiamo? Prima ci vestiamo per camminare in città?',
              'L’idea è di mangiare un boccone, fare una passeggiata, ambientarsi. Troviamo un ristorante o compriamo uno spuntino in un negozio di alimentari, poi ci sediamo in un parco?',
              'Troviamo una panchina libera, o ci sediamo su una panchina già occupata? Scusi, permette che mi siedo con Lei?',
              'Questa sedia è libera? Questo tavolo è libero?',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'In zona aeroporto',
              'in centro',
              'l’autobus',
              'il treno',
              'La periferia',
              'il centro città',
              'l’albergo',
              'la pensioncina',
              'Il tavolo',
              'la sedia',
              'la panchina',
            ],
          },
          {
            type: 'note',
            text: 'Verbi riflessivi: (-) il verbo non è incluso nel libro “501 ITA Verbs”.',
          },
          {
            type: 'verbTable',
            title: 'Verbi riflessivi',
            headers: ['', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [
              ['Ambientarsi (-)', 'mi ambiento', 'ti ambienti', 'si ambienta', 'ci ambientiamo', 'vi ambientate', 'si ambientano'],
              ['Sedersi (-)', 'mi siedo', 'ti siedi', 'si siede', 'ci sediamo', 'vi sedete', 'si siedono'],
              ['Vestirsi (492)', 'mi vesto', 'ti vesti', 'si veste', 'ci vestiamo', 'vi vestite', 'si vestono'],
            ],
          },
        ],
      },
      {
        number: 5,
        title: 'Cerchiamo una stanza per una notte',
        sponsorId: 'chiappetta',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua quinta lezione di italiano prima di andare in vacanza. Ancora sei all’aeroporto, ma decidi di andare in centro a Roma a cercare una pensioncina con una camera a buon mercato, per una sola notte. Domani prendi il volo per la Sardegna.',
              'Cosa stai facendo? – Sto leggendo. Cosa stai leggendo? – Sto studiando un opuscolo.',
              'Di che cosa si tratta? È un opuscolo degli alberghi in centro a Roma. Si può anche fare una ricerca con Google: “camere economiche o affittacamere a gestione familiare”.',
              'Ha una camera libera per due persone, per una notte?',
              'Possiamo vedere la camera? Ha due letti singoli o uno matrimoniale?',
              'La camera ha l’aria condizionata? Quanto costa questa camera? Mi fa uno sconto?',
              'Va bene, la prendo.',
              'Mi consiglia un ristorante o una trattoria, qui vicino?',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'L’opuscolo',
              'pensione a buon mercato',
              'strutture economiche',
              'affittacamere',
              'il letto singolo',
              'il letto matrimoniale',
            ],
          },
          {
            type: 'verbTable',
            title: 'Verbi coniugati al gerundio: stare + gerundio',
            headers: ['', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [
              ['Stare', 'sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'],
              ['Mangiare', 'sto mangiando', 'stai mangiando', 'sta mangiando', 'stiamo mangiando', 'state mangiando', 'stanno mangiando'],
            ],
          },
        ],
      },
      {
        number: 6,
        title: 'Cerchiamo un ristorante',
        sponsorId: 'zarletti',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua sesta lezione di italiano prima di andare in vacanza. Ora sei in centro a Roma, hai trovato una stanza per passare la notte, e hai fame: cerchi un ristorante o una trattoria.',
              'Il ristorante può essere specializzato – carne o pesce alla griglia, o avere un menu vegetariano.',
              'Che cucina preferisci? Cucina tradizionale, regionale romana o una pizzeria?',
              'Quando entri nel ristorante, chiedi un tavolo: per 2, per 4, o dici, sono solo / sono sola.',
              'In estate, forse cerchi un tavolo fuori, all’esterno? O meglio dentro, all’interno?',
              'Al cameriere o alla cameriera chiedi di vedere il menu. O chiedi, cosa mi consiglia?',
              'Lo Chef consiglia un piatto speciale oggi?',
              'Prima ordiniamo un antipasto, poi un primo e un secondo? Il primo può essere una pasta o un risotto. Il secondo è carne o pesce. Si finisce con il dolce.',
              'Per pagare: per favore, mi porta il conto. Pago con carta di credito.',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'Il menu',
              'il menu del vino',
              'la cucina tradizionale',
              'la cucina regionale',
              'un tavolo dentro',
              'un tavolo fuori',
            ],
          },
          {
            type: 'verbTable',
            title: 'Verbi',
            headers: ['', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [
              ['Scegliere (406)', 'scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'],
              ['Preferire (333)', 'preferisco', 'preferisci', 'preferisce', 'preferiamo', 'preferite', 'preferiscono'],
            ],
          },
        ],
      },
      {
        number: 7,
        title: 'Dopo cena',
        sponsorId: 'zarletti',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua settima lezione di italiano prima di andare in vacanza. Ora sei in centro a Roma, e dopo cena ancora è presto, perciò decidi di andare a fare una passeggiata in centro.',
              'Che ore sono? Sono le sei e forse molti negozi ancora sono aperti. Chiediamo consiglio.',
              'Ci sono negozi qui vicino? C’è un negozio di pelletteria? Mi diverto a fare acquisti.',
              'Non un negozio di scarpe, ma c’è una calzoleria? Altri negozi – una macelleria, una salumeria?',
              'Torniamo all’albergo. Ma ci siamo persi?',
              'Prendiamo un tassì? Scusi, il tassì è libero? Mi porta in albergo? Ho l’indirizzo.',
            ],
          },
          {
            type: 'heading',
            text: 'I possessivi',
          },
          {
            type: 'columns',
            headers: ['maschile singolare', 'femminile singolare', 'maschile plurale', 'femminile plurale'],
            rows: [
              ['Il mio', 'la mia', 'i miei', 'le mie'],
              ['Tuo padre', 'tua madre', 'i tuoi fratelli', 'le tue sorelle'],
              ['Il suo libro', 'la sua sedia', 'i suoi libri', 'le sue sedie'],
              ['Il nostro', 'la nostra', 'i nostri', 'le nostre'],
              ['Vostro padre', 'vostra madre', 'i vostri fratelli', 'le vostre sorelle'],
              ['Il loro libro', 'la loro sedia', 'i loro libri', 'le loro sedie'],
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'La boutique',
              'la sartoria',
              'la farmacia',
              'la profumeria',
              'il grande magazzino',
              'la gioielleria',
              'la libreria',
              'la biblioteca',
            ],
          },
          {
            type: 'verbTable',
            title: 'Verbi',
            headers: ['', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [
              ['Chiedere (79)', 'chiedo', 'chiedi', 'chiede', 'chiediamo', 'chiedete', 'chiedono'],
              ['Divertirsi (151)', 'mi diverto', 'ti diverti', 'si diverte', 'ci divertiamo', 'vi divertite', 'si divertono'],
            ],
          },
        ],
      },
      {
        number: 8,
        title: 'Cambiamo idea',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua ottava lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere a Roma. La prima idea era di andare in Sardegna, ma abbiamo perso la coincidenza e abbiamo passato una notte a Roma. Il giorno dopo, invece di prendere il volo per la Sardegna, cambiamo idea! Noleggiamo un camper, un veicolo con spazio abitativo (letto, bagno e cucinetta) e gavone.',
              'In bassa stagione è possibile trovare diversi camper da vedere, prima di impegnarsi per il noleggio.',
              'Naturalmente devi avere una patente di guida, e devi acquistare una polizza di assicurazione.',
              'Andiamo dunque all’agenzia di noleggio.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'Cerchiamo un camper piccolo, per due settimane. Per favore, mi fa vedere cosa ha disponibile?',
              'Il veicolo è dotato di servizio WiFi? Abbiamo Google Maps sul cellulare per la navigazione stradale. Questo veicolo è dotato di Telepass per utilizzare le Autostrade?',
              'Che carburante è necessario per questo veicolo? Benzina o gasolio (diesel)?',
              'La cucinetta ha tutto quello che ci serve? Pentole, piatti e posate? Naturalmente dobbiamo fare la spesa al negozio di commestibili. In cucina c’è sia il frigo che il congelatore?',
              'Le cuccette hanno lenzuola e coperte? C’è una macchina da lavare per fare il bucato?',
              'Nel bagno ci sono tutti i prodotti per la pulizia, e una scorta di carta igenica?',
              'Per eventuali problemi con il motore, chi possiamo chiamare? C’è un numero per le emergenze – ACI?',
              'Che altre domande dobbiamo preparare? Corsia preferenziale in autostrada?',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'Il gavone del camper',
              'il telefono cellulare',
              'il carburante',
              'benzina o gasolio (diesel)',
              'La cucinetta',
              'la cuccetta',
              'il lenzuolo',
              'le lenzuola',
            ],
          },
          {
            type: 'heading',
            text: 'Preposizioni con gli articoli',
          },
          {
            type: 'columns',
            headers: ['', 'il', 'lo', 'la', 'i', 'gli', 'le', 'esempio'],
            rows: [
              ['di', 'del', 'dello', 'della', 'dei', 'degli', 'delle', 'dello studente'],
              ['a', 'al', 'allo', 'alla', 'ai', 'agli', 'alle', 'all’aeroporto'],
              ['da', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle', 'dagli zii'],
              ['in', 'nel', 'nello', 'nella', 'nei', 'negli', 'nelle', 'nello spazio'],
              ['su', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle', 'sugli aerei'],
            ],
          },
        ],
      },
      {
        number: 9,
        title: 'In autostrada',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua nona lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere in Italia. Nell’ultima lezione abbiamo cambiato idea. Invece di volare in Sardegna, abbiamo deciso di noleggiare un camper e fare un bel giro per un paio di settimane, prima di volare in Sardegna.',
              'Abbiamo pernottato un’altra notte a Roma e, dopo la prima colazione, partiamo per l’Abruzzo.',
              'Il miglior collegamento fra Roma e l’Abruzzo è l’autostrada A24 / A25.',
              'La nostra destinazione è l’area di parcheggio per camper La Volpe Rossa.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'Ci dirigiamo verso l’autostrada per l’Abruzzo. Seguiamo i cartelli per Pescara. Vedi i cartelli per l’autostrada? Di che colore sono i cartelli delle strade in Italia? Sono blu, verdi o bianchi.',
              'I cartelli blu indicano le strade nazionali, mentre quelli verdi indicano le autostrade a pagamento.',
              'Forse il cartello per Pescara indica anche il numero dell’autostrada A25.',
              'L’entrata dell’autostrada A24 / A25 è la medesima. Prendiamo la corsia preferenziale per il Telepass. A circa 70 chilometri da Roma, la A24 si divide in A25 allo svincolo di Torano.',
              'Il viaggio è abbastanza corto, ma forse ci fermiamo a un Autogrill per bere un bel cappuccino?',
              'La destinazione è a Pescasseroli, che si raggiunge dall’uscita del casello di Pescina.',
              'Al casello di Pescina il Telepass calcola la tariffa per il percorso e l’ammontare è addebitato alla nostra carta di credito. Ti piace questo percorso? Ti piacciono queste idee?',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'Il cartello',
              'la corsia preferenziale',
              'l’Autogrill',
              'il cappuccino',
              'La destinazione',
              'lo svincolo',
              'il casello',
              'la tariffa del percorso',
            ],
          },
          {
            type: 'heading',
            text: 'Pronomi di complemento indiretto: con piacere (323) o dispiacere (143)',
          },
          {
            type: 'columns',
            headers: ['', ''],
            rows: [
              ['Mi piace? A me non piace', 'Ci dispiace o a noi dispiace.'],
              ['Ti dispiace aprire il finestrino?', 'Vi piace il cappuccino? (a voi)'],
              ['Gli chiedi la direzione? Le chiedi scusa? (a lui – a lei)', 'Chiedi loro scusa.'],
            ],
          },
        ],
      },
      {
        number: 10,
        title: 'Una passeggiata in montagna',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua decima lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere in Abruzzo. Nell’ultima lezione abbiamo viaggiato in camper da Roma al Parco Nazionale dell’Abruzzo. Abbiamo parcheggiato nell’area adibita per il rifugio La Volpe Rossa.',
              'La destinazione di questa passeggiata è Castel Mancino – la fortificazione di Pescasseroli.',
              'Le ruderi medievali sono aperte al pubblico e la torre offre una splendida vista panoramica a 360 gradi. La salita inizia dolcemente, ma è un po’ più ripida in cima. La torre si trova a circa 1300 metri d’altitudine, a 30 – 40 minuti di cammino. Il sentiero è ben demarcato (B3) ed è strutturato ad anello. Si può continuare da Castel Mancino fino al Monte Forcella, per un itinerario più lungo.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'Sei pronto/a a fare una passeggiata in quota? In cima la salita è più ripida. Servono scarpe da trekking. Forse in quota c’è vento e farà freddo? Portiamo una giacca? Un cappello o una cuffia?',
              'Certamente la borraccia e il pranzo al sacco. Cos’altro può servire per questa escursione?',
              'Facciamo una passeggiata corta o un’escursione più lunga? Possiamo salire al castello e tornare, oppure continuare la passeggiata verso lo stazzo di Monte Forcella? A dipendenza del sentiero, il giro ad anello si allunga fino a 6 chilometri. Te la senti di marciare per 2 – 3 ore? (sentirsela v. rifl.)',
              'Il Parco Nazionale d’Abruzzo si trova al confine delle regioni Lazio, al sud, e Abruzzo al nord.',
              'Con una buona giornata la vista può arrivare al mare Mediterraneo. Sai che la A25 ci porta a Chieti, e poi giù lungo il mare verso Ortona e la città di Vasto sulla famosa Costa dei Trabocchi.',
              'Sai che la nostra amica Nunzia si è trasferita in quella zona? Ti va di andarla a trovare? Possiamo parcheggiare il camper a casa sua, e fare un giro in bicicletta lungo la Via Verde. Una bella idea?',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'Il castello',
              'la torre',
              'i ruderi',
              'il sentiero',
              'salita dolce o ripida',
              'L’escursione',
              'impermeabile',
              'i guanti',
              'la sciarpa',
              'il binocolo',
              'il confine',
              'sui monti',
              'sugli Appennini',
            ],
          },
          {
            type: 'heading',
            text: 'Sostantivi irregolari',
          },
          {
            type: 'columns',
            headers: ['singolare', 'plurale', 'singolare', 'plurale'],
            rows: [
              ['Il lenzuolo (m. s.)', 'le lenzuola (f. p.)', 'la mano (f. s.)', 'le mani (f. p.)'],
              ['Il dito (m. s.)', 'le dita (f. p.)', 'l’uovo (m. s.)', 'le uova (f. p.)'],
              ['L’orecchio (m. s.)', 'le orecchie (f. p.)', 'il ginocchio (m. s.)', 'le ginocchia (f. p.)'],
            ],
          },
        ],
      },
      {
        number: 11,
        title: 'La contrada di Rizzacorno',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua undicesima lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere in Abruzzo. Nell’ultima lezione dopo la passeggiata restiamo per la notte alla Volpe Rossa.',
              'Ora immaginiamo una visita da Nunzia, che si è trasferita da Kenosha, WI all’Abruzzo. Nunzia ha passato diverse settimane di vacanza in Abruzzo per trovare la località più adatta alle sue necessità.',
              'Non è facile trovare l’abitazione perfetta. Certamente non un rudere. Un casale, un rustico, una casa indipendente con terreno. Subito abitabile o da riattare? Dove ha trovato la sua abitazione? Forse nel comune di Lanciano, nelle frazioni di Fontanelle o Rizzacorno? Una frazione è anche chiamata contrada. Cerchiamo la contrada di Rizzacorno sulla carta stradale. Lungo la superstrada – SS84.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'Vediamo di non perderci! Prima prendiamo la direzione per Pescara? Sì, va bene. Ma attenzione, la strada lungo la costa è la SP16, dopo l’aeroporto di Pescara, prendiamo la SS714 che scorre nell’entroterra, poi troviamo la SP16 che è più vicina al mare. Nel camper ascoltiamo la radio?',
              'La radio ci avverte se ci sono problemi sulla strada – per esempio: lavori in corso, un veicolo fermo per incidente, o che viaggia in contromano. Prestare attenzione: Oggetti o animali sulla carreggiata!',
              'Da Nunzia non possiamo arrivare a mani vuote. Ci fermiamo a comperare un regalo. Un dolce o dei fiori? Una bottiglia di vino? Ma tu sai se Nunzia beve alcolici? Con una scatola di cioccolatini non sbagli mai. Oggi la chiamiamo, così le diciamo a che ora pensiamo di arrivare.',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'La località',
              'la città',
              'il villaggio',
              'la frazione',
              'la contrada',
              'L’autostrada',
              'la superstrada',
              'la stradina',
              'il marciapiede',
              'la ciclopista',
              'l’entroterra',
              'la costa',
              'SS = la superstrada',
              'SP = la provinciale',
            ],
          },
          {
            type: 'heading',
            text: 'Verbi interessanti',
          },
          {
            type: 'vocab',
            items: [
              'Prendere una direzione',
              'seguire le indicazioni',
              'è facile perdersi in Italia?',
              'Prestare attenzione!',
              'non sorpassare!',
              'Funziona Waze in Italia?',
            ],
          },
        ],
      },
      {
        number: 12,
        title: 'Aperitivo da Nunzia',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua dodicesima lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere in Abruzzo. Nell’ultima lezione dopo aver passato la notte alla Volpe Rossa, ci siamo messi in strada per visitare Nunzia. La casa di Nunzia è nella contrada di Rizzacorno, una frazione del comune di Lanciano. L’abbiamo chiamata per avvisarla a che ora pensiamo di arrivare.',
              'Per strada ci siamo fermati presso un negozio di alimentari per fare alcuni acquisti, per non arrivare da Nunzia a mani vuote. La andiamo a prendere e la invitiamo a pranzo.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione – non leggere le parti sottolineate',
          },
          {
            type: 'dialogue',
            turns: [
              { speaker: 'Marco', text: 'telefona prima di arrivare: Ciao Nunzia, siamo a Lanciano, molto vicini a casa tua. Ti veniamo a prendere. Abbiamo riservato un tavolo alla Trattoria Amici della Forchetta, da Nando.' },
              { speaker: 'Nunzia', text: 'Per che ora avete riservato?' },
              { speaker: 'Marco', text: 'Per la una, così abbiamo tempo per un aperitivo a casa tua. Ti abbiamo portato una bottiglia di prosecco.' },
              { speaker: 'Nunzia', text: 'Benissimo. Viaggiate con prudenza!' },
              { speaker: 'Marco', text: 'Eccoci, siamo arrivati.' },
              { speaker: 'Nunzia', text: 'Benvenuti! Che piacere, Marco e Anna. Forza, venite in casa. Ho preparato uno stuzzichino per l’aperitivo. Salame e formaggio.' },
            ],
          },
          {
            type: 'heading',
            text: 'Fare i convenevoli – una conversazione per rompere il ghiaccio',
          },
          {
            type: 'dialogue',
            turns: [
              { speaker: 'Nunzia', text: 'Com’è andato il viaggio?' },
              { speaker: 'Marco', text: 'Molto bene, con pochissimo traffico.' },
              { speaker: 'Anna', text: 'Marco è un ottimo conducente. Guida con prudenza.' },
              { speaker: 'Marco', text: 'È bello viaggiare con Anna. Lei è sempre attenta alla strada, il perfetto co-pilota.' },
              { speaker: 'Nunzia', text: 'Avanti, avanti. Entrate in casa. Facciamo cin-cin con un brindisi.' },
              { speaker: 'Marco', text: 'Da quanto tempo abiti in questa casa?' },
              { speaker: 'Nunzia', text: 'Dall’autunno del 2026.' },
              { speaker: 'Anna', text: 'Sei in affitto o è casa tua?' },
              { speaker: 'Nunzia', text: 'È di mia proprietà. L’ho comperata in contanti, senza mutuo.' },
              { speaker: 'Marco', text: 'È una bella casetta. Sembra perfetta per te.' },
              { speaker: 'Anna', text: 'Mi piace / piacciono molto .. la cucina, il camino, la sala.. i tappeti, i quadri, i mobili, i tovaglioli, i piatti, i bicchieri.' },
              { speaker: 'Nunzia', text: 'Grazie per i complimenti. Ho trovato tutto d’occasione in negozi dell’usato. Non compero nulla di nuovo.' },
            ],
          },
          {
            type: 'heading',
            text: 'Verbi interessanti',
          },
          {
            type: 'vocab',
            items: [
              'Mettersi in strada',
              'chiamare per avvisare + pronome: avvisarlo, avvisarla, avvisarli, avvisarvi',
              'Non arrivare a mani vuote',
              'andare / venire a prendere qualcuno',
            ],
          },
          {
            type: 'heading',
            text: 'Le stagioni',
          },
          {
            type: 'vocab',
            items: [
              'L’inverno',
              'la primavera',
              'l’estate',
              'l’autunno',
            ],
          },
        ],
      },
      {
        number: 13,
        title: 'A pranzo con Nunzia',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua tredicesima lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere in Abruzzo. Nell’ultima lezione siamo arrivati da Nunzia, a Lanciano. Nunzia ci ha invitato in casa e ci ha offerto un aperitivo, con uno spuntino, che vale come un antipasto. Dopo aver fatto i convenevoli, e gradito l’antipasto, eccoci ora in strada per il ristorante. Abbiamo prenotato un tavolo da Nando, alla Trattoria della Forchetta. Nando è un personaggio che da solo fa sia la cucina, che il servizio in sala. È sempre raccomandabile andare a pranzo o a cena in un locale dove lo chef, il capo cucina, ti serve al tavolo, ti consiglia su cosa è più fresco, o di stagione.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione – non leggere le parti sottolineate',
          },
          {
            type: 'dialogue',
            turns: [
              { speaker: 'Marco entra per primo', text: 'Buongiorno Nando. Abbiamo riservato un tavolo per 3, a nome Marco, per la una.' },
              { speaker: 'Nando', text: 'Certo. Ecco il vostro tavolo. Prego, accomodatevi! Vi porto un aperitivo per cominciare?' },
              { speaker: 'Nunzia', text: 'No, grazie. L’abbiamo già bevuto a casa.' },
              { speaker: 'Marco', text: 'Nunzia ci ha detto che le Sue lasagne sono “la fine del mondo!” Vero?' },
              { speaker: 'Nando', text: 'Verissimo. Le ho fatte ieri. Le lasagne sono sempre più buone il giorno dopo. Le abbiamo con la carne o vegetariane.' },
              { speaker: 'Anna', text: 'Fantastico. Per me vegetariane.' },
              { speaker: 'Nunzia', text: 'Vegetariane anche per me.' },
              { speaker: 'Marco', text: 'Per me con la carne. E ci porta anche una bottiglia di rosso della casa? E una bottiglia grande d’acqua minerale gassata.' },
              { speaker: 'Nando', text: 'Perfetto. Arrivo subito con le bevande e il cestino del pane.' },
              { speaker: 'Anna', text: 'Ce ne porti anche una d’acqua liscia, piccola per favore.' },
              { speaker: 'Marco', text: 'Avete fame?' },
              { speaker: 'Anna', text: 'Sì, ma non roviniamoci l’appetito mangiando troppo pane.' },
              { speaker: 'Nunzia', text: 'Vero! Mi piace troppo il pane fresco e croccante.' },
              { speaker: 'Marco', text: 'Le lasagne sono buone sia appena sfornate, che riscaldate il giorno dopo.' },
              { speaker: 'Nunzia', text: 'Sì, vedrai che Nando serve porzioni molto abbondanti. Ci saranno resti da portare a casa.' },
              { speaker: 'Marco', text: 'I resti sono tutti per te, Nunzia, avrai da mangiare per alcuni giorni.' },
              { speaker: 'Anna', text: 'Ecco Nando con le lasagne. Ho una fame da lupo!' },
              { speaker: 'Nunzia', text: 'Mi raccomando, tenete un po’ di spazio per il dolce. Nando fa il tiramisù fresco. Ne ha ancora, vero Nando?' },
              { speaker: 'Nando', text: 'Sì certo, ve ne metto da parte 3 piattini.' },
              { speaker: 'Anna', text: 'Buon appetito.' },
              { speaker: 'Anna e Marco', text: 'Grazie, buon appetito anche a te.' },
              { speaker: 'Nunzia', text: 'Prima facciamo un brindisi. “Alziamo il bicchiere alla faccia di Curzio, che ci ha fatto conoscere.”' },
              { speaker: 'Anna', text: 'E ci ha insegnato tante belle cose.' },
              { speaker: 'Marco', text: 'E ci ha motivato a continuare a studiare. “Brindiamo a Curzio!”' },
            ],
          },
          {
            type: 'note',
            text: 'I mesi – nota che giorni, mesi e stagioni si scrivono con l’iniziale minuscola.',
          },
          {
            type: 'vocab',
            items: [
              'gennaio',
              'febbraio',
              'marzo',
              'aprile',
              'maggio',
              'giugno',
              'luglio',
              'agosto',
              'settembre',
              'ottobre',
              'novembre',
              'dicembre',
            ],
          },
        ],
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
    title: 'Parliamo Italiano per cantare',
    shortTitle: 'Per cantare',
    levelLabel: 'Livello facile · Easy Level',
    description: 'Italian through song — coming soon.',
    sortOrder: 3,
    status: 'coming',
    lessons: [],
  },
  {
    id: 'per-pregare',
    title: 'Parliamo Italiano per pregare',
    shortTitle: 'Per pregare',
    levelLabel: 'A1–D2 · Various levels',
    description:
      'Italian through prayer — the Sign of the Cross and the Our Father, from A1 through dialect. Lessons 2–9 follow Curzio’s Padre Nostro series.',
    sortOrder: 4,
    status: 'published',
    lessons: [
      {
        number: 1,
        order: 1,
        title: 'Il segno della croce',
        sponsorId: 'giuseppe',
        levelLabel: 'A1 · Livello facile',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Buongiorno,',
              'Prima di iniziare qualsiasi grande compito, bisogna pregare.',
              'La preghiera inizia con il segno della croce.',
            ],
          },
          {
            type: 'verse',
            lines: [
              'Nel nome del Padre, del Figlio e dello spirito santo',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'columns',
            headers: ['', '', '', ''],
            rows: [
              ['Il padre', 'la madre', 'Padre', 'Madre o Madonna'],
              ['Il figlio', 'la figlia', 'i figli', 'le figlie'],
              ['Il nome', 'nel nome', 'lo spirito', 'gli spiriti'],
              ['Il santo', 'la santa', 'i santi', 'le sante'],
            ],
          },
          {
            type: 'prose',
            paragraphs: [
              'santo é un nome, ma anche un aggettivo. Spirito ….',
              'Il compito — i compiti — faccio ….',
              'Faccio il segno della croce, poi prego.',
            ],
          },
          {
            type: 'note',
            text: 'Attenzione: gli spiriti in inglese è “ghosts”.',
          },
          {
            type: 'verbTable',
            title: 'Verbi',
            headers: ['', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'],
            rows: [
              ['Pregare', 'io prego', 'tu preghi', 'lui/lei prega', 'noi preghiamo', 'voi pregate', 'loro pregano'],
              ['Iniziare', 'inizio', 'inizi', 'inizia', 'iniziamo', 'iniziate', 'iniziano'],
              ['Fare', 'faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'],
            ],
          },
        ],
      },
      {
        number: 2,
        order: 2,
        title: 'Padre Nostro — A1',
        sponsorId: 'giuseppe',
        levelLabel: 'A1 · Livello facile',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Buongiorno,',
              'Prima di iniziare qualsiasi grande compito, bisogna pregare.',
              'La preghiera inizia con il segno della croce. Poi il Padre Nostro, che si impara leggendo il Vangelo di Matteo 6:9-13, cioè capitolo 6, versetti 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nel nome del Padre, del Figlio e dello Spirito Santo'],
          },
          {
            type: 'verse',
            lines: [
              'Padre nostro che sei nel cielo,',
              'sia benedetto il tuo nome,',
              'venga il tuo regno,',
              'e sia fatta la tua volontà,',
              'così in cielo, come in terra.',
              'Dacci oggi il nostro pane quotidiano,',
              'e rimettici i nostri debiti,',
              'come noi li abbiamo rimessi ai nostri debitori,',
              'e non ci indurre in tentazione,',
              'ma liberaci dal male.',
            ],
          },
          {
            type: 'heading',
            text: 'Vocabolario',
          },
          {
            type: 'vocab',
            items: [
              'il cielo',
              'la terra',
              'la volontà',
              'il regno',
              'il debito',
              'i debiti',
              'il debitore',
              'i debitori',
              'la tentazione',
              'le tentazioni',
              'il male',
              'i mali',
              'il maligno',
              'i maligni',
              'mio',
              'tuo',
              'suo',
              'nostro',
              'vostro',
              'loro',
            ],
          },
          {
            type: 'note',
            text: 'Attenzione: il maligno – devil. i maligni – the malicious folks.',
          },
          {
            type: 'heading',
            text: 'Verbi imperativi',
          },
          {
            type: 'columns',
            headers: ['', '', '', ''],
            rows: [
              ['Essere', '--', 'sii', 'sia'],
              [' ', 'siamo', 'siate', 'siano'],
              ['Venire', '--', 'vieni', 'venga'],
              [' ', 'veniamo', 'venite', 'vengano'],
              ['Fare', '--', 'fa’ (fai)', 'faccia'],
              [' ', 'facciamo', 'fate', 'facciano'],
            ],
          },
          {
            type: 'note',
            text: 'This lesson is offered in several levels: 1 – we are learning the most popular prayer without changes. (easy level) 2 – we look at possible changes, as we find different versions. (medium level) 3 – how would you recite the prayer in dialect? (most advance difficulty level)',
          },
        ],
      },
      {
        number: 6,
        order: 3,
        title: 'Padre Nostro — A2: possessivi e pronomi',
        sponsorId: 'giuseppe',
        levelLabel: 'A2 · Livello facile',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Buongiorno,',
              'Prima di iniziare qualsiasi grande compito, bisogna pregare.',
              'La preghiera inizia con il segno della croce. Poi il Padre Nostro, che si impara leggendo il Vangelo di Matteo 6:9-13, cioè capitolo 6, versetti 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nel nome del Padre, del Figlio e dello Spirito Santo'],
          },
          {
            type: 'verse',
            lines: [
              'Padre nostro che sei nel cielo,',
              'sia benedetto il tuo nome,',
              'venga il tuo regno,',
              'e sia fatta la tua volontà,',
              'così in cielo, come in terra.',
              'Dacci oggi il nostro pane quotidiano,',
              'e rimettici i nostri debiti,',
              'come noi li abbiamo rimessi ai nostri debitori,',
              'e non ci indurre in tentazione,',
              'ma liberaci dal male.',
            ],
          },
          {
            type: 'heading',
            text: 'Spunti per la conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'I possessivi e i pronomi. Quando preghiamo, parliamo con Dio. Nella preghiera del Padre Nostro troviamo parole che indicano a chi appartiene qualcosa.',
              'Tuo e nostro sono aggettivi possessivi. Qual è la differenza fra tuo e nostro nella preghiera?',
              'Diciamo il tuo nome, il tuo regno e la tua volontà quando parliamo di Dio. Diciamo invece il nostro pane e i nostri debiti quando parliamo di noi.',
              'La parola (il verbo + pronome) dacci significa “dai a noi’’. La parola rimettici significa rimetti a noi; e liberaci significa libera noi, cioè sciogli il controllo che il maligno ha su di noi.',
              'Queste parole sono molto utili anche nella vita quotidiana.',
              'Esempi: Dammi un bicchiere d’acqua. Dacci un po’ di tempo. Aiutaci a capire. Perdonami.',
            ],
          },
          {
            type: 'heading',
            text: 'Esercizi',
          },
          {
            type: 'columns',
            headers: ['', ''],
            rows: [
              ['Qual è la differenza tra mio e nostro?', 'Come puoi chiedere aiuto a un amico?'],
              ['Trasforma “dai a me” in una sola parola.', 'Per che cosa ringrazi Dio ogni giorno?'],
            ],
          },
        ],
      },
      {
        number: 3,
        order: 4,
        title: 'Padre Nostro — B1: versioni alternative',
        sponsorId: 'giuseppe',
        levelLabel: 'B1 · Livello medio',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Buongiorno,',
              'Prima di iniziare qualsiasi grande compito, bisogna pregare.',
              'La preghiera inizia con il segno della croce. Poi il Padre Nostro, che si impara leggendo il Vangelo di Matteo 6:9-13, cioè capitolo 6, versetti 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nel nome del Padre, del Figlio e dello Spirito Santo'],
          },
          {
            type: 'verse',
            lines: [
              'Padre nostro che sei nel cielo,',
              'sia benedetto il tuo nome,',
              'venga il tuo regno,',
              'e sia fatta la tua volontà,',
              'così in cielo, come in terra.',
            ],
          },
          {
            type: 'note',
            text: 'Alternativa: sia in cielo, così in terra. così in terra, come in cielo.',
          },
          {
            type: 'verse',
            lines: [
              'Dacci oggi il nostro pane quotidiano,',
              'e rimettici i nostri debiti,',
              'come noi li abbiamo rimessi ai nostri debitori,',
            ],
          },
          {
            type: 'note',
            text: 'Alternativa presente: come noi li rimettiamo ai nostri debitori,',
          },
          {
            type: 'verse',
            lines: ['e non ci indurre in tentazione,'],
          },
          {
            type: 'note',
            text: 'Alternativa: e non ci esporre alla tentazione,',
          },
          {
            type: 'verse',
            lines: ['ma liberaci dal male.'],
          },
          {
            type: 'note',
            text: 'Alternative: ma liberaci dal maligno.',
          },
          {
            type: 'note',
            text: 'A me piace: ma liberaci da tutti i mali, soprattutto dai pensieri negativi.',
          },
          {
            type: 'heading',
            text: 'Spunti per la conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'La preghiera deve sempre essere recitata nello stesso modo?',
              'C’è una differenza fra “indurre ed esporre” alla tentazione?',
              'Quali cambiamenti suggeriresti?',
            ],
          },
          {
            type: 'note',
            text: 'This lesson is offered in several levels: 1 – we are learning the most popular prayer without changes. (easy level) 2 – we look at possible changes, as we find different versions. (medium level) 3 – how would you recite the prayer in dialect? (most advance difficulty level)',
          },
        ],
      },
      {
        number: 7,
        order: 5,
        title: 'Padre Nostro — B2: congiuntivo e imperativo',
        sponsorId: 'giuseppe',
        levelLabel: 'B2 · Livello medio',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Buongiorno,',
              'Prima di iniziare qualsiasi grande compito, bisogna pregare.',
              'La preghiera inizia con il segno della croce. Poi il Padre Nostro, che si impara leggendo il Vangelo di Matteo 6:9-13, cioè capitolo 6, versetti 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nel nome del Padre, del Figlio e dello Spirito Santo'],
          },
          {
            type: 'verse',
            lines: [
              'Padre nostro che sei nel cielo,',
              'sia benedetto il tuo nome,',
              'venga il tuo regno,',
              'e sia fatta la tua volontà,',
              'così in cielo, come in terra.',
            ],
          },
          {
            type: 'note',
            text: 'Alternativa: sia in cielo, così in terra. così in terra, come in cielo.',
          },
          {
            type: 'verse',
            lines: [
              'Dacci oggi il nostro pane quotidiano,',
              'e rimettici i nostri debiti,',
              'come noi li abbiamo rimessi ai nostri debitori,',
            ],
          },
          {
            type: 'note',
            text: 'Alternativa presente: come noi li rimettiamo ai nostri debitori,',
          },
          {
            type: 'verse',
            lines: ['e non ci indurre in tentazione,'],
          },
          {
            type: 'note',
            text: 'Alternativa: e non ci esporre alla tentazione,',
          },
          {
            type: 'verse',
            lines: ['ma liberaci dal male.'],
          },
          {
            type: 'note',
            text: 'Alternative: ma liberaci dal maligno.',
          },
          {
            type: 'note',
            text: 'A me piace: ma liberaci da tutti i mali, soprattutto dai pensieri negativi.',
          },
          {
            type: 'heading',
            text: 'Spunti per la conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'Il congiuntivo e l’imperativo. Nel Padre Nostro incontriamo diverse forme verbali che esprimono desideri, richieste e invocazioni.',
              'Le espressioni “sia benedetto”, “venga e sia fatta”, contengono verbi al congiuntivo presente. In questo contesto, il congiuntivo ha una funzione esortativa: non descrive semplicemente una realtà, ma esprime ciò che desideriamo avvenga.',
              'Nelle espressioni “dacci”, “rimettici” e “liberaci”, invece, troviamo l’imperativo accompagnato dal pronome “ci”.',
              'Osserviamo inoltre l’espressione “li abbiamo rimessi”. Il pronome diretto “li” si riferisce ai debiti e precede il verbo. Il participio passato “rimessi”, concorda con il pronome nel genere e nel numero.',
            ],
          },
          {
            type: 'heading',
            text: 'Esempi',
          },
          {
            type: 'columns',
            headers: ['', ''],
            rows: [
              ['Sia fatta giustizia.', 'Hai ricevuto i documenti? – Sì, li ho ricevuti.'],
              ['Hai riscaldato la minestra?', '- No, non l’ho riscaldata. La preferisco fredda.'],
            ],
          },
          {
            type: 'heading',
            text: 'Esercizi',
          },
          {
            type: 'prose',
            paragraphs: [
              'Spiega la differenza tra viene e venga.',
              'Crea tre frasi utilizzando il congiuntivo esortativo.',
              'Spiega perché si dice “li abbiamo rimessi” e non “li abbiamo rimesso”.',
              'Trasforma alcuni imperativi aggiungendo un pronome personale.',
            ],
          },
        ],
      },
      {
        number: 8,
        order: 6,
        title: 'Padre Nostro — C1: sintassi e significato',
        sponsorId: 'giuseppe',
        levelLabel: 'C1 · Livello avanzato',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Buongiorno,',
              'Prima di iniziare qualsiasi grande compito, bisogna pregare.',
              'La preghiera inizia con il segno della croce. Poi il Padre Nostro, che si impara leggendo il Vangelo di Matteo 6:9-13, cioè capitolo 6, versetti 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nel nome del Padre, del Figlio e dello Spirito Santo'],
          },
          {
            type: 'verse',
            lines: [
              'Padre nostro che sei nel cielo,',
              'sia benedetto il tuo nome,',
              'venga il tuo regno,',
              'e sia fatta la tua volontà,',
              'così in cielo, come in terra.',
              'Dacci oggi il nostro pane quotidiano,',
              'e rimettici i nostri debiti,',
              'come noi li abbiamo rimessi ai nostri debitori,',
              'e non ci indurre in tentazione,',
              'ma liberaci dal male.',
              'E così sia.',
            ],
          },
          {
            type: 'heading',
            text: 'Sintassi e significato',
          },
          {
            type: 'prose',
            paragraphs: [
              'Dal punto di vista linguistico, il Padre Nostro costituisce un interessante esempio di come la struttura grammaticale possa contribuire al significato di un testo. Nella prima parte della preghiera prevalgono le espressioni riferite a Dio, mediante gli aggettivi possessivi di seconda persona singolare. Nella seconda parte, invece, l’attenzione si sposta verso le necessità umane, espresse attraverso la prima persona plurale.',
              'Particolarmente significativa è la costruzione comparativa introdotta da “come”, che stabilisce una relazione tra il perdono richiesto a Dio e quello accordato agli altri. Anche il termine “debito” merita attenzione. Sebbene appartenga comunemente al linguaggio economico, assume qui un significato figurato e morale. Forse il perdono di un torto?',
            ],
          },
          {
            type: 'heading',
            text: 'Spunti per la conversazione',
          },
          {
            type: 'heading',
            text: 'Esempi',
          },
          {
            type: 'columns',
            headers: ['', ''],
            rows: [
              ['Essere in debito con qualcuno.', 'Avere un debito di riconoscenza.'],
              ['Portare un peso sulla coscienza.', 'Essere liberati da un’oppressione.'],
            ],
          },
          {
            type: 'heading',
            text: 'Esercizi',
          },
          {
            type: 'prose',
            paragraphs: [
              'Quale funzione svolgono gli aggettivi possessivi nella struttura della preghiera?',
              'In che modo il contesto modifica il significato della parola debito?',
              'Qual è la funzione della congiunzione “ma” nell’ultima frase?',
              'Perché la preghiera utilizza prevalentemente la prima persona plurale, anziché quella singolare?',
            ],
          },
        ],
      },
      {
        number: 9,
        order: 7,
        title: 'Padre Nostro — C2: analisi linguistica e retorica',
        sponsorId: 'giuseppe',
        levelLabel: 'C2 · Livello avanzato',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Buongiorno,',
              'Prima di iniziare qualsiasi grande compito, bisogna pregare.',
              'La preghiera inizia con il segno della croce. Poi il Padre Nostro, che si impara leggendo il Vangelo di Matteo 6:9-13, cioè capitolo 6, versetti 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nel nome del Padre, del Figlio e dello Spirito Santo'],
          },
          {
            type: 'verse',
            lines: [
              'Padre nostro che sei nel cielo,',
              'sia benedetto il tuo nome,',
              'venga il tuo regno,',
              'e sia fatta la tua volontà,',
              'così in cielo, come in terra.',
              'Dacci oggi il nostro pane quotidiano,',
              'e rimettici i nostri debiti,',
              'come noi li abbiamo rimessi ai nostri debitori,',
              'e non ci indurre in tentazione,',
              'ma liberaci dal male.',
              'E così sia.',
            ],
          },
          {
            type: 'heading',
            text: 'Analisi linguistica e retorica',
          },
          {
            type: 'prose',
            paragraphs: [
              'Il Padre Nostro si presta a un’analisi approfondita delle interrelazioni tra morfosintassi, semantica, pragmatica e registro liturgico. L’alternanza tra il congiuntivo esortativo e l’imperativo non costituisce una semplice variazione morfologica, bensì contribuisce a distinguere le diverse modalità attraverso le quali vengono formulate le invocazioni.',
              'Le preposizioni iniziali, caratterizzate da un evidente parallelismo sintattico, conferiscono al testo una particolare coesione retorica. La reiterazione degli aggettivi possessivi, unitamente alla successiva transazione dalla seconda persona singolare alla prima persona plurale, determina un preciso sviluppo tematico. Merita inoltre considerazione la polisemia di termini quali debito, male e tentazione, il cui valore semantico non può essere circoscritto alle rispettive accezioni di uso quotidiano.',
              'Infine, la concisione del testo, ottenuta anche mediante strutture ellittiche e costruzioni pronominali, evidenzia come l’economia linguistica non implichi necessariamente una riduzione della complessità concettuale.',
            ],
          },
          {
            type: 'heading',
            text: 'Spunti per l’analisi e la conversazione',
          },
          {
            type: 'prose',
            paragraphs: [
              'Illustra la distinzione tra la forma grammaticale di un verbo e la sua funzione pragmatica.',
              'Analizza il parellelismo sintattico delle invocazioni iniziali.',
              'Esamina il rapporto tra polisemia (esempi di parole che conosci: penne per scrivere, degli uccelli, o forma di pasta), contesto biblico e registro liturgico.',
              'In quale misura la disposizione degli elementi sintattici contribuisce alla forza retorica della preghiera?',
              'Elabora un commento linguistico che evidenzi la complessità del testo senza alternarne il contenuto.',
            ],
          },
        ],
      },
      {
        number: 4,
        order: 8,
        title: 'Padre Nostro in dialetto ticinese — D1',
        sponsorId: 'giuseppe',
        levelLabel: 'D1 · Dialetto · Livell avanzaa',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Bondì,',
              'Prima da tacà quaicòss da importanza, bisogna sempru pregà.',
              'Ul Segn da la Crus, pö un Pater Nòster. Sa tàca cunt ul Segn da la Crus e ul Pater Nòster, che i bagai imparan a scöla, quant sa leng ul Vangelo dal Sant Matteo, 6:9-13, cioè ul capitul 6, versett 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nal nòm dal Pater, dal Fiöö e dal Santu Spirit'],
          },
          {
            type: 'verse',
            lines: [
              'Pater nòster che set in cél,',
              'al sia santificaa al tò nòm,',
              'vengna ul tò regn,',
              'e la sia faia la tua volontà,',
              'cumè in cél e anca in tèra.',
              'Dagh incöe ul nos pàn d’ogni dì,',
              'e rimètigh i nos débat,',
              'cumè nüm ai rimètum ai nos debitur,',
              'e lassigh mia a la tentaziòn,',
              'ma libera dal maa.',
              'E che ‘l sia inscì.',
            ],
          },
          {
            type: 'heading',
            text: 'Cià che’n parlum',
          },
          {
            type: 'prose',
            paragraphs: [
              'La preghiera la dev vèss recitada inscì?',
              'Ta cugniossat di variaziòn?',
              'A gh’è na diferenza fra “lassà e mét” in tentaziòn?',
              'Che cambiamenti ta disarèsset?',
            ],
          },
          {
            type: 'note',
            text: 'This lesson is offered in several levels: 1 – we are learning the most popular prayer without changes. (easy level) 2 – we look at possible changes, as we find different versions. (medium level) 3 – how would you recite the prayer in dialect? (most advance difficulty level)',
          },
        ],
      },
      {
        number: 5,
        order: 9,
        title: 'Padre Nostro: ticinese e milanese — D2',
        sponsorId: 'giuseppe',
        levelLabel: 'D2 · Dialetto · Livell avanzaa',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Bondì,',
              'Questa leziòn vör dis’cüt la grafìa dal dialétt. La grafìa dal dialétt rispéccia la pronuncia. E inscì vörum anca vedé la diferenza tra tütt i dialétt dal area insubrica.',
            ],
          },
          {
            type: 'heading',
            text: 'Dialétt ticinés “da la feruvia”',
          },
          {
            type: 'prose',
            paragraphs: [
              'Prima da tacà quaicòss da importanza, bisogna sempru pregà.',
              'Ul Segn da la Crus, pö un Pater Nòster. Sa tàca cunt ul Segn da la Crus e ul Pater Nòster, che i bagai imparan a scöla, quant sa leng ul Vangelo dal Sant Matteo, 6:9-13, cioè ul capitul 6, versett 9 a 13.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nal nòm dal Pater, dal Fiöö e dal Santu Spirit'],
          },
          {
            type: 'verse',
            lines: [
              'Pater nòster che set in cél,',
              'al sia santificaa al tò nòm,',
              'vengna ul tò regn,',
              'e la sia faia la tua volontà,',
              'cumè in cél e anca in tèra.',
              'Dagh incöe ul nos pàn d’ogni dì,',
              'e rimèttigh i nos débat,',
              'cumè nüm ai rimètum ai nos debitur,',
              'e lassigh mia a la tentaziòn,',
              'ma libera dal maa.',
              'E che ‘l sia inscì.',
            ],
          },
          {
            type: 'heading',
            text: 'Dialétt de Milan',
          },
          {
            type: 'prose',
            paragraphs: [
              'Prima da tacà quaicòss da importanza, bisogna sempru pregà.',
              'Ul Segn da la Crus, poe un Pader Noster.',
            ],
          },
          {
            type: 'verse',
            lines: ['Nal nòmm dal Pader, dal Fioe e dal Santu Spirit'],
          },
          {
            type: 'verse',
            lines: [
              'Pader nòster che seet in ciel,',
              'el sia santificaa el tò nòmm,',
              'ch’el vengna el tò regn,',
              'e la sia fada la toa volontà,',
              'come in ciel e anca in tèrra.',
              'Dagh incoeu el nòster pan d’ògni dì,',
              'e rimèttigh i nòster débit,',
              'come anca numm ie rimèttom ai nòster debitur,',
              'e lassigh nò a la tentazion,',
              'ma tiregh via del mal.',
              'E che ‘l sia inscì.',
            ],
          },
          {
            type: 'heading',
            text: 'Cià che’n pàrlum',
          },
          {
            type: 'prose',
            paragraphs: [
              'La pronuncia e la grafìa dal dialétt ticinéss in paragòn al milanés cambia póch. La diferenza püssee granda l’è ne la grafìa di vocal cun la dieresi. Üga, Fiöö in ticinés, ma Uga, Fioe in Milanés.',
              'I léter dópi sa scrivan sempar semplici denta na paròla, salvo “ss e zz” – dialétt gh’a la dópia “tt”, perché i è a la fin da la paròla.',
              'I léter consonant a la fin da la paròla, cambian ul significaa.',
            ],
          },
          {
            type: 'columns',
            headers: ['', '', '', '', '', ''],
            rows: [['pas', 'pass', 'nas', 'nass', 'pés', 'péss']],
          },
          {
            type: 'prose',
            paragraphs: [
              'I léter c, g, sc, cc, gg a la fin da la paròla, sa pronuncian dulz',
              'Esempi: lacc nòcc técc',
              'I léter ch e gh, sa pronuncian dür',
              'Esempi: runch sangh cinch',
              'La létera “s” cambia la pronuncia quant che gh’è una consonant e mia na vocal',
            ],
          },
          {
            type: 'columns',
            headers: ['', '', ''],
            rows: [
              ['strada', 'pasta', 'fastidi'],
              ['saa', 'sacocia', 'saéta'],
            ],
          },
          {
            type: 'prose',
            paragraphs: [
              'A gh’a vö un apostrofo quant che gh’è una consonant cunt un sòn separàa',
              'Esempi: s’ciòpp s’cepàt s’giaff',
              'Paròll che tacàn una t, quant che gh’è una paròla cunt una vocal',
              'Esempi: Sant Antoni cunt un can',
              'ma San Giuvàn cun la sua mamm',
            ],
          },
          {
            type: 'note',
            text: 'This lesson is offered in several levels: 1 – we are learning the most popular prayer without changes. (easy level) 2 – we look at possible changes, as we find different versions. (medium level) 3 – how would you recite the prayer in dialect? (most advance difficulty level)',
          },
        ],
      },
    ],
  },
  {
    id: 'in-cucina',
    title: 'Parliamo Italiano in cucina o al ristorante',
    shortTitle: 'Al ristorante',
    levelLabel: 'A1 · Livello facile',
    description:
      'Restaurant Italian — aperitivo at a friend’s house, then lunch at a trattoria. These are the same lessons as In Vacanza 12 and 13.',
    sortOrder: 5,
    status: 'published',
    lessons: [
      {
        number: 1,
        title: 'Aperitivo da Nunzia',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua dodicesima lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere in Abruzzo. Nell’ultima lezione dopo aver passato la notte alla Volpe Rossa, ci siamo messi in strada per visitare Nunzia. La casa di Nunzia è nella contrada di Rizzacorno, una frazione del comune di Lanciano. L’abbiamo chiamata per avvisarla a che ora pensiamo di arrivare.',
              'Per strada ci siamo fermati presso un negozio di alimentari per fare alcuni acquisti, per non arrivare da Nunzia a mani vuote. La andiamo a prendere e la invitiamo a pranzo.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione – non leggere le parti sottolineate',
          },
          {
            type: 'dialogue',
            turns: [
              { speaker: 'Marco', text: 'telefona prima di arrivare: Ciao Nunzia, siamo a Lanciano, molto vicini a casa tua. Ti veniamo a prendere. Abbiamo riservato un tavolo alla Trattoria Amici della Forchetta, da Nando.' },
              { speaker: 'Nunzia', text: 'Per che ora avete riservato?' },
              { speaker: 'Marco', text: 'Per la una, così abbiamo tempo per un aperitivo a casa tua. Ti abbiamo portato una bottiglia di prosecco.' },
              { speaker: 'Nunzia', text: 'Benissimo. Viaggiate con prudenza!' },
              { speaker: 'Marco', text: 'Eccoci, siamo arrivati.' },
              { speaker: 'Nunzia', text: 'Benvenuti! Che piacere, Marco e Anna. Forza, venite in casa. Ho preparato uno stuzzichino per l’aperitivo. Salame e formaggio.' },
            ],
          },
          {
            type: 'heading',
            text: 'Fare i convenevoli – una conversazione per rompere il ghiaccio',
          },
          {
            type: 'dialogue',
            turns: [
              { speaker: 'Nunzia', text: 'Com’è andato il viaggio?' },
              { speaker: 'Marco', text: 'Molto bene, con pochissimo traffico.' },
              { speaker: 'Anna', text: 'Marco è un ottimo conducente. Guida con prudenza.' },
              { speaker: 'Marco', text: 'È bello viaggiare con Anna. Lei è sempre attenta alla strada, il perfetto co-pilota.' },
              { speaker: 'Nunzia', text: 'Avanti, avanti. Entrate in casa. Facciamo cin-cin con un brindisi.' },
              { speaker: 'Marco', text: 'Da quanto tempo abiti in questa casa?' },
              { speaker: 'Nunzia', text: 'Dall’autunno del 2026.' },
              { speaker: 'Anna', text: 'Sei in affitto o è casa tua?' },
              { speaker: 'Nunzia', text: 'È di mia proprietà. L’ho comperata in contanti, senza mutuo.' },
              { speaker: 'Marco', text: 'È una bella casetta. Sembra perfetta per te.' },
              { speaker: 'Anna', text: 'Mi piace / piacciono molto .. la cucina, il camino, la sala.. i tappeti, i quadri, i mobili, i tovaglioli, i piatti, i bicchieri.' },
              { speaker: 'Nunzia', text: 'Grazie per i complimenti. Ho trovato tutto d’occasione in negozi dell’usato. Non compero nulla di nuovo.' },
            ],
          },
          {
            type: 'heading',
            text: 'Verbi interessanti',
          },
          {
            type: 'vocab',
            items: [
              'Mettersi in strada',
              'chiamare per avvisare + pronome: avvisarlo, avvisarla, avvisarli, avvisarvi',
              'Non arrivare a mani vuote',
              'andare / venire a prendere qualcuno',
            ],
          },
          {
            type: 'heading',
            text: 'Le stagioni',
          },
          {
            type: 'vocab',
            items: [
              'L’inverno',
              'la primavera',
              'l’estate',
              'l’autunno',
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'A pranzo con Nunzia',
        sponsorId: 'lamacchia',
        blocks: [
          {
            type: 'prose',
            paragraphs: [
              'Ciao,',
              'Questa è la tua tredicesima lezione di italiano prima di andare in vacanza, ma facciamo finta di già essere in Abruzzo. Nell’ultima lezione siamo arrivati da Nunzia, a Lanciano. Nunzia ci ha invitato in casa e ci ha offerto un aperitivo, con uno spuntino, che vale come un antipasto. Dopo aver fatto i convenevoli, e gradito l’antipasto, eccoci ora in strada per il ristorante. Abbiamo prenotato un tavolo da Nando, alla Trattoria della Forchetta. Nando è un personaggio che da solo fa sia la cucina, che il servizio in sala. È sempre raccomandabile andare a pranzo o a cena in un locale dove lo chef, il capo cucina, ti serve al tavolo, ti consiglia su cosa è più fresco, o di stagione.',
            ],
          },
          {
            type: 'heading',
            text: 'Conversazione – non leggere le parti sottolineate',
          },
          {
            type: 'dialogue',
            turns: [
              { speaker: 'Marco entra per primo', text: 'Buongiorno Nando. Abbiamo riservato un tavolo per 3, a nome Marco, per la una.' },
              { speaker: 'Nando', text: 'Certo. Ecco il vostro tavolo. Prego, accomodatevi! Vi porto un aperitivo per cominciare?' },
              { speaker: 'Nunzia', text: 'No, grazie. L’abbiamo già bevuto a casa.' },
              { speaker: 'Marco', text: 'Nunzia ci ha detto che le Sue lasagne sono “la fine del mondo!” Vero?' },
              { speaker: 'Nando', text: 'Verissimo. Le ho fatte ieri. Le lasagne sono sempre più buone il giorno dopo. Le abbiamo con la carne o vegetariane.' },
              { speaker: 'Anna', text: 'Fantastico. Per me vegetariane.' },
              { speaker: 'Nunzia', text: 'Vegetariane anche per me.' },
              { speaker: 'Marco', text: 'Per me con la carne. E ci porta anche una bottiglia di rosso della casa? E una bottiglia grande d’acqua minerale gassata.' },
              { speaker: 'Nando', text: 'Perfetto. Arrivo subito con le bevande e il cestino del pane.' },
              { speaker: 'Anna', text: 'Ce ne porti anche una d’acqua liscia, piccola per favore.' },
              { speaker: 'Marco', text: 'Avete fame?' },
              { speaker: 'Anna', text: 'Sì, ma non roviniamoci l’appetito mangiando troppo pane.' },
              { speaker: 'Nunzia', text: 'Vero! Mi piace troppo il pane fresco e croccante.' },
              { speaker: 'Marco', text: 'Le lasagne sono buone sia appena sfornate, che riscaldate il giorno dopo.' },
              { speaker: 'Nunzia', text: 'Sì, vedrai che Nando serve porzioni molto abbondanti. Ci saranno resti da portare a casa.' },
              { speaker: 'Marco', text: 'I resti sono tutti per te, Nunzia, avrai da mangiare per alcuni giorni.' },
              { speaker: 'Anna', text: 'Ecco Nando con le lasagne. Ho una fame da lupo!' },
              { speaker: 'Nunzia', text: 'Mi raccomando, tenete un po’ di spazio per il dolce. Nando fa il tiramisù fresco. Ne ha ancora, vero Nando?' },
              { speaker: 'Nando', text: 'Sì certo, ve ne metto da parte 3 piattini.' },
              { speaker: 'Anna', text: 'Buon appetito.' },
              { speaker: 'Anna e Marco', text: 'Grazie, buon appetito anche a te.' },
              { speaker: 'Nunzia', text: 'Prima facciamo un brindisi. “Alziamo il bicchiere alla faccia di Curzio, che ci ha fatto conoscere.”' },
              { speaker: 'Anna', text: 'E ci ha insegnato tante belle cose.' },
              { speaker: 'Marco', text: 'E ci ha motivato a continuare a studiare. “Brindiamo a Curzio!”' },
            ],
          },
          {
            type: 'note',
            text: 'I mesi – nota che giorni, mesi e stagioni si scrivono con l’iniziale minuscola.',
          },
          {
            type: 'vocab',
            items: [
              'gennaio',
              'febbraio',
              'marzo',
              'aprile',
              'maggio',
              'giugno',
              'luglio',
              'agosto',
              'settembre',
              'ottobre',
              'novembre',
              'dicembre',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'per-lavoro',
    title: 'Parliamo Italiano per lavoro o per studiare',
    shortTitle: 'Per lavoro o studiare',
    levelLabel: 'Medium Level',
    description: 'Work and study Italian — coming soon.',
    sortOrder: 6,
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
    sortOrder: 7,
    status: 'coming',
    lessons: [],
  },
  {
    id: 'dialett',
    title: 'Parliamo nell’Antica Lingua Insubrica, Dialétt Ticines',
    shortTitle: 'Dialétt Ticines',
    levelLabel: 'Advanced · Dialect',
    description: 'Ticinese dialect — challenging pronunciation and writing — coming soon.',
    sortOrder: 8,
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

export function lessonOrder(lesson: Lesson): number {
  return lesson.order ?? lesson.number;
}

export function lessonPath(seriesId: string, number: number): string {
  return `/lessons/${seriesId}/${number}`;
}

export function seriesPath(seriesId: string): string {
  return `/lessons/${seriesId}`;
}
