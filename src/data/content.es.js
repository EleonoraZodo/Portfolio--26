// Traducción al español. Aquí solo están los textos: enlaces, imágenes y
// nombres vienen de content.js. Las listas siguen el mismo orden que en inglés.

export default {
  profile: {
    tagline: 'Investigadora en colaboración humano-robot:\ninvestigo cómo interactúan las personas con la IA física',
    keepTogether: ['colaboración humano-robot', 'la IA física'],
    offer: {
      title: 'Lo que ofrezco a mi empleador',
      items: [
        'Capacidad de aprendizaje y honestidad intelectual, con un enfoque curioso y reflexivo.',
        'Pensamiento lateral para resolver problemas de forma creativa.',
        'Experiencia en equipos diversos (en edad, especialidad, nacionalidad y trayectoria vital), con una actitud sensible, colaborativa y abierta.',
      ],
    },
  },

  story: {
    intro: 'Una visión que fue creciendo por el camino, conocimientos construidos paso a paso.',
    path: [
      {
        place: 'Milán, Italia',
        when: 'Una ventosa tarde de finales de verano…',
        text: 'Nací y crecí en Milán — pero nadie me enseñó a ser una **fashion victim**.',
        image: { alt: 'La cúpula de cristal de la Galleria Vittorio Emanuele II de Milán, vista desde abajo' },
      },
      {
        place: 'Düsseldorf, Alemania',
        when: 'A los 21, hora de dejar el nido…',
        text: 'Gracias a una **beca Erasmus**, cursé los dos últimos semestres de mi **grado en Psicología y Ciencias Cognitivas** en la Universidad Heinrich Heine y aprendí **alemán**.',
        image: { alt: 'Una bola de cristal que refleja el perfil de Düsseldorf y la Rheinturm al atardecer' },
      },
      {
        place: 'Trento, Italia',
        when: 'Huyendo del covid, escondida en valles remotos…',
        text: 'A los 23 me admitieron en el **máster en Interacción Persona-Ordenador** de la Universidad de Trento: junto con otros 25 estudiantes, aprendí a integrar los **factores humanos** en el diseño tecnológico y recorrí los **Dolomitas**.',
        image: { alt: 'Picos escarpados de los Dolomitas sobre un refugio de madera y prados verdes' },
      },
      {
        place: 'Viena, Austria',
        when: 'Un 2.º Erasmus a los 24, justo al otro lado de la frontera…',
        text: 'Gané una beca para estudiar un semestre en la **TU Wien** y luego – tras una breve pausa como **becaria** en una agencia digital italiana – volví a esta preciosa capital para escribir una **tesis de investigación sobre colaboración humano-robot**.',
        image: { alt: 'La colorida fachada de la Hundertwasserhaus de Viena' },
      },
      {
        place: 'Brisbane, Australia',
        when: 'Lo bastante valiente para empezar un doctorado a los 26…',
        text: 'Con el título de máster en el bolsillo, volé a las antípodas para continuar mi investigación en el **Australian Cobotics Centre**, bajo el **sol**.',
        image: { alt: 'Palmeras y la laguna de South Bank con los rascacielos de Brisbane' },
      },
      {
        place: 'Eindhoven, Países Bajos',
        when: 'Pasando a una investigación más aplicada…',
        text: 'Ahora estoy en la recta final de un [doctorado en ingeniería (EngD) Designing Human-System Interaction](https://www.tue.nl/en/education/graduate-school/engd-designing-human-system-interaction/) en la TU/e de Eindhoven, y me doy cuenta de que **nunca se deja de aprender**.',
        image: { alt: 'El Evoluon de Eindhoven, con forma de platillo volante, iluminado de azul por la noche' },
      },
    ],
    facts: {
      title: 'Compromiso cívico',
      gallery: [
        {
          alt: 'Eleonora con otros siete jóvenes delante del mural «Recharge Europe» del Foro Europeo de Alpbach',
          text: 'Soy miembro de la junta directiva del [Club Alpbach Italy](https://alpbach-italia.lovable.app/board) (antes Club Alpbach Trentino), al que me uní tras ganar una beca para participar en el [Foro Europeo de Alpbach 2022](https://www.alpbach.org/). En mi puesto actual me ocupo de la **gestión de redes sociales**; antes era responsable de **Fundraising & Alumni Engagement**. También hago de **buddy**, cubriendo otras funciones cuando otros miembros de la junta no tienen capacidad.',
        },
        {
          alt: 'Un gran grupo de scouts sentados juntos en una plaza adoquinada frente a una iglesia con cúpula',
          text: 'A los 9 años me uní al [CNGEI](https://cngei.it/), el movimiento scout laico de Italia. Ya de adulta, fui monitora scout voluntaria para chicos y chicas de 8 a 16 años. **Scout una vez, scout para siempre.**',
        },
        {
          alt: 'Amigos sonriendo alrededor de una mesa preparada para una cena italiana, bajo banderines con los colores de Italia',
          text: 'Formo parte de la comunidad [Donatues](https://donatues.com/): de vez en cuando me gusta organizar una **cena italiana** para estudiantes **neurodivergentes** en el campus de la TU/e.',
        },
      ],
    },
  },

  projects: [
    {
      title: 'Reforzar la autonomía y la competencia de los soldadores',
      subtitle: 'Diseñar interfaces humano-robot para células de soldadura impulsadas por IA',
      location: 'Eindhoven, Países Bajos',
      summary:
        'Un caso de estudio de diseño con métodos mixtos sobre cómo las células de soldadura multirrobot impulsadas por IA cambiarán el trabajo de los operarios, y cómo las interfaces pueden apoyar su autonomía y competencia en lugar de erosionarlas.',
      role: 'Doctoranda en ingeniería (EngD)',
      funding: {
        before: 'El proyecto COROB (Cooperative robotics powered by AI and data for flexible production cells) está financiado por el programa ',
        linkText: 'Horizon Europe',
        after: ' de la UE en virtud del acuerdo de subvención n.º 101120640. Sin embargo, los puntos de vista y opiniones expresados son únicamente los del autor o autores y no reflejan necesariamente los de la Unión Europea. Ni la Unión Europea ni la autoridad que concede la ayuda pueden ser considerados responsables de ellos.',
      },
      problem:
        'Los robots con IA van a convertir a soldadores cualificados en supervisores de una producción semiautomatizada. La colaboración humano-robot promete seguridad y productividad, pero su impacto en la sensación de autonomía, competencia y vínculo de los trabajadores apenas se ha estudiado. ¿Cómo puede la interfaz mantener a los operarios al mando y ayudarles a crecer?',
      roleDetail: [
        'Realicé la investigación contextual y la entrevista a un experto en el centro de I+D',
        'Elaboré la encuesta y la puse a disposición en inglés, español y griego',
        'Diseñé los grupos focales basados en escenarios (personas y sondas de flujo de trabajo)',
        'Analicé todos los datos y traduje los hallazgos en implicaciones de diseño',
      ],
      outcomes: [
        'Mapa de los puntos de fricción al pasar de la soldadura manual a la robotizada',
        'Encuesta: satisfacción esperada alta (5,67/7) pero confianza solo moderada (4,38/7)',
        '9 implicaciones de diseño, p. ej. puntos de aprobación, alertas explicables, incorporación progresiva',
        'Concepto de interfaz low-code de control de calidad para entrenar modelos de IA de calidad',
      ],
      background: [
        { label: 'Contexto', text: '[COROB](https://corob-project.eu/), un proyecto europeo Horizon Europe que desarrolla dos células multirrobot impulsadas por IA: soldadura por arco sin utillaje (GMAW) y reparación de herramientas mediante fabricación aditiva por arco e hilo (WAAM).' },
        { label: 'Proyecto', text: 'Explorar cómo la adopción de los robots transformará las prácticas de trabajo de los operarios y cómo unas interfaces diseñadas con intención pueden apoyar sus necesidades psicológicas básicas.' },
        { label: 'Método', text: 'Caso de estudio de diseño (Wulf) con métodos mixtos, analizado de forma inductiva y a través del marco METUX (Motivation, Engagement and Thriving in UX).' },
      ],
      process: [
        {
          title: 'Revisión de la literatura académica y de la documentación del proceso',
          period: 'nov.–ene. 2024',
          short: 'Mapa del reparto de tareas entre el operario y el sistema robótico, teniendo en cuenta sus respectivas capacidades y limitaciones en relación con los procesos a automatizar (GMAW y WAAM).',
          paragraphs: [
            'Revisé la documentación del proyecto COROB para mapear las funciones y limitaciones de las dos células. En la célula de soldadura, dos robots recogen, colocan y alinean las piezas guiados por visión artificial, un cobot suelda y la IA ajusta la trayectoria en tiempo real mientras unos sensores controlan la soldadura.',
            'El operario carga las piezas, inicia los trabajos, supervisa el proceso e inspecciona el resultado. Personas y robots comparten espacio y objetivo, pero actúan de forma secuencial: cooperación humano-robot con control compartido.',
          ],
        },
        {
          title: 'Investigación contextual',
          period: 'feb. 2025',
          short: 'Visita al [centro de I+D de LORTEK](https://www.lortek.es/en): recorrido por las células de soldadura por arco y el laboratorio de ensayos destructivos, y entrevista a un antiguo soldador manual.',
          paragraphs: [
            'En el [centro de I+D de LORTEK](https://www.lortek.es/en), el principal socio del proyecto, recorrí las células de soldadura por arco y el laboratorio de ensayos destructivos, observando al personal trabajando. Realicé una entrevista semiestructurada a un antiguo soldador manual que hoy trabaja como técnico de soldadura robotizada, con la mediación de un ingeniero de investigación júnior que ayudó a traducir del inglés al español/euskera (y viceversa) cuando hizo falta.',
            'La codificación abierta reveló temas como el paso del oficio tácito a una indagación basada en datos, la ganancia en seguridad frente a la pérdida del reto artesanal, preparaciones largas con una ejecución rígida y la mejora de competencias mediante la mentoría de expertos.',
          ],
        },
        {
          title: 'Encuesta',
          short: '12 profesionales de la fabricación, reclutados a través del consorcio COROB, valoraron la aceptación y la UX de la tecnología y opinaron sobre el reparto de tareas y las modalidades de interacción.',
          paragraphs: [
            'Para triangular, difundí una encuesta a través de la red de COROB, en inglés, español y griego. 12 profesionales del sector manufacturero se imaginaron manejando una célula de soldadura multirrobot y completaron las escalas Affinity for Technology (ATI), TAM-Reloaded y HUROX, además de preguntas abiertas sobre interacción y visualización de datos.',
            'Los encuestados esperaban una satisfacción alta (M = 5,67/7) y una buena facilidad de aprendizaje (5,13), pero la controlabilidad (4,92) y sobre todo la confianza (4,38) fueron más bajas. La protección de datos fue la preocupación más clara.',
          ],
        },
        {
          title: 'Grupos focales',
          short: 'Personas y sondas de flujo de trabajo con 8 expertos.',
          paragraphs: [
            'El acceso directo a soldadores en planta era limitado, así que dos grupos focales basados en escenarios proyectaron a expertos del sector en futuros realistas: cinco partes interesadas de COROB y tres expertos externos, entre ellos un antiguo soldador y dos especialistas en HRI.',
            'Los participantes recorrieron sondas del flujo de trabajo de cada célula y cuatro personas ficticias, desde un soldador sénior con 30 años de experiencia hasta un joven ingeniero de robótica, y debatieron en qué momentos los operarios sentirían o no que tienen el control.',
          ],
        },
        {
          title: 'Síntesis',
          short: 'Hallazgos triangulados a través del enfoque METUX.',
          paragraphs: [
            'Los hallazgos de las tres fuentes se triangularon y se relacionaron con la autonomía, la competencia y el vínculo. Destacaron tres temas: la incorporación y la preparación son grandes barreras para la adopción; la experiencia tácita en soldadura y las competencias en robótica son complementarias, no intercambiables; y los operarios quieren transparencia y la última palabra en las decisiones de calidad.',
            'De ahí surgieron 9 implicaciones de diseño, desde la incorporación progresiva y la mentoría hasta ventanas de error explicables, controles para intervenir, puntos de aprobación y registros de actividad que preservan el conocimiento experto.',
          ],
        },
        {
          title: 'Concepto de interfaz',
          short: 'Módulo low-code de control de calidad asistido por IA.',
          paragraphs: [
            'En coordinación con los socios de COROB, el módulo de control de calidad se diseñó como una herramienta low-code que permite a los expertos en soldadura entrenar los modelos de IA que evalúan la calidad de la soldadura. Los operarios anotan los datos de los sensores registrados durante el proceso, validan los defectos detectados y añaden otros nuevos, para que su experiencia siga siendo central.',
            'Los mock-ups se revisaron en evaluaciones heurísticas con las partes interesadas de COROB y se contrastaron con las directrices de interfaces HRI.',
          ],
        },
      ],
      nextSteps: [
        'Convertir el mock-up en un prototipo web interactivo',
        'Probarlo en estudios de Mago de Oz con soldadores, operarios y personal de mantenimiento',
        'Comprobar si los asistentes de incorporación y un chatbot de IA mejoran la competencia percibida',
        'Comprobar si las explicaciones, los puntos de aprobación y la posibilidad de intervenir mejoran la confianza y la autonomía',
      ],
    },
    {
      subtitle: 'Colaboración humano-robot para la Industria 5.0',
      location: 'Viena, Austria',
      summary:
        'Una solución Human-in-the-Loop para semiautomatizar la inspección de calidad y el pulido de lavabos de cerámica, diseñada con y para los trabajadores de planta y evaluada en una simulación de realidad virtual.',
      role: 'Investigadora júnior en un equipo interdisciplinar',
      problem:
        'Pulir e inspeccionar lavabos de cerámica es un trabajo manual basado en la destreza. Unas pymes austriacas querían semiautomatizarlo con un robot sin dejar de implicar al trabajador, lo que exige repartir la tarea entre personas y robots de una forma intuitiva, segura y fiable.',
      roleDetail: [
        'Participé en la investigación contextual con usuarios finales',
        'Ayudé a modelar el nuevo escenario de tarea humano-robot',
        'Dibujé los bocetos digitales de los cuatro conceptos de interacción',
        'Contribuí al estudio con usuarios en RV y al análisis de datos',
      ],
      outcomes: [
        'Un modelo de tarea centrado en el trabajador, basado en la observación en planta',
        'Cuatro conceptos de interacción en realidad mixta comparados directamente',
        'Estudio en RV con 30 participantes, incluidos 5 usuarios finales reales',
        'Directrices de diseño trianguladas para la siguiente fase de desarrollo',
      ],
      background: [
        { label: 'Contexto', text: 'Proyecto insignia sobre automatización basada en IA para una Industria 5.0, en cooperación con pymes austriacas.' },
        { label: 'Proyecto', text: 'Desarrollo de una solución Human-in-the-Loop para la semiautomatización de procesos de fabricación.' },
        { label: 'Método', text: 'Enfoque de métodos mixtos, diseño centrado en el trabajador.' },
      ],
      process: [
        {
          title: 'Investigación contextual',
          short: 'Observación y entrevistas a pulidores in situ.',
          paragraphs: [
            'Durante un taller con usuarios finales se llevó a cabo una investigación contextual: observamos y hablamos con los trabajadores que pulen lavabos a mano.',
          ],
        },
        {
          title: 'Modelo de tarea',
          short: 'Modelado de un escenario humano-robot sin vallas.',
          paragraphs: [
            'La información recogida en planta sirvió para modelar un nuevo escenario de uso: una colaboración conjunta y sin vallas entre un robot y un operario humano para la inspección de calidad y el pulido de lavabos de cerámica.',
          ],
        },
        {
          title: 'Prototipado iterativo',
          short: 'Bocetos de 4 variantes de interacción en realidad mixta.',
          paragraphs: [
            'A partir de ese escenario, ideamos un sistema de interacción humano-robot para semiautomatizar el trabajo de los operarios, construido en torno a una interfaz de realidad mixta por proyección.',
            'Se plantearon cuatro variantes, que diferían en los dispositivos y canales usados para la entrada del usuario y la salida del robot, con el objetivo de identificar la mejor en términos de experiencia de usuario objetiva y subjetiva.',
            'Dibujé bocetos digitales de las cuatro configuraciones en Procreate con un iPad Pro. Los wireframes se revisaron de forma iterativa en sesiones de crítica independientes hasta llegar a una versión final.',
          ],
        },
        {
          title: 'Pruebas con usuarios',
          short: 'Estudio en RV con 30 participantes, pensamiento en voz alta.',
          paragraphs: [
            'Un ingeniero júnior del equipo desarrolló una simulación de realidad virtual que reproducía las configuraciones bocetadas de forma realista e inmersiva: cuatro condiciones, presentadas en orden aleatorio, en un diseño intrasujeto.',
            '30 participantes realizaron la tarea de inspección y pulido en RV, interactuando con el robot mediante las cuatro modalidades mientras pensaban en voz alta: 25 personas con perfil técnico (del panel de participantes del AIT y estudiantes de la TU Wien) y 5 usuarios finales del departamento de control de calidad.',
            'Los participantes completaron una encuesta previa, un cuestionario después de cada condición y una entrevista semiestructurada final.',
          ],
        },
        {
          title: 'Resultados',
          short: 'Datos triangulados en directrices de diseño.',
          paragraphs: [
            'Combinamos el rendimiento en la simulación de RV con las respuestas de los cuestionarios y un análisis temático de las transcripciones de entrevistas y las notas de observación para comparar las condiciones.',
            'Ninguna configuración resultó significativamente mejor. La pregunta de investigación original quedó abierta, pero el estudio aportó directrices de diseño clave para el desarrollo futuro de la solución.',
            'Mi idea fue finalmente implementada por Profactor.',
          ],
          link: { label: 'Ver la solución en Profactor' },
        },
      ],
      learnings: [
        'Perfeccioné mis habilidades de diseño digital y bocetado.',
        'Utilicé varias herramientas de investigación y métodos de análisis para lograr la triangulación.',
        'Mejoré la redacción de informes y las presentaciones en inglés y en alemán.',
        'Trabajo en equipo en un entorno multicultural e interdisciplinar.',
      ],
    },
    {
      subtitle: 'Becaria de diseño UX en una consultora informática',
      summary:
        'Unas prácticas curriculares de 6 meses en una consultora informática: ideación, diseño y pruebas de plataformas web para el Consorcio para la Innovación Tecnológica de las Cámaras de Comercio italianas, con un enfoque ágil.',
      role: 'Becaria de diseño UX',
      problem:
        'Dos plataformas web encargadas por el Consorcio para la Innovación Tecnológica de las Cámaras de Comercio italianas debían diseñarse en torno a sus usuarios y lanzarse en un entorno ágil.',
      roleDetail: [
        'Elaboré personas a partir de analítica web e investigaciones anteriores',
        'Esbocé un customer journey para mapear la experiencia de usuario',
        'Creé wireframes de páginas web con el diseñador visual júnior',
        'Preparé la hoja de cálculo de las pruebas internas de aceptación de usuario (UAT)',
      ],
      outcomes: [
        'Wireframes revisados y ajustados según el feedback del cliente',
        'Varios ciclos de pruebas alfa para detectar errores y problemas de usabilidad antes del lanzamiento',
        'Plataformas web lanzadas en su versión completa a finales de 2022',
      ],
      background: [
        { label: 'Contexto', text: 'Prácticas curriculares de 6 meses en una consultora informática.' },
        { label: 'Proyectos', text: 'Dos proyectos principales encargados por el Consorcio para la Innovación Tecnológica de las Cámaras de Comercio italianas.' },
        { label: 'Método', text: 'Design Thinking, diseño centrado en el usuario y prototipado ágil.' },
      ],
      process: [
        {
          title: 'Ideación',
          short: 'Consulta con el cliente, personas, customer journey.',
          paragraphs: [
            'Los proyectos empezaron con una consulta inicial con los clientes para identificar los principales requisitos de diseño.',
            'Se elaboraron personas a partir de analítica web e investigaciones anteriores para conocer mejor a los usuarios objetivo. Se esbozó un customer journey para visualizar el proceso interactivo y mapear la experiencia de usuario.',
          ],
        },
        {
          title: 'Diseño iterativo',
          short: 'Wireframes en Miro, revisados con el cliente.',
          paragraphs: [
            'Junto con el diseñador visual júnior, creé wireframes de páginas web en Miro. Los prototipos se fueron revisando y ajustando según el feedback del cliente.',
          ],
        },
        {
          title: 'Depuración',
          short: 'Hoja de cálculo UAT y ciclos de pruebas alfa.',
          paragraphs: [
            'Preparé la hoja de cálculo de las pruebas internas de aceptación de usuario (UAT) y trabajé con el equipo de desarrollo en varios ciclos de pruebas alfa antes del lanzamiento, para detectar errores y problemas de usabilidad.',
            'Los proyectos continuaron tras el final de mis prácticas en julio de 2022, y las plataformas web se lanzaron en su versión completa a finales de 2022.',
          ],
        },
      ],
      learnings: [
        'Desarrollo ágil en el entorno en constante cambio de la consultoría informática.',
        'Habilidades creativas y de resolución de problemas en la ideación y el diseño.',
        'Trabajo en equipo con diseñadores y desarrolladores en entregables UX.',
        'Redacción de informes y presentaciones ante las partes interesadas.',
      ],
    },
  ],

  masterHci: {
    title: 'Máster en HCI',
    intro: 'Proyectos en los que participé durante mi máster en Interacción Persona-Ordenador, entre Trento y Viena.',
    diversity: {
      title: 'Distintos países, equipos diversos',
      text: 'He trabajado en distintos países, en equipos diversos en cuanto a edad, especialidad, nacionalidad e historias personales.',
      places: ['Trento, Italia', 'Viena, Austria'],
      dimensions: ['Edad', 'Especialidad', 'Nacionalidad', 'Historias personales'],
    },
  },

  uniProjects: [
    {
      subtitle: 'Idear una instalación de realidad aumentada en Viena',
      university: 'TU Wien — MSc Media and Human-Centered Computing (Erasmus)',
      course: 'Design Thinking — Ideación',
      role: 'Investigadora y creativa en un equipo horizontal',
      method: 'Design thinking, investigación cualitativa, taller y juegos de diseño',
      output: 'Resultados de investigación, concepto de diseño',
      brief:
        'Proyecto en grupo: una aplicación de realidad aumentada para fomentar acciones respetuosas con el medio ambiente y el uso del espacio público en el barrio de Seestadt Aspern, en Viena.',
      steps: [
        { title: 'Explorar Seestadt', text: 'En una visita guiada observamos falta de zonas verdes y un escaso uso de los espacios públicos.' },
        { title: 'Idear', text: 'Un sistema de RA que proyecta árboles y objetos virtuales para animar la zona gris frente a la estación de metro.' },
        { title: 'Literatura y expertos', text: 'Revisé la literatura y entrevisté a 3 expertos en aplicaciones de RV/RA centradas en el usuario sobre los factores humanos a tener en cuenta.' },
        { title: 'Sondas culturales', text: 'Dos retos semanales sobre movilidad sostenible y sobre los servicios que la gente querría tener cerca.' },
        { title: 'Personas y escenarios', text: 'Recorridos de usuario para identificar puntos de dolor y líneas de diseño.' },
        { title: 'Taller de diseño', text: 'Definimos el mobiliario de la instalación y criterios para evitar la saturación visual.' },
        { title: 'Juego de diseño', text: 'Un juego de mesa sobre qué se siente al compartir un espacio virtual y modificarlo de forma colectiva.' },
        { title: 'Objeto provocador', text: 'Un cartel que pedía más coches, probado en Seestadt y en la TU Wien.' },
      ],
      result:
        'Un mueble modular y accesible con sensores y un código QR, y un entorno de RA donde las plantas crecen a medida que se cuentan más viajeros del metro.',
      learnings: [
        'Adopción de una mentalidad de design thinking',
        'Uso de múltiples herramientas de investigación y creativas',
        'Resolución de problemas y coordinación del equipo pese a las restricciones del confinamiento',
      ],
    },
    {
      subtitle: 'Investigar la experiencia de estudiantes que asisten a clases a distancia',
      university: 'Universidad de Trento — MSc Human-Computer Interaction',
      course: 'Investigación cualitativa y diseño participativo',
      role: 'Investigadora UX en un equipo horizontal',
      method: 'Investigación cualitativa, taller de diseño participativo',
      output: 'Resultados de investigación, personas, materiales del taller',
      brief:
        'Proyecto en grupo: estudio de la experiencia de los estudiantes universitarios con las clases por Zoom y de remedios contra la «fatiga de Zoom».',
      steps: [
        { title: 'Definir la pregunta', text: 'Fatiga de Zoom: malestar y agotamiento por el uso prolongado de plataformas de videollamada (Nadler, 2020).' },
        { title: 'Investigación multimétodo', text: 'Etnografía virtual de 5 espacios, 2 entrevistas por miembro del equipo y 1 grupo focal en línea con 5 estudiantes.' },
        { title: 'Analizar', text: 'Análisis temático y diagramas de afinidad: bienestar deteriorado, menor productividad, falta de interacción social.' },
        { title: 'Taller participativo', text: 'Tras un piloto, dos grupos de estudiantes transformaron escenarios negativos en otros mejores.' },
      ],
      result:
        'Líneas de diseño a partir de los materiales del taller, recogidas en un documento para estudiantes que empiezan clases en línea por primera vez.',
      learnings: [
        'Probé un conjunto de técnicas de investigación cualitativa',
        'Revisé críticamente el proceso y los resultados en busca de sesgos, sola y con mi equipo',
        'Moderé el grupo focal y co-moderé el taller',
      ],
    },
    {
      title: 'Plataforma de e-learning',
      subtitle: 'Para alumnado con necesidades educativas especiales',
      university: 'Universidad de Trento — MSc Human-Computer Interaction',
      course: 'Tecnología educativa',
      role: 'Diseñadora UX en un equipo horizontal, comunicación con las partes interesadas',
      method: 'Diseño centrado en el usuario, enfoque iterativo',
      output: 'Wireframes de alta fidelidad de la interfaz de la plataforma',
      brief:
        'Proyecto en grupo: diseño de una plataforma de e-learning para alumnado con dificultades de aprendizaje, supervisado por psicólogos cognitivos y desarrolladores web.',
      steps: [
        { title: 'Definir pautas', text: 'Principios WCAG y revisión bibliográfica. Me centré en la dislexia y en la enseñanza a alumnado con dislexia.' },
        { title: 'Planificar con los clientes', text: 'Ronda de preguntas con el comité de expertos sobre usuarios finales, contexto de uso y funciones clave. Trabajamos en la interfaz del profesorado.' },
        { title: 'Arquitectura de la información', text: 'Diagramas entidad-relación y modelos de tareas para escenarios como la enseñanza síncrona frente a la asíncrona.' },
        { title: 'Pensar > Diseñar > Evaluar', text: 'Bocetos en papel y luego wireframes en InVision y Miro, revisados tras reuniones periódicas con los expertos.' },
      ],
      result:
        'Un mock-up que expertos y profesores calificaron con la nota máxima, que se integrará en la plataforma completa para escuelas de Trentino-Alto Adigio, Italia.',
      learnings: [
        'Trabajo en equipo entre informática, informática de medios y psicología',
        'Diagramas para seguir el flujo de trabajo del usuario e identificar funciones clave',
        'Habilidades de presentación y mediación con el comité de expertos',
      ],
    },
  ],

  references: [
    { date: 'Diciembre de 2026', context: 'Investigadora doctoral, COROB · proyecto europeo Horizon Europe' },
    { date: 'Noviembre de 2026', context: 'Doctoranda EngD, Universidad Tecnológica de Eindhoven' },
    { date: 'Febrero de 2026', context: 'Investigadora doctoral, COROB · proyecto europeo Horizon Europe' },
    { date: 'Junio de 2024', context: 'Tutora, DXB110 Principles of Interaction and UX Design' },
    { date: 'Junio de 2023', context: 'Beca de doctorado, Australian Cobotics Centre' },
    { date: 'Abril de 2023', context: 'Investigadora titulada, AIT Center for Technology Experience' },
  ],
};
