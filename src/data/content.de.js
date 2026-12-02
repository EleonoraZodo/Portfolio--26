// Deutsche Übersetzung. Hier stehen nur die Texte: Links, Bilder und Namen
// kommen aus content.js. Listen folgen derselben Reihenfolge wie im Englischen.

export default {
  profile: {
    tagline: 'Forscherin im Bereich Mensch-Roboter-Kollaboration:\nIch untersuche, wie Menschen mit physischer KI interagieren',
    keepTogether: ['Mensch-Roboter-Kollaboration', 'physischer KI'],
    offer: {
      title: 'Was ich meinem Arbeitgeber biete',
      items: [
        'Lernfähigkeit und intellektuelle Ehrlichkeit, mit einer neugierigen und reflektierten Herangehensweise.',
        'Laterales Denken für kreatives Problemlösen.',
        'Erfahrung in vielfältigen Teams (in Bezug auf Alter, Fachwissen, Nationalität und Lebensweg), mit einer sensiblen, kooperativen und offenen Haltung.',
      ],
    },
  },

  story: {
    intro: 'Eine Vision, die unterwegs gewachsen ist, Wissen, das Schritt für Schritt entstanden ist.',
    path: [
      {
        place: 'Mailand, Italien',
        when: 'An einem windigen Spätsommerabend…',
        text: 'Geboren und aufgewachsen in Mailand — aber niemand hat mir beigebracht, ein **Fashion Victim** zu sein.',
        image: { alt: 'Die Glaskuppel der Galleria Vittorio Emanuele II in Mailand, von unten gesehen' },
      },
      {
        place: 'Düsseldorf, Deutschland',
        when: 'Mit 21 Zeit, das Nest zu verlassen…',
        text: 'Dank eines **Erasmus-Stipendiums** habe ich die letzten zwei Semester meines **Bachelors in Psychologie und Kognitionswissenschaften** an der Heinrich-Heine-Universität absolviert und **Deutsch** gelernt.',
        image: { alt: 'Eine Glaskugel, in der sich die Düsseldorfer Skyline und der Rheinturm bei Sonnenuntergang spiegeln' },
      },
      {
        place: 'Trient, Italien',
        when: 'Auf der Flucht vor Corona, versteckt in abgelegenen Tälern…',
        text: 'Mit 23 wurde ich in den **Masterstudiengang Human-Computer Interaction** an der Universität Trient aufgenommen: Zusammen mit 25 anderen Studierenden lernte ich, **Human Factors** in die Technikgestaltung einzubeziehen, und wanderte durch die **Dolomiten**.',
        image: { alt: 'Zerklüftete Dolomitengipfel über einer Holzhütte und grünen Wiesen' },
      },
      {
        place: 'Wien, Österreich',
        when: 'Ein 2. Erasmus mit 24, gleich über der Grenze…',
        text: 'Ich erhielt ein Stipendium für ein Semester an der **TU Wien**. Nach einer kurzen Pause als **Praktikantin** bei einer italienischen Digitalagentur kehrte ich in diese schöne Hauptstadt zurück, um eine **Forschungsarbeit über Mensch-Roboter-Kollaboration** zu schreiben.',
        image: { alt: 'Die bunte Fassade des Hundertwasserhauses in Wien' },
      },
      {
        place: 'Brisbane, Australien',
        when: 'Mutig genug, mit 26 eine Promotion zu beginnen…',
        text: 'Mit dem Masterabschluss in der Tasche flog ich nach Australien, um meine Forschung am **Australian Cobotics Centre** fortzusetzen, im **Sonnenschein**.',
        image: { alt: 'Palmen und die South-Bank-Lagune vor der Skyline von Brisbane' },
      },
      {
        place: 'Eindhoven, Niederlande',
        when: 'Wechsel zu einer anwendungsnäheren Forschung…',
        text: 'Jetzt bin ich auf der Zielgeraden eines [Engineering Doctorate in Designing Human-System Interaction](https://www.tue.nl/en/education/graduate-school/engd-designing-human-system-interaction/) an der TU/e in Eindhoven und merke, dass **Lernen nie aufhört**.',
        image: { alt: 'Das untertassenförmige Evoluon in Eindhoven, nachts blau beleuchtet' },
      },
    ],
    facts: {
      title: 'Bürgerschaftliches Engagement',
      gallery: [
        {
          alt: 'Eleonora mit sieben anderen jungen Menschen vor der Wand „Recharge Europe“ beim Europäischen Forum Alpbach',
          text: 'Ich bin Vorstandsmitglied des [Club Alpbach Italy](https://alpbach-italia.lovable.app/board) (ehemals Club Alpbach Trentino), dem ich beigetreten bin, nachdem ich ein Stipendium für die Teilnahme am [Europäischen Forum Alpbach 2022](https://www.alpbach.org/) gewonnen hatte. In meiner aktuellen Rolle kümmere ich mich um das **Social-Media-Management**; zuvor war ich für **Fundraising & Alumni Engagement** verantwortlich. Außerdem bin ich als **Buddy** im Einsatz und übernehme andere Aufgaben, wenn anderen Vorstandsmitgliedern die Kapazität fehlt.',
        },
        {
          alt: 'Eine große Gruppe Pfadfinder sitzt zusammen auf einem gepflasterten Platz vor einer Kuppelkirche',
          text: 'Mit 9 Jahren wurde ich Mitglied des [CNGEI](https://cngei.it/), der säkularen Pfadfinderbewegung in Italien. Als Erwachsene war ich ehrenamtlich Gruppenleiterin für Pfadfinder zwischen 8 und 16 Jahren. **Einmal Pfadfinder, immer Pfadfinder.**',
        },
        {
          alt: 'Lächelnde Freunde an einem für ein italienisches Abendessen gedeckten Tisch, darüber Wimpel in den italienischen Farben',
          text: 'Ich bin Teil der [Donatues](https://donatues.com/)-Community: Ab und zu lade ich **neurodivergente** Studierende auf dem Campus der TU/e zu einem **italienischen Abendessen** ein.',
        },
      ],
    },
  },

  projects: [
    {
      title: 'Autonomie und Kompetenz von Schweißern angesichts der Automatisierung stärken',
      subtitle: 'Mensch-Maschine-Schnittstellen zur Steuerung von Multi-Roboter-Zellen für das kundenspezifische Lichtbogenschweißen gestalten',
      location: 'Eindhoven, Niederlande',
      summary:
        'Eine Design-Fallstudie mit gemischten Methoden darüber, wie KI-gestützte Mehrroboter-Schweißzellen die Arbeit von Bedienern verändern werden und wie Schnittstellen ihre Autonomie und Kompetenz stärken können, statt sie auszuhöhlen.',
      role: 'Engineering Doctorate (EngD) Trainee',
      funding: {
        before: 'Das Projekt COROB (Cooperative robotics powered by AI and data for flexible production cells) wird im Rahmen des EU-Programms ',
        linkText: 'Horizon Europe',
        after: ' unter der Finanzhilfevereinbarung Nr. 101120640 gefördert. Die geäußerten Ansichten und Meinungen entsprechen jedoch ausschließlich denen des Autors bzw. der Autoren und spiegeln nicht zwingend die der Europäischen Union wider. Weder die Europäische Union noch die Bewilligungsbehörde können dafür verantwortlich gemacht werden.',
      },
      problem:
        'KI-gestützte Roboter werden erfahrene Schweißer zu Aufsichtspersonen einer teilautomatisierten Produktion machen. Mensch-Roboter-Kollaboration verspricht Sicherheit und Produktivität, doch ihre Auswirkungen auf die psychologischen Bedürfnisse der Beschäftigten sind kaum erforscht. Wie kann die Schnittstelle das Gefühl von Kontrolle und Kompetenz der Schweißer bei der Interaktion mit den Robotern unterstützen?',
      roleDetail: [
        'Contextual Inquiry und Experteninterview im F&E-Zentrum durchgeführt.',
        'Umfrage erstellt und auf Englisch, Spanisch und Griechisch bereitgestellt.',
        'Szenariobasierte Fokusgruppen konzipiert (Personas und Workflow-Probes).',
        'Alle Daten analysiert und die Ergebnisse in Gestaltungsimplikationen übersetzt.',
      ],
      outcomes: [
        'Reibungspunkte beim Wechsel vom manuellen zum robotergestützten Schweißen erfasst.',
        'Umfrage: hohe erwartete Zufriedenheit (5,67/7), aber nur mäßiges Vertrauen (4,38/7).',
        '5 Gestaltungsimplikationen (z. B. schrittweises Onboarding, Freigabepunkte für KI-basierte Entscheidungen, Warnungen mit angeleiteter Fehlerbehebung).',
        'Low-Code-Interface-Modul zum Trainieren von ML-Modellen für die Fehlererkennung (Konzept).',
      ],
      background: [
        { label: 'Kontext', text: '[COROB](https://corob-project.eu/), ein EU-Projekt im Rahmen von Horizon Europe, das zwei KI-gestützte Mehrroboterzellen entwickelt: vorrichtungsfreies Lichtbogenschweißen (GMAW) und Werkzeugreparatur durch drahtbasierte additive Fertigung (WAAM). Im Konsortium leitet die [TU/e](https://corob-project.eu/2024/08/19/meet-the-consortium-eindhoven-university-of-technology-tu-e/) das menschzentrierte UX-Design und dessen Evaluation.' },
        { label: 'Projektumfang', text: 'Untersuchen, wie die Einführung der Roboter die Arbeitspraxis von Bedienern verändern werden und wie bewusst gestaltete Schnittstellen ihre psychologischen Grundbedürfnisse unterstützen können.' },
        { label: 'Methode', text: 'Design-Fallstudie ([Wulf et al., 2011](https://doi.org/10.1145/1958824.1958902)) mit gemischten Methoden, induktiv und mithilfe des METUX-Modells (Motivation, Engagement and Thriving in UX; [Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) ausgewertet.' },
      ],
      process: [
        {
          title: 'Sichtung der Fachliteratur und der Prozessdokumentation',
          short: 'Die Aufgabenverteilung zwischen Bediener und Robotersystem erfasst, unter Berücksichtigung ihrer jeweiligen Fähigkeiten und Grenzen in Bezug auf die zu automatisierenden Prozesse (GMAW und WAAM).',
          paragraphs: [
            'Ich habe die Projektdokumentation von COROB ausgewertet, um Funktionen und Einschränkungen der beiden Zellen auf ihrem angestrebten Technologie-Reifegrad (TRL) zu erfassen. Ziel war es, die Rolle von Schweißern als künftige Early Adopter der Technologie zu umreißen und herauszufinden, welche Fähigkeiten nötig sind, um die automatisierten Prozesse zu konfigurieren, zu überwachen und ihre Endqualität zu prüfen, und welche Funktionen die Benutzeroberfläche integrieren sollte, um die Prozesssteuerung zu erleichtern.',
            'Um Sicherheit und Effizienz zu maximieren, teilen Mensch und Roboter Arbeitsraum und Ziel, handeln aber nacheinander: Die Ablaufplanung lässt sich als sequenzielle Kollaboration einordnen ([Park et al., 2025](https://www.sciencedirect.com/science/article/pii/S0278612525002390)). Eine Sichtung aktueller einschlägiger Publikationen zeigte, dass es kaum Studien gibt, die bei der Entwicklung von HMIs und beim Entwurf der Architektur von Human-in-the-Loop-Systemen **Human Factors** und die **psychologischen Dimensionen der User Experience** berücksichtigen.',
          ],
        },
        {
          title: 'Contextual Inquiry',
          short: 'Besuch des [F&E-Zentrums von LORTEK](https://www.lortek.es/en): Rundgang durch die Lichtbogenschweißzellen und das Labor für zerstörende Prüfung sowie Interview mit einem ehemaligen Handschweißer.',
          paragraphs: [
            'Im [F&E-Zentrum von LORTEK](https://www.lortek.es/en), dem Hauptprojektpartner, habe ich die Lichtbogenschweißzellen und das Labor für zerstörende Prüfung besichtigt und dabei beobachtet, wie das Personal arbeitet und wie die Umgebung die Produktion beeinflusst. Ich habe ein halbstrukturiertes Interview mit einem ehemaligen Handschweißer geführt, der heute als Techniker für Roboterschweißen arbeitet; ein Junior-Forschungsingenieur half bei Bedarf beim Übersetzen zwischen Englisch und Spanisch/Euskera.',
            'Offenes Kodieren brachte Themen hervor wie den Wandel von implizitem Handwerkswissen zu datengestütztem Vorgehen, mehr Sicherheit gegenüber dem Verlust handwerklicher Herausforderung, lange Einrichtzeiten bei starrer Ausführung und Weiterqualifizierung durch Mentoring von Fachleuten.',
          ],
        },
        {
          title: 'Umfrage',
          short: '12 Fachleute aus der Fertigung, rekrutiert über das COROB-Konsortium, bewerteten Akzeptanz und UX der Technologie und gaben Feedback zu Aufgabenverteilung und Interaktionsmodalitäten.',
          chart: {
            title: 'Umfrageergebnisse, Mittelwerte von 7',
            caption: 'N = 12. Höhere Werte sind günstiger. Ethische und soziale Implikationen (Angst vor Jobverlust und vor dem Verlust des Kontakts zu Kollegen) sind umgepolt: Ein hoher Wert bedeutet wenig Sorge.',
            groups: [
              {
                title: 'Technikaffinität (ATI)',
                items: [
                  { label: 'Affinität zur Technikinteraktion' },
                ],
              },
              {
                title: 'Technologieakzeptanz (TAM-R)',
                items: [
                  { label: 'Subjektive Norm' },
                  { label: 'Selbstwirksamkeit' },
                  { label: 'Ethische Implikation (Angst vor Jobverlust)' },
                  { label: 'Soziale Implikation (Angst, den Kontakt zu Kollegen zu verlieren)' },
                  { label: 'Wahrgenommene Sicherheit' },
                  { label: 'Verhaltensabsicht' },
                  { label: 'Nachweisbarkeit der Ergebnisse' },
                  { label: 'Arbeitsrelevanz' },
                  { label: 'Wahrgenommene Freude' },
                  { label: 'Ergebnisqualität' },
                  { label: 'Wahrgenommener Nutzen' },
                  { label: 'Arbeitssicherheit' },
                  { label: 'Nutzungsverhalten' },
                  { label: 'Wahrgenommene Benutzerfreundlichkeit', note: 'mäßig' },
                  { label: 'Image' },
                  { label: 'Datenschutz', note: 'deutliche Sorge' },
                ],
              },
              {
                title: 'Mensch-Roboter-Erlebnis (HUROX)',
                items: [
                  { label: 'Zufriedenheit' },
                  { label: 'Erlernbarkeit' },
                  { label: 'Kontrollierbarkeit' },
                  { label: 'Vertrauen' },
                ],
              },
            ],
          },
          paragraphs: [
            'Zur Triangulation habe ich über die Partner des COROB-Konsortiums eine Online-Umfrage auf Englisch, kastilischem Spanisch und Griechisch verteilt. Die 12 Befragten waren Ingenieure, Schweißer und Techniker aus der Fertigung, alle Männer zwischen 21 und 41 Jahren mit bis zu über 10 Jahren Erfahrung. Sie stellten sich vor, eine Mehrroboter-Schweißzelle zu bedienen, und füllten die Skalen Affinity for Technology Interaction (ATI; [Franke et al., 2019](https://ati-scale.org/)), TAM-Reloaded ([Bröhl et al., 2016](https://link.springer.com/chapter/10.1007/978-3-319-40548-3_16)) und HUROX ([Apraiz et al., 2023](https://www.researchgate.net/publication/375406376_Development_and_validation_of_Human-Robot_Experience_HUROX_questionnaire_for_industrial_collaborative_contexts)) aus, dazu offene Fragen zu Interaktion und Datenvisualisierung. Ich habe die Skalen kombiniert, um **übergeordnete UX-Dimensionen** zu messen, und sich überschneidende Konstrukte ausgeschlossen. Alle drei sind validierte **psychometrische Skalen**.',
            'Die Befragten erwarteten hohe **Zufriedenheit**, d. h. Freude an der Arbeit neben den Robotern (M = 5,67/7), und gute **Erlernbarkeit**, d. h. das System gleich beim ersten Kontakt nutzen und mit Übung sicher beherrschen zu können (5,13). Niedriger fielen die **Kontrollierbarkeit** aus, d. h. das Gefühl, die Roboter im Griff zu haben (4,92), und besonders das **Vertrauen**, d. h. die Überzeugung, dass die Roboter wie vorgesehen arbeiten, ohne jemandem zu schaden (4,38). Die deutlichste Sorge betraf den **Datenschutz**, d. h. den Wunsch, dass der Roboter keine persönlichen Informationen aufzeichnet (2,38).',
          ],
        },
        {
          title: 'Fokusgruppen',
          short: 'Zwei Online-Fokusgruppen mit 8 Fachleuten, mit Personas und Workflow-Probes.',
          paragraphs: [
            'Versuche, örtliche Schweißbetriebe und Schweißschulen persönlich zu besuchen, waren nicht erfolgreich, daher haben wir **zwei szenariobasierte Online-Fokusgruppen** organisiert:\n- **COROB-Stakeholder** (30 Min.): ein leitender Automatisierungsingenieur, zwei Forschende in Digitalisierung und Robotersteuerung, ein IIoT-Datenarchitekt und ein Softwareingenieur mit Expertise in Anthropologie.\n- **Externe Fachleute** (75 Min.), rekrutiert über mein berufliches Netzwerk: ein Berater für digitale Transformation in der Metallbearbeitung und ehemaliger Schweißer, ein UX/UI-Berater mit Promotion in HRI und ein leitender HRI-Wissenschaftler.',
            'Die Teilnehmenden gingen Workflow-Probes beider Zellen und vier fiktive Personas durch, vom erfahrenen Schweißer mit 30 Jahren Berufspraxis bis zum jungen Robotikingenieur, und diskutierten, wo sich Bediener in Kontrolle fühlen würden und wo nicht.',
          ],
        },
        {
          title: 'Datenanalyse und Synthese mit dem METUX-Modell',
          link: { label: 'Zum Konferenzposter' },
          short: 'Ergebnisse auf Autonomie, Kompetenz und Verbundenheit bezogen; veröffentlicht auf der NordiCHI ’26.',
          paragraphs: [
            'Die Ergebnisse der drei Quellen wurden trianguliert und mithilfe des **METUX-Modells** ([Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) auf Autonomie, Kompetenz und Verbundenheit bezogen. METUX beschreibt, ob und wie eine Technologie – und ihr Design – drei psychologische Grundbedürfnisse erfüllt oder frustriert: **Autonomie**, d. h. Handlungsfähigkeit und Selbstbestimmtheit (Self-Endorsement) erleben und das eigene Handeln unter Kontrolle haben; **Kompetenz**, d. h. sich fähig und wirksam fühlen und wachsen können; und **soziale Eingebundenheit**, d. h. sich verbunden und zugehörig fühlen. Von den sechs Sphären der Technologieerfahrung habe ich mich auf drei konzentriert: **Adoption**, **Interface** und **Aufgabe**. Drei Themen stachen hervor:\n- Onboarding und Einrichtung sind große Hürden für die Einführung.\n- Implizites Schweißwissen und Robotikkenntnisse ergänzen sich und sind nicht austauschbar.\n- Bediener wünschen sich Transparenz und das letzte Wort bei Qualitätsentscheidungen.',
            'Daraus entstanden 5 Gestaltungsimplikationen:\n- Onboarding für neue Bedienpersonen bereitstellen (Tutorial und LLM-gestützter Chatbot).\n- Bedienpersonen befähigen und anleiten, die Baugruppe zu konfigurieren, insbesondere bei neuen Sonderserien.\n- Wesentliche Prozessparameter und explizite Fehlermeldungen mit wahrscheinlichen Ursachen und Lösungsschritten (per Wizard) anzeigen, basierend auf dem Aktivitätsprotokoll erfahrener Bedienpersonen.\n- Möglichkeiten zum Eingreifen in die Roboteraktivität und Kontrollpunkte, die bei kritischen Entscheidungen eine Eingabe der Bedienperson erfordern, deutlich anzeigen.\n- Bedienpersonen über Low-Code-Lösungen zur Fehlererkennung und -klassifizierung in das Training der ML-Algorithmen einbeziehen.',
            'Die Ergebnisse meiner Nutzerforschung mündeten in ein veröffentlichtes Late-Breaking-Work-Paper auf der [NordiCHI ’26](https://sites.uwasa.fi/nordichi2026/).',
          ],
        },
        {
          title: 'Schnittstellenkonzept',
          short: 'Mock-up der digitalen COROB-Plattform (HMI).',
          paragraphs: [
            'Parallel zur Nutzerforschung, die die erwartete User Experience umriss, haben wir am **Mock-up der Benutzeroberfläche** gearbeitet. Dank an [Yuanyuan Wu](https://www.linkedin.com/in/yuanyuan-wu-974a79301/), die das Designsystem im Rahmen ihres Final Master Project am Fachbereich Industrial Design der TU/e entwickelt hat.',
            'Als Teammitglied habe ich mich auf das Design des **Qualitätsprüfungsmoduls** konzentriert. Die Funktion ist als Low-Code-Werkzeug gedacht, mit dem Schweißexperten ML-Modelle zur Fehlererkennung trainieren können. Sie basiert auf der Active-Learning-Lösung, die COROB-Partner entwickelt haben. Nutzer annotieren während des Prozesses erfasste Daten, bestätigen erkannte Fehler und ergänzen neue, sodass ihre Expertise im Mittelpunkt bleibt.',
          ],
          after: [
            'Das Mock-up wurde in heuristischen Evaluationen mit COROB-Partnern von V1.0 bis V2.2 weiterentwickelt und dabei an den Richtlinien von Frijns und Schmidbauer ([Frijns & Schmidbauer, 2021](https://link.springer.com/content/pdf/10.1007/978-3-030-85613-7_28.pdf)) ausgerichtet. Konzept und Screens sind im öffentlichen Deliverable [D3.3 „Human-centred UX Design and Evaluation“](https://corob-project.eu/wp-content/uploads/2026/05/COROB_D3.3_Human-centred-UX-Design-and-Evaluation_v1.0.pdf) dokumentiert. Das Mock-up diente als Vorlage für die eigentliche digitale Plattform, die von den [Begünstigten des COROB-Konsortiums](https://corob-project.eu/beneficiaries/) im Rahmen der Lösung CAN-IA entwickelt wurde. Die Videos unten zeigen eine Vorschau der umgesetzten Plattform.',
          ],
        },
      ],
      nextSteps: [
        'An einem funktionalen Prototyp der Benutzeroberfläche arbeiten (mit modernen Frontend-Frameworks), der über industrielle IIoT-Netzwerkprotokolle mit dem digitalen Zwilling der Mehrroboterzellen verbunden werden kann. Neue Literatur zum Einsatz von ML bei der Automatisierung des kundenspezifischen Lichtbogenschweißens in das Prototypdesign einbeziehen und Lösungen der erklärbaren KI erkunden, um das Bewusstsein der Nutzer für KI-Vorhersagen zu stärken.',
        'Ihn in einer Wizard-of-Oz-Laborstudie mit den Zielgruppen testen.',
        'Zwei Konfigurationen vergleichen, die sich in der Art der Unterstützung für die Nutzer unterscheiden.',
        'Die UX mit validierten Skalen zur Mensch-Roboter-Kollaboration und zur Mensch-KI-Interaktion bewerten.',
      ],
    },
    {
      subtitle: 'Design einer projektionsbasierten Schnittstelle für die Mensch-Roboter-Kollaboration',
      location: 'Wien, Österreich',
      summary:
        'Eine Human-in-the-Loop-Lösung zur Teilautomatisierung von Qualitätsprüfung und Polieren keramischer Waschbecken, mit und für Beschäftigte in der Fertigung gestaltet und in einer VR-Simulation evaluiert.',
      role: 'Nachwuchsforscherin in einem interdisziplinären Team',
      problem:
        'Die Qualitätsprüfung und das Polieren der Oberfläche keramischer Waschbecken zur Korrektur von Fehlern sind eine körperlich belastende manuelle Aufgabe, die implizites, über Jahre der Wiederholung entwickeltes Wissen erfordert. Österreichische KMU wollten sie mit einem Roboter teilautomatisieren und dabei erfahrene Bedienpersonen einbinden: Es braucht Forschung, um einen Weg zu finden und zu testen, wie Beschäftigte und Roboter den Prozess sicher, effizient und auf natürlich wirkende Weise gemeinsam ausführen können.',
      roleDetail: [
        'An der Contextual Inquiry mit Endnutzern mitgewirkt.',
        'Beim Modellieren des neuen Mensch-Roboter-Aufgabenszenarios mitgearbeitet.',
        'Die digitalen Skizzen der vier Interaktionskonzepte gezeichnet.',
        'An der VR-Nutzerstudie und der Datenauswertung mitgearbeitet.',
      ],
      outcomes: [
        'Ein beschäftigtenzentriertes Aufgabenmodell auf Basis von Beobachtungen in der Fertigung.',
        'Vier Mixed-Reality-Interaktionskonzepte direkt miteinander verglichen.',
        'VR-Studie mit 28 Teilnehmenden, darunter 5 Fachkräfte für Schleifen und Polieren.',
        'Triangulierte Gestaltungsrichtlinien für die nächste Entwicklungsphase.',
      ],
      background: [
        { label: 'Kontext', text: 'Leuchtturmprojekt zu KI-gestützter Automatisierung für eine Industrie 5.0, in Kooperation mit österreichischen KMU.' },
        { label: 'Projektumfang', text: 'Entwicklung einer Human-in-the-Loop-Lösung zur Teilautomatisierung von Fertigungsprozessen.' },
        { label: 'Methode', text: 'Ansatz mit gemischten Methoden, beschäftigtenzentrierte Gestaltung.' },
      ],
      process: [
        {
          title: 'Contextual Inquiry',
          short: 'Polierer vor Ort beobachtet und befragt.',
          paragraphs: [
            'Um die konkreten und situierten manuellen Praktiken der Beschäftigten zu verstehen, die für die Qualitätskontrolle und Nachbearbeitung keramischer Waschbecken verantwortlich sind, besuchten wir das Werk der [Lottmann Sanitär GmbH](https://www.helopal.info/unternehmen/team-lottmann-sanitaer). Wir beobachteten und befragten die Beschäftigten, um bewährte Praktiken und inhärente Schwierigkeiten der manuellen Aufgabe zu ermitteln.',
          ],
        },
        {
          title: 'Aufgabenmodell',
          short: 'Ein zaunloses Mensch-Roboter-Szenario modelliert.',
          paragraphs: [
            'Ich fasste die in der Contextual Inquiry erhobenen Daten zusammen und sichtete wissenschaftliche Literatur zur Gestaltung von Interfaces, mit denen industrielle Cobots gesteuert und individuelle Fertigungsprozesse teilautomatisiert werden. Das Modell der Aufgabenverteilung wurde so entwickelt, dass es der ursprünglichen Arbeitspraxis der Beschäftigten ähnelt und zugleich die damit verbundene körperliche Belastung verringert, indem das Polieren an den Roboter übertragen wird.',
          ],
        },
        {
          title: 'Iteratives Prototyping',
          imageCaption: 'Vorschau von Paradigma eins (illustrativ).',
          short: '4 Mixed-Reality-Interaktionsvarianten skizziert.',
          paragraphs: [
            'Ausgehend vom Modell der Aufgabenverteilung entwarf ich ein projektionsbasiertes Interface, das die Ausführung der Aufgabe vermittelt. Der menschliche Akteur (HA) (d. h. die Arbeitskraft) und der Roboter-Akteur (RA) (d. h. der Cobot) arbeiten nahtlos, aber weiterhin sequenziell zusammen: 1. Die Arbeitskraft markiert Oberflächenfehler mit einem Stift und zeichnet den Umriss der zu polierenden Fläche und die zu folgende Bahn. 2. Das Robotersystem scannt das Becken und zeigt die erkannten Markierungen mit blauen Rechtecken an, die Nutzer löschen können. 3. Die Arbeitskraft stellt Parameter wie Druck und Bahn ein bzw. passt sie an und startet das automatisierte Polieren.',
            'Wir schlugen zwei Medien vor, die sich in Auflösung und Portabilität unterscheiden: direkt auf dem Werkstück oder auf einem Touchscreen (portable grafische Benutzeroberfläche), in vier Konfigurationen:\n- **C1:** Markieren und Bearbeiten auf dem Werkstück.\n- **C2:** Markieren auf dem Werkstück, Bearbeiten auf dem Touchscreen.\n- **C3:** Markieren auf dem Touchscreen, Bearbeiten auf dem Werkstück.\n- **C4:** Markieren und Bearbeiten auf dem Touchscreen.',
            'Ich skizzierte die Konfigurationen digital mit Procreate. Die skizzierten Konfigurationen wurden in regelmäßigen Design-Kritikrunden iterativ überprüft und verbessert, bis die Validierung durch Fachingenieure für Human-Centered Computing vorlag.',
          ],
        },
        {
          title: 'Nutzertests',
          short: 'VR-Studie mit 28 Teilnehmenden, lautes Denken.',
          paragraphs: [
            'Mit Unterstützung eines Junior-SW-Engineers setzte ich meine digitalen Skizzen in eine Virtual-Reality-Simulation um, um das Nutzungsszenario immersiver nachzubilden.',
            'Die Simulation wurde in **Unity** für das Headset **Varjo XR-3** umgesetzt, mit einem URDF des UR10-Roboters und einem 3D-gedruckten Stift, der über einen HTC-Vive-Tracker erfasst wurde.',
            '30 Teilnehmende führten die Prüf- und Polieraufgabe in VR in bis zu 10 Minuten pro Bedingung durch. Die Reihenfolge der Bedingungen war randomisiert, in einem Within-Subject-Versuchsdesign, und die Teilnehmenden wurden gebeten, laut zu denken.\n- **Pilotstudie:** 5 Fachkräfte für Schleifen und Polieren, in ihrem Werk in Oberösterreich.\n- **Hauptstudie:** 25 Personen mit technischem Hintergrund (23 ausgewertet), rekrutiert über den Teilnehmerpool des AIT und unter Studierenden der TU Wien, im Extended Reality Lab des AIT in Wien.',
            'Die Teilnehmenden absolvierten eine Vorab-Befragung, eine Befragung nach jeder Bedingung und ein halbstrukturiertes Interview. Von den 30 aufgezeichneten Sitzungen gingen 28 in die endgültige Auswertung ein.',
          ],
        },
        {
          title: 'Ergebnisse',
          short: 'Daten zu Gestaltungsrichtlinien trianguliert.',
          paragraphs: [
            'Um die Bedingungen zu vergleichen, kombinierten wir die Aufgabenleistung in der VR-Simulation mit Selbstauskünften aus den Fragebögen und einer thematischen Analyse von Interviewtranskripten und Beobachtungsnotizen.',
            'Die Stichprobe (29 % Frauen, 71 % Männer) war altersgemischt und Technik gegenüber insgesamt positiv eingestellt.',
            '**Aufgabenleistung:** Wenn die Teilnehmenden nur über den Monitor arbeiteten (C4), waren sie signifikant schneller und produktiver, doch die schlechte Auflösung erschwerte eine sorgfältige Fehlererkennung. C1 war der beste Kompromiss aus Bearbeitungszeit, fertigen Werkstücken und übersehenen Fehlern.',
            '**Subjektives Erleben:** Keine der vier Konfigurationen hob sich signifikant ab; jede hatte Vor- und Nachteile und Verbesserungspotenzial.',
            'Daraus ergaben sich vier Gestaltungsrichtlinien für die nächste Version:\n- Bewegung und verteilte Interaktion vermeiden.\n- Bei einer anpassbaren Mixed-Reality-Lösung bleiben.\n- Einen mobilen Monitor mit Zoom und einstellbarer Helligkeit verwenden, für den Überblick über die zu polierende Fläche und die Fernsteuerung des Roboters.\n- Das Waschbecken als Referenz zum Markieren der Fehler nutzen und es später durch Ertasten prüfen.',
            'Die Teilnehmenden gewöhnten sich schnell an VR und verstanden den Systemzustand und ihre nächste Aufgabe. Nachteile: 11 von 28 mochten die Monitor-Bedingungen wegen der schlechten Auflösung nicht, der Wechsel zwischen Werkstück und Monitor war anstrengend, und das Headset war schwer.',
            'Aus diesem Feedback leiteten wir vier Empfehlungen für VR-Nutzerstudien in der HRI ab:\n- Die Absichten des Roboters transparent machen.\n- Für eine gut kontrollierte Testumgebung sorgen.\n- Ergonomie und Ermüdung berücksichtigen.\n- Elemente leicht unterscheidbar und realistisch gestalten.',
            'Einschränkungen sind der Fokus auf die Aufgabe statt auf Kontextfaktoren, der Einfluss der Anwesenheit der Forschenden und der Vergütung, Nebenwirkungen von VR sowie Sprachbarrieren.',
          ],
        },
      ],
      results: [
        'Veröffentlichtes Paper beim [6th International Workshop on Virtual, Augmented, and Mixed-Reality for Human-Robot Interactions](https://publications.ait.ac.at/en/publications/unlocking-the-potential-of-virtual-reality-in-human-robot-interac/) (HRI 2023).',
        'Konzept von Forschenden des AIT Center for Technology Experience weiterentwickelt und als Grundlage für [weitere Publikationen](https://dl.acm.org/doi/epdf/10.1145/3594739.3610719) genutzt.',
        'Vom Industriepartner [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/) umgesetzt.',
      ],
      learnings: [
        'Meine Fähigkeiten in digitalem Design und Skizzieren geschärft.',
        'Mehrere Forschungswerkzeuge und Analysemethoden eingesetzt, um eine Triangulation zu erreichen.',
        'Berichten und Präsentieren auf Englisch und Deutsch verbessert.',
        'Teamarbeit in einem multikulturellen, interdisziplinären Umfeld.',
      ],
    },
    {
      subtitle: 'UX-Design-Praktikantin in einer IT-Beratung',
      summary:
        'Ein sechsmonatiges Pflichtpraktikum in einer IT-Beratung: Ideenfindung, Gestaltung und Test von Webplattformen für das Konsortium für technologische Innovation der italienischen Handelskammern, mit einem agilen Ansatz.',
      role: 'UX-Design-Praktikantin',
      problem:
        'Zwei Webplattformen im Auftrag des Konsortiums für technologische Innovation der italienischen Handelskammern sollten rund um ihre Nutzer gestaltet und in einem agilen Umfeld ausgeliefert werden.',
      roleDetail: [
        'Personas auf Basis von Webanalysen und früheren Studien entwickelt.',
        'Eine Customer Journey skizziert, um die User Experience abzubilden.',
        'Wireframes für Webseiten mit dem Junior Visual Designer erstellt.',
        'Die Tabelle für die internen User Acceptance Tests (UAT) entworfen.',
      ],
      outcomes: [
        'Wireframes anhand des Kundenfeedbacks überprüft und angepasst.',
        'Mehrere Alpha-Testzyklen, um Fehler und Usability-Probleme vor dem Launch zu finden.',
        'Webplattformen Ende 2022 in ihrer vollständigen Version gestartet.',
      ],
      background: [
        { label: 'Kontext', text: 'Sechsmonatiges Pflichtpraktikum in einer IT-Beratung.' },
        { label: 'Projekte', text: 'Zwei Hauptprojekte im Auftrag des Konsortiums für technologische Innovation der italienischen Handelskammern.' },
        { label: 'Methode', text: 'Design Thinking, nutzerzentrierte Gestaltung und agiles Prototyping.' },
      ],
      process: [
        {
          title: 'Ideenfindung',
          short: 'Kundengespräch, Personas, Customer Journey.',
          paragraphs: [
            'Die Projekte begannen mit einem ersten Gespräch mit den Kunden, um die wichtigsten Gestaltungsanforderungen zu klären.',
            'Personas wurden auf Basis von Webanalysen und früheren Studien entwickelt, um mehr über die Zielnutzer zu erfahren. Eine Customer Journey wurde skizziert, um den interaktiven Ablauf zu visualisieren und die User Experience abzubilden.',
          ],
        },
        {
          title: 'Iterative Gestaltung',
          short: 'Wireframes in Miro, mit dem Kunden abgestimmt.',
          paragraphs: [
            'Gemeinsam mit dem Junior Visual Designer habe ich Wireframes für Webseiten in Miro erstellt. Die Prototypen wurden schrittweise überprüft und nach dem Feedback des Kunden angepasst.',
          ],
        },
        {
          title: 'Debugging',
          short: 'UAT-Tabelle und Alpha-Testzyklen.',
          paragraphs: [
            'Ich habe die Tabelle für die internen User Acceptance Tests (UAT) entworfen und mit dem Entwicklungsteam vor dem Launch mehrere Alpha-Testzyklen durchgeführt, um Fehler und Usability-Probleme zu finden.',
            'Die Projekte liefen nach dem Ende meines Praktikums im Juli 2022 weiter, und die Webplattformen gingen Ende 2022 in ihrer vollständigen Version online.',
          ],
        },
      ],
      learnings: [
        'Agile Entwicklung im sich ständig wandelnden Umfeld der IT-Beratung.',
        'Kreative Fähigkeiten und Problemlösen in Ideenfindung und Gestaltung.',
        'Teamarbeit mit Designern und Entwicklern an UX-Deliverables.',
        'Berichten und Präsentieren gegenüber Stakeholdern.',
      ],
    },
  ],

  masterHci: {
    title: 'Master in HCI',
    intro: 'Projekte, an denen ich während meines Masters in Human-Computer Interaction zwischen Trient und Wien mitgewirkt habe.',
    diversity: {
      title: 'Verschiedene Länder, vielfältige Teams',
      text: 'Ich habe in verschiedenen Ländern gearbeitet, in Teams, die in Bezug auf Alter, Fachwissen, Nationalität und persönliche Geschichten vielfältig waren.',
      places: ['Trient, Italien', 'Wien, Österreich'],
      dimensions: ['Alter', 'Fachwissen', 'Nationalität', 'Persönliche Geschichten'],
    },
  },

  uniProjects: [
    {
      subtitle: 'Eine AR-Installation in Wien entwickeln',
      university: 'TU Wien — MSc Media and Human-Centered Computing (Erasmus)',
      course: 'Design Thinking — Ideenfindung',
      role: 'Forscherin und Kreative in einem gleichberechtigten Team',
      method: 'Design Thinking, qualitative Forschung, Design-Workshop und -Spiele',
      output: 'Forschungsergebnisse, Designkonzept',
      brief:
        'Gruppenprojekt: eine AR-Anwendung, die umweltfreundliches Handeln und die Nutzung des öffentlichen Raums in der Seestadt Aspern in Wien fördert.',
      steps: [
        { title: 'Die Seestadt erkunden', text: 'Bei einer Führung beobachteten wir einen Mangel an Grün und eine geringe Nutzung der öffentlichen Räume.' },
        { title: 'Ideen entwickeln', text: 'Ein AR-System, das Bäume und virtuelle Objekte projiziert, um die graue Fläche vor der U-Bahn-Station zu beleben.' },
        { title: 'Literatur und Fachleute', text: 'Ich habe Literatur ausgewertet und 3 Fachleute für nutzerzentrierte VR/AR-Anwendungen zu den relevanten Human Factors befragt.' },
        { title: 'Cultural Probes', text: 'Zwei wöchentliche Challenges zu nachhaltiger Mobilität und zu den Einrichtungen, die sich die Menschen in ihrer Nähe wünschen.' },
        { title: 'Personas und Szenarien', text: 'User Journeys, um Schwachstellen und Gestaltungsrichtungen zu finden.' },
        { title: 'Design-Workshop', text: 'Das Mobiliar der Installation festgelegt und Kriterien gegen visuelle Überladung bestimmt.' },
        { title: 'Design-Spiel', text: 'Ein Brettspiel darüber, wie es sich anfühlt, einen virtuellen Raum zu teilen und gemeinsam zu verändern.' },
        { title: 'Provokatives Objekt', text: 'Ein Plakat, das für mehr Autos warb, getestet in der Seestadt und an der TU Wien.' },
      ],
      result:
        'Ein modulares, barrierefreies Möbelstück mit Sensoren und QR-Code sowie eine AR-Umgebung, in der Pflanzen wachsen, je mehr U-Bahn-Fahrgäste gezählt werden.',
      learnings: [
        'Eine Design-Thinking-Haltung angenommen.',
        'Einsatz vieler Forschungs- und Kreativwerkzeuge.',
        'Problemlösen und Teamkoordination trotz Lockdown-Einschränkungen.',
      ],
    },
    {
      subtitle: 'Wie Studierende den Fernunterricht erleben',
      university: 'Universität Trient — MSc Human-Computer Interaction',
      course: 'Qualitative Forschung und partizipatives Design',
      role: 'UX-Forscherin in einem gleichberechtigten Team',
      method: 'Qualitative Forschung, partizipativer Design-Workshop',
      output: 'Forschungsergebnisse, Personas, Workshop-Artefakte',
      brief:
        'Gruppenprojekt: Untersuchung der Erfahrungen von Studierenden mit Vorlesungen über Zoom und von Mitteln gegen Zoom-Fatigue.',
      steps: [
        { title: 'Die Frage definieren', text: 'Zoom-Fatigue: Unbehagen und Erschöpfung durch die lange Nutzung von Videokonferenz-Plattformen (Nadler, 2020).' },
        { title: 'Multimethodische Forschung', text: 'Virtuelle Ethnografie an 5 Orten, 2 Interviews pro Teammitglied, 1 Online-Fokusgruppe mit 5 Studierenden.' },
        { title: 'Analysieren', text: 'Thematische Analyse und Affinitätsdiagramme: schlechtes Wohlbefinden, geringere Produktivität, fehlende soziale Kontakte.' },
        { title: 'Partizipativer Workshop', text: 'Nach einem Pilotdurchgang verwandelten zwei Gruppen von Studierenden negative Szenarien in bessere.' },
      ],
      result:
        'Gestaltungsrichtungen aus den Workshop-Artefakten, zusammengefasst in einem Dokument für Studierende, die zum ersten Mal Online-Lehrveranstaltungen besuchen.',
      learnings: [
        'Eine Reihe qualitativer Forschungsmethoden ausprobiert.',
        'Prozess und Ergebnis kritisch auf Verzerrungen geprüft, allein und mit meinem Team.',
        'Die Fokusgruppe moderiert und den Workshop mitmoderiert.',
      ],
    },
    {
      title: 'E-Learning-Plattform',
      subtitle: 'Für Schüler:innen mit sonderpädagogischem Förderbedarf',
      university: 'Universität Trient — MSc Human-Computer Interaction',
      course: 'Bildungstechnologie',
      role: 'UX-Designerin in einem gleichberechtigten Team, Kommunikation mit Stakeholdern',
      method: 'Nutzerzentrierte Gestaltung, iterativer Ansatz',
      output: 'High-Fidelity-Wireframes der Plattformoberfläche',
      brief:
        'Gruppenprojekt: Gestaltung einer E-Learning-Plattform für Schüler:innen mit Lernschwierigkeiten, betreut von Kognitionspsycholog:innen und Webentwickler:innen.',
      steps: [
        { title: 'Richtlinien festlegen', text: 'WCAG-Prinzipien und Literaturrecherche. Ich habe mich auf Legasthenie und den Unterricht für legasthene Schüler:innen konzentriert.' },
        { title: 'Planung mit den Auftraggebern', text: 'Fragerunde mit dem Expertengremium zu Endnutzern, Nutzungskontext und Kernfunktionen. Wir haben an der Oberfläche für Lehrkräfte gearbeitet.' },
        { title: 'Informationsarchitektur', text: 'Entity-Relationship-Diagramme und Aufgabenmodelle für Szenarien wie synchronen und asynchronen Unterricht.' },
        { title: 'Denken > Gestalten > Bewerten', text: 'Papierskizzen, dann Wireframes in InVision und Miro, nach regelmäßigen Reviews mit den Fachleuten überarbeitet.' },
      ],
      result:
        'Ein Mock-up, das von Fachleuten und Lehrenden mit der Bestnote bewertet wurde und in die vollständige Plattform für Schulen in Trentino-Südtirol, Italien, einfließen soll.',
      learnings: [
        'Teamarbeit zwischen Informatik, Medieninformatik und Psychologie.',
        'Diagramme, um Nutzerabläufe nachzuvollziehen und Kernfunktionen zu bestimmen.',
        'Präsentations- und Vermittlungsfähigkeiten gegenüber dem Expertengremium.',
      ],
    },
  ],

  references: [
    { date: 'Dezember 2026', context: 'Doktorandin, COROB · EU-Projekt Horizon Europe' },
    { date: 'November 2026', context: 'EngD-Trainee, Technische Universität Eindhoven' },
    { date: 'Februar 2026', context: 'Doktorandin, COROB · EU-Projekt Horizon Europe' },
    { date: 'Juni 2024', context: 'Tutorin, DXB110 Principles of Interaction and UX Design' },
    { date: 'Juni 2023', context: 'Promotionsstipendium, Australian Cobotics Centre' },
    { date: 'April 2023', context: 'Graduierte Forscherin, AIT Center for Technology Experience' },
  ],
};
