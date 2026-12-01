// Traduzione italiana. Qui ci sono solo i testi: link, immagini e nomi
// arrivano da content.js. Gli elenchi seguono lo stesso ordine dell’inglese.

export default {
  profile: {
    tagline: 'Ricercatrice nella collaborazione uomo-robot:\nstudio come le persone interagiscono con la Physical AI',
    keepTogether: ['collaborazione uomo-robot', 'Physical AI'],
    offer: {
      title: 'Cosa offro al mio datore di lavoro',
      items: [
        'Capacità di apprendimento e onestà intellettuale, con un approccio curioso e riflessivo.',
        'Pensiero laterale per risolvere i problemi in modo creativo.',
        'Esperienza in team eterogenei (per età, competenze, nazionalità e percorsi di vita), con un atteggiamento sensibile, collaborativo e aperto.',
      ],
    },
  },

  story: {
    intro: 'Una visione sviluppata lungo la strada, competenze costruite passo dopo passo.',
    path: [
      {
        place: 'Milano, Italia',
        when: 'In una ventosa sera di fine estate…',
        text: 'Nata e cresciuta a Milano — ma nessuno mi ha insegnato a essere una **fashion victim**.',
        image: { alt: 'La cupola di vetro della Galleria Vittorio Emanuele II a Milano, vista dal basso' },
      },
      {
        place: 'Düsseldorf, Germania',
        when: 'A 21 anni, è ora di lasciare il nido…',
        text: 'Grazie a una **borsa Erasmus**, ho frequentato gli ultimi due semestri della mia **laurea triennale in Psicologia e Scienze Cognitive** all’Università Heinrich Heine e ho imparato il **tedesco**.',
        image: { alt: 'Una sfera di vetro che riflette lo skyline di Düsseldorf e la Rheinturm al tramonto' },
      },
      {
        place: 'Trento, Italia',
        when: 'In fuga dal Covid, nascosta in valli remote…',
        text: 'A 23 anni sono stata ammessa alla **laurea magistrale in Human-Computer Interaction** dell’Università di Trento: insieme ad altri 25 studenti ho studiato come integrare i **fattori umani** nella progettazione tecnologica e ho girato le **Dolomiti**.',
        image: { alt: 'Le vette frastagliate delle Dolomiti sopra una baita di legno e prati verdi' },
      },
      {
        place: 'Vienna, Austria',
        when: 'Un 2° Erasmus a 24 anni, appena oltre confine…',
        text: 'Ho vinto una borsa per studiare un semestre alla **TU Wien**, poi – dopo una breve pausa come **stagista** in un’agenzia digitale italiana – sono tornata in questa splendida capitale per scrivere una **tesi di ricerca sulla collaborazione uomo-robot**.',
        image: { alt: 'La facciata colorata della Hundertwasserhaus a Vienna' },
      },
      {
        place: 'Brisbane, Australia',
        when: 'Abbastanza audace da iniziare un dottorato a 26 anni…',
        text: 'Con la laurea magistrale in tasca, sono volata dall’altra parte del mondo per proseguire la mia ricerca all’**Australian Cobotics Centre**, sotto il **sole**.',
        image: { alt: 'Palme e la laguna di South Bank con lo skyline di Brisbane' },
      },
      {
        place: 'Eindhoven, Paesi Bassi',
        when: 'Passando a una ricerca più applicata…',
        text: 'Ora sono nella fase finale di un [Engineering Doctorate in Designing Human-System Interaction](https://www.tue.nl/en/education/graduate-school/engd-designing-human-system-interaction/) alla TU/e di Eindhoven, e mi rendo conto che **non si finisce mai di imparare**.',
        image: { alt: 'L’Evoluon di Eindhoven, a forma di disco volante, illuminato di blu di notte' },
      },
    ],
    facts: {
      title: 'Impegno civico',
      gallery: [
        {
          alt: 'Eleonora con altri sette giovani davanti alla parete «Recharge Europe» dello European Forum Alpbach',
          text: 'Sono membro del consiglio direttivo del [Club Alpbach Italy](https://alpbach-italia.lovable.app/board) (ex Club Alpbach Trentino), in cui sono entrata dopo aver vinto una borsa di studio per prendere parte all’[European Forum Alpbach 2022](https://www.alpbach.org/). Nel mio ruolo attuale mi occupo della **gestione dei social media**; in precedenza ero responsabile di **Fundraising & Alumni Engagement**. Faccio anche da **buddy**, coprendo altre funzioni quando gli altri membri del direttivo non hanno disponibilità.',
        },
        {
          alt: 'Un grande gruppo di scout seduti insieme in una piazza lastricata davanti a una chiesa con cupola',
          text: 'A 9 anni sono entrata nel [CNGEI](https://cngei.it/), il movimento scout laico italiano. Da adulta sono stata capo scout volontaria per ragazze e ragazzi dagli 8 ai 16 anni. **Scout una volta, scout per sempre.**',
        },
        {
          alt: 'Amici sorridenti attorno a una tavola apparecchiata per una cena italiana, sotto bandierine tricolori',
          text: 'Faccio parte della community [Donatues](https://donatues.com/): ogni tanto mi piace organizzare una **cena italiana** per studenti **neurodivergenti** nel campus della TU/e.',
        },
      ],
    },
  },

  projects: [
    {
      title: 'Rafforzare l’autonomia e la competenza dei saldatori',
      subtitle: 'Progettare interfacce uomo-robot per celle di saldatura basate sull’IA',
      location: 'Eindhoven, Paesi Bassi',
      summary:
        'Un caso studio di design a metodi misti su come le celle di saldatura multi-robot basate sull’IA cambieranno il lavoro degli operatori, e su come le interfacce possano sostenerne l’autonomia e la competenza invece di eroderle.',
      role: 'Engineering Doctorate (EngD) Trainee',
      funding: {
        before: 'Il progetto COROB (Cooperative robotics powered by AI and data for flexible production cells) è finanziato dal programma ',
        linkText: 'Horizon Europe',
        after: ' dell’UE nell’ambito dell’accordo di sovvenzione n. 101120640. Le opinioni espresse sono tuttavia solo quelle dell’autore o degli autori e non riflettono necessariamente quelle dell’Unione europea. Né l’Unione europea né l’autorità concedente possono esserne ritenute responsabili.',
      },
      problem:
        'I robot basati sull’IA trasformeranno saldatori esperti in supervisori di una produzione semi-automatizzata. La collaborazione uomo-robot promette sicurezza e produttività, ma il suo impatto sul senso di autonomia, competenza e relazione dei lavoratori è ancora poco esplorato. Come può l’interfaccia mantenere gli operatori al comando e aiutarli a crescere?',
      roleDetail: [
        'Ho condotto la contextual inquiry e l’intervista all’esperto presso il centro di R&S',
        'Ho creato il questionario e l’ho reso disponibile in inglese, spagnolo e greco',
        'Ho progettato i focus group basati su scenari (personas e workflow probe)',
        'Ho analizzato tutti i dati e tradotto i risultati in implicazioni di design',
      ],
      outcomes: [
        'Mappati i punti critici del passaggio dalla saldatura manuale a quella robotizzata',
        'Questionario: soddisfazione attesa alta (5,67/7) ma fiducia solo moderata (4,38/7)',
        '9 implicazioni di design, ad es. punti di approvazione, avvisi spiegabili, onboarding progressivo',
        'Concept di interfaccia low-code per il controllo qualità, per addestrare i modelli di IA',
      ],
      background: [
        { label: 'Contesto', text: '[COROB](https://corob-project.eu/), un progetto europeo Horizon Europe che sviluppa due celle multi-robot basate sull’IA: saldatura ad arco senza attrezzature di fissaggio (GMAW) e riparazione di utensili tramite produzione additiva ad arco e filo (WAAM).' },
        { label: 'Progetto', text: 'Esplorare come l’adozione dei robot trasformerà le pratiche di lavoro degli operatori, e come interfacce progettate con intenzione possano sostenerne i bisogni psicologici di base.' },
        { label: 'Metodo', text: 'Caso studio di design (Wulf) a metodi misti, analizzato in modo induttivo e attraverso il framework METUX (Motivation, Engagement and Thriving in UX).' },
      ],
      process: [
        {
          title: 'Revisione della letteratura accademica e della documentazione di processo',
          period: 'nov–gen 2024',
          short: 'Mappata la distribuzione dei compiti tra l’operatore e il sistema robotico, tenendo conto delle rispettive capacità e limiti rispetto ai processi da automatizzare (GMAW e WAAM).',
          paragraphs: [
            'Ho analizzato la documentazione del progetto COROB per mappare funzionalità e vincoli delle due celle. Nella cella di saldatura, due robot prelevano, posizionano e allineano i pezzi guidati dalla visione artificiale, un cobot salda e l’IA corregge la traiettoria in tempo reale mentre i sensori controllano la saldatura.',
            'L’operatore carica i pezzi, avvia i lavori, monitora il processo e ispeziona il risultato. Persone e robot condividono spazio e obiettivo, ma agiscono in sequenza: cooperazione uomo-robot con controllo condiviso.',
          ],
        },
        {
          title: 'Contextual inquiry',
          period: 'feb 2025',
          short: 'Visita al [centro R&S di LORTEK](https://www.lortek.es/en): tour delle celle di saldatura ad arco e del laboratorio per prove distruttive, e intervista a un ex saldatore manuale.',
          paragraphs: [
            'Nel [centro di R&S di LORTEK](https://www.lortek.es/en), il principale partner del progetto, ho visitato le celle di saldatura ad arco e il laboratorio per prove distruttive, osservando il personale al lavoro. Ho condotto un’intervista semi-strutturata a un ex saldatore manuale che oggi lavora come tecnico di saldatura robotizzata, con la mediazione di un giovane ingegnere ricercatore che ha aiutato a tradurre dall’inglese allo spagnolo/euskera (e viceversa) quando necessario.',
            'La codifica aperta ha fatto emergere temi come il passaggio dal sapere artigiano tacito a un’indagine basata sui dati, il guadagno in sicurezza contro la perdita della sfida artigianale, lunghe preparazioni con un’esecuzione rigida e la crescita delle competenze grazie al mentoring degli esperti.',
          ],
        },
        {
          title: 'Questionario',
          short: '12 professionisti del manifatturiero, reclutati tramite il consorzio COROB, hanno valutato accettazione e UX della tecnologia e dato feedback su distribuzione dei compiti e modalità di interazione.',
          paragraphs: [
            'Per triangolare, ho diffuso un questionario attraverso la rete COROB, in inglese, spagnolo e greco. 12 professionisti del settore manifatturiero si sono immaginati alla guida di una cella di saldatura multi-robot e hanno compilato le scale Affinity for Technology (ATI), TAM-Reloaded e HUROX, oltre a domande aperte su interazione e visualizzazione dei dati.',
            'I partecipanti si aspettavano una soddisfazione alta (M = 5,67/7) e una buona facilità di apprendimento (5,13), ma controllabilità (4,92) e soprattutto fiducia (4,38) erano più basse. La protezione dei dati è stata la preoccupazione più evidente.',
          ],
        },
        {
          title: 'Focus group',
          short: 'Personas e workflow probe con 8 esperti.',
          paragraphs: [
            'L’accesso diretto ai saldatori in officina era limitato, quindi due focus group basati su scenari hanno proiettato esperti del settore in futuri realistici: cinque stakeholder di COROB e tre esperti esterni, tra cui un ex saldatore e due specialisti di HRI.',
            'I partecipanti hanno ripercorso i workflow probe di ciascuna cella e quattro personas immaginarie, da un saldatore senior con 30 anni di esperienza a un giovane ingegnere robotico, discutendo di quando gli operatori si sentirebbero o meno al comando.',
          ],
        },
        {
          title: 'Sintesi',
          short: 'Risultati triangolati attraverso la lente METUX.',
          paragraphs: [
            'I risultati delle tre fonti sono stati triangolati e ricondotti ad autonomia, competenza e relazione. Sono emersi tre temi: onboarding e preparazione sono grandi ostacoli all’adozione; l’esperienza tacita di saldatura e le competenze di robotica sono complementari, non intercambiabili; e gli operatori vogliono trasparenza e l’ultima parola sulle decisioni di qualità.',
            'Ne sono nate 9 implicazioni di design, dall’onboarding progressivo e il mentoring a finestre di errore spiegabili, comandi per intervenire, punti di approvazione e registri delle attività che preservano il sapere degli esperti.',
          ],
        },
        {
          title: 'Concept di interfaccia',
          short: 'Modulo low-code per il controllo qualità assistito dall’IA.',
          paragraphs: [
            'In coordinamento con i partner di COROB, il modulo di controllo qualità è stato progettato come strumento low-code che permette agli esperti di saldatura di addestrare i modelli di IA che valutano la qualità delle saldature. Gli operatori annotano i dati dei sensori raccolti durante il processo, convalidando i difetti rilevati e aggiungendone di nuovi, così che la loro esperienza resti centrale.',
            'I mock-up sono stati rivisti in valutazioni euristiche con gli stakeholder di COROB e verificati rispetto alle linee guida per le interfacce HRI.',
          ],
        },
      ],
      nextSteps: [
        'Trasformare il mock-up in un prototipo web interattivo',
        'Testarlo in studi Wizard-of-Oz con saldatori, operatori e personale di manutenzione',
        'Verificare se procedure guidate di onboarding e un chatbot IA migliorano la competenza percepita',
        'Verificare se spiegazioni, punti di approvazione e possibilità di intervento migliorano fiducia e autonomia',
      ],
    },
    {
      subtitle: 'Collaborazione uomo-robot per l’Industria 5.0',
      location: 'Vienna, Austria',
      summary:
        'Una soluzione Human-in-the-Loop per semi-automatizzare l’ispezione di qualità e la lucidatura di lavabi in ceramica, progettata con e per gli operai e valutata in una simulazione in realtà virtuale.',
      role: 'Ricercatrice junior in un team interdisciplinare',
      problem:
        'Lucidare e ispezionare lavabi in ceramica è un lavoro manuale che si basa sull’abilità artigianale. Alcune PMI austriache volevano semi-automatizzarlo con un robot mantenendo il lavoratore nel processo: serve quindi un modo di dividere il compito tra persone e robot che risulti intuitivo, sicuro e affidabile.',
      roleDetail: [
        'Ho partecipato alla contextual inquiry con gli utenti finali',
        'Ho contribuito a modellare il nuovo scenario di attività uomo-robot',
        'Ho disegnato gli schizzi digitali dei quattro concept di interazione',
        'Ho contribuito allo studio con utenti in VR e all’analisi dei dati',
      ],
      outcomes: [
        'Un modello di attività centrato sul lavoratore, basato sull’osservazione in reparto',
        'Quattro concept di interazione in realtà mista messi a confronto diretto',
        'Studio in VR con 30 partecipanti, tra cui 5 veri utenti finali',
        'Linee guida di design triangolate per la fase di sviluppo successiva',
      ],
      background: [
        { label: 'Contesto', text: 'Progetto faro sull’automazione basata sull’IA per un’Industria 5.0, in collaborazione con PMI austriache.' },
        { label: 'Progetto', text: 'Sviluppo di una soluzione Human-in-the-Loop per la semi-automazione di processi produttivi.' },
        { label: 'Metodo', text: 'Approccio a metodi misti, design centrato sul lavoratore.' },
      ],
      process: [
        {
          title: 'Contextual inquiry',
          short: 'Osservati e intervistati i lucidatori sul posto.',
          paragraphs: [
            'Durante un workshop con gli utenti finali è stata condotta una contextual inquiry: abbiamo osservato e parlato con gli operai addetti alla lucidatura manuale dei lavabi.',
          ],
        },
        {
          title: 'Modello di attività',
          short: 'Modellato uno scenario uomo-robot senza recinzioni.',
          paragraphs: [
            'Le informazioni raccolte in reparto sono servite a modellare un nuovo scenario d’uso: una collaborazione congiunta e senza recinzioni tra un robot e un operatore umano per l’ispezione di qualità e la lucidatura dei lavabi in ceramica.',
          ],
        },
        {
          title: 'Prototipazione iterativa',
          short: 'Schizzate 4 varianti di interazione in realtà mista.',
          paragraphs: [
            'A partire da quello scenario, abbiamo ideato un sistema di interazione uomo-robot per semi-automatizzare il lavoro degli operai, costruito attorno a un’interfaccia in realtà mista a proiezione.',
            'Sono state delineate quattro varianti, che differivano per dispositivi e canali usati per l’input dell’utente e l’output del robot, con l’obiettivo di individuare la migliore in termini di esperienza utente oggettiva e soggettiva.',
            'Ho disegnato gli schizzi digitali delle quattro configurazioni in Procreate su iPad Pro. I wireframe sono stati rivisti in modo iterativo in sessioni di critica separate fino alla versione finale.',
          ],
        },
        {
          title: 'Test con gli utenti',
          short: 'Studio in VR con 30 partecipanti, think-aloud.',
          paragraphs: [
            'Un ingegnere junior del team ha sviluppato una simulazione in realtà virtuale che riproduceva le configurazioni in modo realistico e immersivo: quattro condizioni, presentate in ordine casuale, con un disegno within-subject.',
            '30 partecipanti hanno svolto il compito di ispezione e lucidatura in VR, interagendo con il robot attraverso le quattro modalità e pensando ad alta voce: 25 persone con un profilo tecnico (dal panel di partecipanti dell’AIT e studenti della TU Wien) e 5 utenti finali del reparto controllo qualità.',
            'I partecipanti hanno compilato un questionario iniziale, un questionario dopo ogni condizione e un’intervista finale semi-strutturata.',
          ],
        },
        {
          title: 'Risultati',
          short: 'Dati triangolati in linee guida di design.',
          paragraphs: [
            'Per confrontare le condizioni abbiamo combinato le prestazioni nella simulazione in VR, le autovalutazioni dei questionari e un’analisi tematica delle trascrizioni delle interviste e delle note di osservazione.',
            'Nessuna configurazione è risultata significativamente migliore. La domanda di ricerca iniziale è rimasta aperta, ma lo studio ha prodotto linee guida di design chiave per lo sviluppo futuro della soluzione.',
            'La mia idea è stata infine realizzata da Profactor.',
          ],
          link: { label: 'Vedi la soluzione su Profactor' },
        },
      ],
      learnings: [
        'Ho affinato le mie competenze di design digitale e di sketching.',
        'Ho usato diversi strumenti di ricerca e metodi di analisi per arrivare alla triangolazione.',
        'Ho migliorato la stesura di report e le presentazioni in inglese e in tedesco.',
        'Lavoro di squadra in un ambiente multiculturale e interdisciplinare.',
      ],
    },
    {
      subtitle: 'Stagista UX designer in una società di consulenza IT',
      summary:
        'Un tirocinio curriculare di 6 mesi in una società di consulenza IT: ideazione, progettazione e test di piattaforme web per il Consorzio per l’Innovazione Tecnologica delle Camere di Commercio italiane, con un approccio Agile.',
      role: 'Stagista UX Design',
      problem:
        'Due piattaforme web commissionate dal Consorzio per l’Innovazione Tecnologica delle Camere di Commercio italiane dovevano essere progettate attorno ai loro utenti e rilasciate in un contesto Agile.',
      roleDetail: [
        'Ho creato personas a partire da web analytics e ricerche precedenti',
        'Ho delineato una customer journey per mappare l’esperienza utente',
        'Ho realizzato wireframe di pagine web con il visual designer junior',
        'Ho preparato il foglio di calcolo per gli User Acceptance Test (UAT) interni',
      ],
      outcomes: [
        'Wireframe rivisti e adattati in base al feedback del cliente',
        'Diversi cicli di Alpha Testing per individuare bug e problemi di usabilità prima del rilascio',
        'Piattaforme web lanciate nella versione completa a fine 2022',
      ],
      background: [
        { label: 'Contesto', text: 'Tirocinio curriculare di 6 mesi in una società di consulenza IT.' },
        { label: 'Progetti', text: 'Due progetti principali commissionati dal Consorzio per l’Innovazione Tecnologica delle Camere di Commercio italiane.' },
        { label: 'Metodo', text: 'Design Thinking, User-Centered Design e prototipazione Agile.' },
      ],
      process: [
        {
          title: 'Ideazione',
          short: 'Consulenza con il cliente, personas, customer journey.',
          paragraphs: [
            'I progetti sono iniziati con una consulenza iniziale con i clienti per individuare i requisiti di design principali.',
            'Le personas sono state sviluppate a partire da web analytics e ricerche precedenti per conoscere meglio gli utenti target. È stata delineata una customer journey per visualizzare il processo interattivo e mappare l’esperienza utente.',
          ],
        },
        {
          title: 'Design iterativo',
          short: 'Wireframe in Miro, rivisti con il cliente.',
          paragraphs: [
            'Insieme al visual designer junior ho realizzato i wireframe delle pagine web in Miro. I prototipi sono stati rivisti e adattati progressivamente in base al feedback del cliente.',
          ],
        },
        {
          title: 'Debug',
          short: 'Foglio UAT e cicli di Alpha Testing.',
          paragraphs: [
            'Ho preparato il foglio di calcolo per gli User Acceptance Test (UAT) interni e ho lavorato con il team di sviluppo su diversi cicli di Alpha Testing prima del rilascio, per individuare bug e problemi di usabilità.',
            'I progetti sono proseguiti dopo la fine del mio tirocinio a luglio 2022, e le piattaforme web sono state lanciate nella versione completa a fine 2022.',
          ],
        },
      ],
      learnings: [
        'Sviluppo Agile nel contesto in continua evoluzione della consulenza IT.',
        'Capacità creative e di problem solving nell’ideazione e nella progettazione.',
        'Lavoro di squadra con designer e sviluppatori sui deliverable UX.',
        'Reportistica e presentazioni agli stakeholder.',
      ],
    },
  ],

  masterHci: {
    title: 'Laurea magistrale in HCI',
    intro: 'Progetti a cui ho contribuito durante la laurea magistrale in Human-Computer Interaction, tra Trento e Vienna.',
    diversity: {
      title: 'Paesi diversi, team eterogenei',
      text: 'Ho lavorato in paesi diversi, in team eterogenei per età, competenze, nazionalità e storie personali.',
      places: ['Trento, Italia', 'Vienna, Austria'],
      dimensions: ['Età', 'Competenze', 'Nazionalità', 'Storie personali'],
    },
  },

  uniProjects: [
    {
      subtitle: 'Ideare un’installazione in realtà aumentata a Vienna',
      university: 'TU Wien — MSc Media and Human-Centered Computing (Erasmus)',
      course: 'Design Thinking — Ideazione',
      role: 'Ricercatrice e creativa in un team orizzontale',
      method: 'Design thinking, ricerca qualitativa, workshop e giochi di design',
      output: 'Risultati di ricerca, concept di design',
      brief:
        'Progetto di gruppo: un’applicazione in realtà aumentata per promuovere comportamenti sostenibili e l’uso dello spazio pubblico nel quartiere di Seestadt Aspern, a Vienna.',
      steps: [
        { title: 'Esplorare Seestadt', text: 'Durante una visita guidata abbiamo notato la scarsità di verde e un uso ridotto degli spazi pubblici.' },
        { title: 'Ideare', text: 'Un sistema in RA che proietta alberi e oggetti virtuali per animare l’area grigia davanti alla stazione della metro.' },
        { title: 'Letteratura ed esperti', text: 'Ho analizzato la letteratura e intervistato 3 esperti di applicazioni VR/AR centrate sull’utente sui fattori umani da considerare.' },
        { title: 'Cultural probe', text: 'Due sfide settimanali sulla mobilità sostenibile e sui servizi che le persone vorrebbero avere vicino.' },
        { title: 'Personas e scenari', text: 'User journey per individuare criticità e direzioni di design.' },
        { title: 'Workshop di design', text: 'Definiti l’arredo dell’installazione e i criteri per evitare il sovraffollamento visivo.' },
        { title: 'Gioco di design', text: 'Un gioco da tavolo su cosa si prova a condividere uno spazio virtuale e a modificarlo insieme.' },
        { title: 'Oggetto provocatorio', text: 'Un poster a favore di più automobili, testato a Seestadt e alla TU Wien.' },
      ],
      result:
        'Un arredo modulare e accessibile con sensori e un codice QR, e un ambiente in RA in cui le piante crescono man mano che aumentano i passeggeri della metro.',
      learnings: [
        'Adozione di una mentalità design thinking',
        'Uso di molteplici strumenti di ricerca e creativi',
        'Problem solving e coordinamento del team nonostante le restrizioni del lockdown',
      ],
    },
    {
      subtitle: 'Indagare l’esperienza degli studenti che seguono le lezioni a distanza',
      university: 'Università di Trento — MSc Human-Computer Interaction',
      course: 'Ricerca qualitativa e design partecipativo',
      role: 'UX researcher in un team orizzontale',
      method: 'Ricerca qualitativa, workshop di design partecipativo',
      output: 'Risultati di ricerca, personas, materiali del workshop',
      brief:
        'Progetto di gruppo: indagine sull’esperienza degli studenti universitari con le lezioni su Zoom e sui rimedi contro la «Zoom fatigue».',
      steps: [
        { title: 'Definire la domanda', text: 'Zoom fatigue: disagio e stanchezza dovuti all’uso prolungato delle piattaforme di videochiamata (Nadler, 2020).' },
        { title: 'Ricerca multimetodo', text: 'Etnografia virtuale di 5 ambienti, 2 interviste per membro del team e 1 focus group online con 5 studenti.' },
        { title: 'Analizzare', text: 'Analisi tematica e diagrammi di affinità: benessere ridotto, calo della produttività, mancanza di interazioni sociali.' },
        { title: 'Workshop partecipativo', text: 'Dopo un pilota, due gruppi di studenti hanno trasformato scenari negativi in scenari migliori.' },
      ],
      result:
        'Direzioni di design tratte dai materiali del workshop, raccolte in un documento per gli studenti che iniziano per la prima volta lezioni online.',
      learnings: [
        'Ho sperimentato diverse tecniche di ricerca qualitativa',
        'Ho riesaminato criticamente processo e risultati alla ricerca di bias, da sola e con il mio team',
        'Ho moderato il focus group e co-moderato il workshop',
      ],
    },
    {
      title: 'Piattaforma di e-learning',
      subtitle: 'Per alunni con Bisogni Educativi Speciali',
      university: 'Università di Trento — MSc Human-Computer Interaction',
      course: 'Tecnologie per l’educazione',
      role: 'UX designer in un team orizzontale, comunicazione con gli stakeholder',
      method: 'Design centrato sull’utente, approccio iterativo',
      output: 'Wireframe ad alta fedeltà dell’interfaccia della piattaforma',
      brief:
        'Progetto di gruppo: progettazione di una piattaforma di e-learning per alunni con disturbi dell’apprendimento, con la supervisione di psicologi cognitivi e sviluppatori web.',
      steps: [
        { title: 'Definire le linee guida', text: 'Principi WCAG e ricerca bibliografica. Mi sono concentrata sulla dislessia e sull’insegnamento ad alunni dislessici.' },
        { title: 'Pianificare con i committenti', text: 'Sessione di domande con il comitato di esperti su utenti finali, contesto d’uso e funzionalità chiave. Abbiamo lavorato sull’interfaccia per gli insegnanti.' },
        { title: 'Architettura dell’informazione', text: 'Diagrammi entità-relazione e modelli di attività per scenari come la didattica sincrona e asincrona.' },
        { title: 'Pensare > Progettare > Valutare', text: 'Schizzi su carta, poi wireframe in InVision e Miro, rivisti dopo incontri periodici con gli esperti.' },
      ],
      result:
        'Un mock-up valutato con il voto massimo da esperti e docenti, destinato a essere integrato nella piattaforma completa per le scuole del Trentino-Alto Adige.',
      learnings: [
        'Lavoro di squadra tra informatica, informatica dei media e psicologia',
        'Diagrammi per tracciare il flusso di lavoro degli utenti e individuare le funzionalità chiave',
        'Capacità di presentazione e mediazione con il comitato di esperti',
      ],
    },
  ],

  references: [
    { date: 'Dicembre 2026', context: 'Ricercatrice dottoranda, COROB · progetto europeo Horizon Europe' },
    { date: 'Novembre 2026', context: 'EngD trainee, Università Tecnica di Eindhoven' },
    { date: 'Febbraio 2026', context: 'Ricercatrice dottoranda, COROB · progetto europeo Horizon Europe' },
    { date: 'Giugno 2024', context: 'Tutor, DXB110 Principles of Interaction and UX Design' },
    { date: 'Giugno 2023', context: 'Borsa di dottorato, Australian Cobotics Centre' },
    { date: 'Aprile 2023', context: 'Ricercatrice laureata, AIT Center for Technology Experience' },
  ],
};
