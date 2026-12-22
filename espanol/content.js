// All the Spanish on the page. [word|meaning] = tap to translate. Lines starting "M:" are read by Marcos.
const STORY = {
  title: "El café equivocado",
  chapters: [
    { id: "c1", name: "El café", lines: [
      "Annie [llevaba tres horas|had been there three hours] en Valencia y ya había encontrado la cafetería más [pija|bougie] de la ciudad.",
      "Había plantas enormes, sillas incómodas y ningún precio en la [carta|menu]. Perfecto.",
      "—Un flat white con [leche de avena|oat milk], por favor —pidió.",
      "El camarero sonrió y le contestó en español. Primera victoria del día.",
      "Cinco minutos después, alguien gritó: «¡Ani!».",
      "Annie cogió la [taza|cup]. El café estaba [buenísimo|really, really good]. Y debajo de la taza había una nota.",
      "«A las ocho, en el río. [Ponte|Put on, wear] zapatos cómodos. M.».",
      "Annie miró [a su alrededor|around her]. No conocía a nadie en Valencia. Y mucho menos a alguien que se llamara M." ],
      q: "¿Por qué es rara la nota?", a: ["Está escrita en inglés", "Annie no conoce a nadie en Valencia", "Habla del precio del café"], ok: 1,
      yes: "Exacto. Un misterio, y todavía no es ni la hora de comer." },
    { id: "c2", name: "El río", lines: [
      "Una persona normal [habría tirado|would have thrown away] la nota.",
      "Annie pidió otro café y buscó en el móvil: «río Valencia».",
      "[Resulta que|It turns out that] el río de Valencia no tiene agua.",
      "Hace muchos años, la ciudad cambió el río de sitio y convirtió el antiguo [cauce|riverbed] en un parque larguísimo.",
      "En ese momento le llegó un audio de su hermano Sam. [Duraba|It lasted] siete minutos.",
      "Empezaba así: «Annie, ¿has pensado en lo rápido que va la inteligencia artificial?».",
      "Annie no lo escuchó.",
      "Se puso los zapatos cómodos. Eran preciosos, [claro|of course]." ],
      q: "¿Qué tiene de especial el río?", a: ["No tiene agua", "Es el más largo de España", "Está lleno de leche de avena"], ok: 0,
      yes: "Eso es. Y es verdad: se llama Jardín del Turia." },
    { id: "c3", name: "M.", lines: [
      "A las ocho, unas cuarenta personas bailaban salsa debajo de un [puente|bridge].",
      "Un chico alto esperaba solo, con un [ramo de flores|bunch of flowers] y cara de pánico.",
      "—¿Eres M? —preguntó Annie.",
      "M:—Soy Marcos. ¿Y tú?",
      "—Soy Annie. Creo que [me he bebido|I've drunk] tu declaración de amor.",
      "La nota era para otra Ani. Marcos y ella [llevaban dos años tomando|had spent two years having] café en la misma cafetería, en la misma mesa.",
      "Los dos estaban [enamorados|in love]. Ninguno había dicho nada.",
      "Annie [respiró hondo|took a deep breath]. Ya había leído esa novela. Varias veces." ],
      q: "¿Qué problema tienen Marcos y Ani?", a: ["Marcos no sabe bailar", "Han leído la misma novela", "Se quieren, pero ninguno de los dos lo dice"], ok: 2,
      yes: "Correcto. El [argumento|plot] de todas tus novelas favoritas." },
    { id: "c4", name: "La carrera", lines: [
      "—¿Dónde está Ani ahora? —preguntó Annie.",
      "M:—En la cafetería, supongo. Casi siempre se queda hasta que [cierran|they close], a las ocho y media.",
      "Eran las ocho y diez. La cafetería estaba a dos kilómetros. Annie hizo el cálculo en un segundo.",
      "—Si corremos, llegamos —dijo—. ¡Vamos!",
      "Llegaron a las ocho y veinticinco. Ani estaba en su mesa [de siempre|usual], delante de un café frío.",
      "—Esta mañana mi café llevaba leche de avena —le decía al camarero, muy triste.",
      "Marcos abrió la boca. [No le salió nada|Nothing came out]. Las flores [temblaban|were trembling].",
      "Ani miró a Marcos. Marcos miró a Annie. [Todo el mundo|Everyone] miró a Annie." ] }
  ],
  choice: { q: "¿Qué hace Annie?", a: ["Habla por Marcos", "Pone música"] },
  endings: [
    { id: "e1", name: "Habla por Marcos", lines: [
      "—Ani —dijo Annie—, este chico te quiere desde hace dos años. Yo lo conozco desde hace veinticinco minutos y ya [me he dado cuenta|I've noticed].",
      "Cometió tres [errores|mistakes] de gramática. [A nadie le importó|Nobody minded].",
      "Ani [se puso roja|went red]. Marcos se puso todavía más rojo.",
      "Por fin, Marcos habló.",
      "M:—Es verdad.",
      "El camarero [aplaudió|clapped]. Una señora de la mesa de al lado lloró un poco." ] },
    { id: "e2", name: "Pone música", lines: [
      "Annie puso una canción en el móvil y empezó a bailar entre las mesas.",
      "Bailaba desde pequeña, y [se notaba|you could tell].",
      "Al principio nadie se movió. Luego el camarero [dejó la bandeja|put down his tray]. Después, Ani se levantó y [cogió a Marcos de la mano|took Marcos by the hand].",
      "Nadie dijo nada. [No hacía falta|There was no need]." ] }
  ],
  coda: { id: "end", lines: [
      "A la mañana siguiente, Annie volvió a la cafetería. No le [cobraron|charged] el café, así que pidió dos.",
      "Debajo de una de las tazas había otra nota: «Gracias. Vuelve pronto. A. y M.».",
      "Y entonces, por fin, Annie escuchó el audio de Sam.",
      "Bueno, los primeros diez segundos." ] }
};
const PHRASES = {
  coffee: [
    ["p1", "¿Me pones un flat white con leche de avena, porfa?", "Espresso, leche de [avena|oat] y un poco de [espuma|foam]."],
    ["p2", "Un cortado, porfa.", "Un espresso con un poquito de leche. Pequeño, barato y elegante."],
    ["p3", "Un bombón, porfa.", "Café con leche condensada. Muy de Valencia. Es casi un [postre|pudding]."],
    ["p4", "Un café del tiempo, porfa.", "Café con [hielo|ice] y una [rodaja|slice] de limón. También muy de Valencia."],
    ["p5", "¿Me traes la cuenta cuando puedas?", "Para irte. O para [huir|escape]."] ],
  rescue: [
    ["r1", "Perdona, ¿me lo repites más despacio?", "Cuando hablan a la velocidad de la luz."],
    ["r2", "Uy, no me sale la palabra.", "Cuando sabes la palabra, pero el cerebro dice que no."],
    ["r3", "Estoy practicando, ¿te importa si seguimos en español?", "Cuando te contestan en inglés."],
    ["r4", "¿Qué me recomiendas?", "Cuando la [carta|menu] tiene ocho páginas. Di que sí y cómetelo."] ],
  talk: [
    ["h1", "¡Hola! ¿Charlamos un rato en español? Habla despacio, porfa.", "Con eso basta. La IA te contesta, te hace preguntas y la conversación sigue sola."] ],
  topics: [
    ["h2", "Quiero contarte qué tal me ha ido el día. Hazme preguntas.", "O cuéntale qué tienes que hacer mañana en el trabajo."],
    ["h3", "Vamos a hablar de música. ¿Qué me recomiendas?", "O de moda, de viajes, de libros… De lo que más te guste."],
    ["h4", "Hazme un quiz de música pop. Las preguntas, de una en una, porfa.", "O de cualquier tema que [controles|know inside out]. Pídele que vaya contando los puntos."] ]
};
const QUIZ = {
  title: "¿Qué serie eres?",
  shows: ["Élite", "La casa de papel", "Valeria", "Cristóbal Balenciaga", "Soy Luna"],
  qs: [
    { q: "Es viernes por la noche. ¿Qué haces?", a: ["Voy a una fiesta que va a acabar mal", "Planeo algo ilegal, pero con estilo", "Ceno con mis amigas y lo analizamos todo", "Me quedo en casa y [ordeno|tidy] el armario", "Bailo en la cocina"] },
    { q: "Tu ex te escribe a las dos de la mañana.", a: ["Le contesto. Error.", "Ya lo sabía. Tengo un plan.", "Hago una [captura|screenshot] y la mando al grupo", "¿Con esa foto de perfil? No.", "Escribo una canción"] },
    { q: "¿Qué te pones?", a: ["Algo demasiado caro", "Un [mono|jumpsuit] rojo", "Algo que me ha prestado una amiga", "Negro, siempre negro", "[Purpurina|Glitter]"] },
    { q: "¿Cuál es tu mayor defecto?", a: ["El drama [me persigue|follows me around]", "No confío en nadie", "[Le doy mil vueltas a todo|I overthink everything]", "Soy perfeccionista", "Canto en público"] }
  ],
  res: [
    "Guapa, dramática y siempre invitada. Empieza por el episodio 1 y cancela tus planes.",
    "Tienes un plan para todo, hasta para ir al supermercado.",
    "Tus amigas son tu superpoder. Y tu grupo de WhatsApp, una obra de arte.",
    "Tienes muy buen gusto y lo sabes. Nosotros también.",
    "Eres [purpurina|glitter] [con patas|on legs]. No cambies nunca."
  ]
};
const UI = {
  hint: "Toca las [palabras con puntitos|dotted words] y verás qué significan.",
  dailyBtn: "Venga, dame una", again: "Otra",
  levels: ["Suave", "Intenso", "Extrafuerte"],
  story: { listen: "Escuchar", stop: "Parar", slow: "Más despacio", next: "Siguiente", retry: "Casi. Prueba otra vez.", other: "Ver el otro final",
    after: "A la mañana siguiente", end: "Fin", more: "¿Quieres más? Para eso tienes tu libro de Olly Richards." },
  quizResult: "Eres…", quizAgain: "Otra vez", quizWatch: "Ver la serie",
  order: "Pide:", peek: "Para [cotillear|have a nosy]:", like: "Si te", watch: "Ver en",
  copy: "Copiar el mensaje", copied: "Copiado. Ahora pégalo en la app.", copyBox: "Copia el texto de abajo."
};

// The eight mood tiles: [link, drawing, name, line]
const MOODS = [
  ["cafe", "cafe", "Un café", "algo para escuchar"],
  ["ratito", "ratito", "Un ratito", "vídeos cortos"],
  ["sofa", "sofa", "Sofá y manta", "series para esta noche"],
  ["temazos", "musica", "Temazos", "algo para cantar"],
  ["cuento", "cuento", "Un cuento", "contigo de protagonista"],
  ["hojear", "hojear", "Para hojear", "revistas y libros"],
  ["viajes", "viaje", "Escapadas", "un sitio nuevo"],
  ["charla", "charla", "Cháchara", "alguien con quien hablar"]
];

// Headings and first lines
const HEADS = {
  cosita: ["Una cosita al día", "Cosas pequeñísimas. Casi todas duran menos que un café."],
  cafe: ["Un café", "Para escuchar mientras te tomas un café o vas en metro. ¿Cómo lo quieres?"],
  ratito: ["Un [ratito|little while]", "Vídeos hechos para españoles, no para estudiantes. No hace falta entenderlo todo: mira las manos, las cosas y las caras, y el resto [entra solo|sinks in by itself]."],
  sofa: ["Sofá y [manta|blanket]", "Pon el audio y los subtítulos en español. Si te pierdes mucho, pon los subtítulos en inglés un rato. No se lo digo a nadie."],
  temazos: ["[Temazos|Bangers]", "Pon uno en Spotify, abre la [letra|lyrics] y canta mal, pero [con ganas|with feeling]."],
  cuento: ["El café [equivocado|wrong]", "Un cuento de cinco minutos contigo de protagonista. Toca las palabras con puntitos si necesitas ayuda, y elige tú el final."],
  hojear: ["Para [hojear|flick through]", "Cosas con muchas fotos y dibujos, para abrir por cualquier página. Si ya conoces el tema, las palabras se entienden casi solas."],
  viajes: ["[Escapadas|Getaways]", "Viajes que, casualmente, [le vienen muy bien|do wonders for] a tu español. La excusa oficial son las fotos de comida."],
  charla: ["[Cháchara|Chit-chat]", "Ahora puedes hablar en español, en voz alta, con una IA, y va genial para practicar. No se cansa nunca y puedes [colgar|hang up] a mitad de frase."]
};
const LINES = {
  maths: "Si mejoras un 1 % cada día durante un año, al final eres casi 38 veces mejor: 1,01<sup>365</sup>. El máster en Matemáticas lo tienes tú, así que [ya me dirás|you tell me] si los idiomas funcionan así.",
  twice: "Un [truco|trick]: escucha lo mismo dos veces. La segunda vez entiendes mucho más.",
  subsTitle: "Pon los subtítulos en español",
  subs: "Es el botón CC del vídeo. Si lees y escuchas a la vez, entiendes mucho más, aunque hablen muy rápido.",
  dub: "¿Lo oyes en inglés? Es el [doblaje|dubbing] automático de YouTube. Abre los [ajustes|settings] del vídeo, busca «Audio track» y elige español. En «Captions» puedes cambiar los subtítulos.",
  coffeeTitle: "Cómo pedir un café [pijo|bougie]", coffeeLead: "Toca y escucha. Después [solo te falta|all you need is] la cafetería.",
  mags: "Revistas", books: "Libros",
  tips: "Trucos para [colar|sneak in] un poco de español",
  rescue: "Cuatro frases para salir de cualquier [lío|mess]",
  talkTitle: "Habla y ya está",
  talkLead: "A mí esto es lo que más me ha ayudado: una conversación normal, sin personajes ni nada. Abre ChatGPT o Claude, toca el botón de voz y di esto:",
  topicsTitle: "¿De qué hablamos?",
  talkWhy: "Hablar de verdad te da mucha [soltura|fluency], y eso se nota cuando viajas. Si la IA cambia al inglés, dile: «En español, porfa».",
  chatApps: "Para hablar, a mí me gusta un poco más ChatGPT, pero los dos son muy buenos y puedes probarlos con una cuenta gratis.",
  playTitle: "Si te apetece hacer un poco de teatro",
  chatHow: "Aquí la IA es un personaje. Copia un mensaje, [pégalo|paste it] en un chat nuevo y envíalo. Después, toca el botón de voz. Para terminar, di «paramos aquí».",
  bye: "Feliz Navidad, Annie", from: "De parte de Sam"
};

// One tiny thing a day: [thing, line, link, link text]
const THINGS = [
  ["Pide tu próximo café en español. [Aunque sea|Even if it's only] mentalmente.", "Aquí tienes cinco para copiar.", "#coffee", "Ver los cafés"],
  ["Pon una canción y mira la letra.", "Tres minutos. Bailar es opcional.", "#temazos", "Elegir canción"],
  ["Lee un capítulo de tu cuento.", "Alguien te ha dejado una nota muy rara.", "#cuento", "Leer"],
  ["Ponte cinco minutos de Valeria.", "A los cinco minutos puedes parar. Suerte.", "https://www.netflix.com/title/80212986", "Abrir Netflix"],
  ["Cuéntale a una IA, en voz alta, qué tal te ha ido el día.", "Tres minutos. En español, claro.", "#charla", "Ver cómo"],
  ["Cuéntale un [cotilleo|bit of gossip] a una compañera de piso que no existe.", "Va a querer detalles.", "#teatro", "Conocer a Lucía"],
  ["Pon el móvil en español hasta que te canses.", "Una hora ya es un récord."],
  ["Describe la última foto de tus vacaciones con tres palabras.", "«Caro» también vale."],
  ["Aprende tu frase de emergencia: «Uy, no me sale la palabra».", "Funciona siempre.", "#rescue", "Escucharla"],
  ["Escucha a gente contando su peor [cita|date].", "Ocho minutos de [vergüenza ajena|second-hand embarrassment].", "https://www.youtube.com/watch?v=ixAPv-4eZQg", "Ver el vídeo"],
  ["Di en español cinco cosas que hay en tu mesa.", "«La cosa esa» solo vale una vez."],
  ["Haz el test: ¿qué serie eres?", "Un minuto. Cero ciencia.", "#quiz", "Hacerlo"],
  ["Escucha un pódcast de camino al trabajo.", "Escuchar [a medias|with half an ear] también cuenta.", "#cafe", "Elegir uno"],
  ["Mira qué lleva Rosalía en el bolso.", "Una [pista|clue]: hay un [aguacate|avocado].", "https://www.youtube.com/watch?v=F04lkU57HHM", "Ver el vídeo"],
  ["Aprende a bailar tu primera sevillana en el salón.", "Sin [testigos|witnesses].", "https://www.youtube.com/watch?v=M421EG_vY-s", "Ver el vídeo"]
];

// Listening: [name, strength 0-2, text, link, link text]
const PODS = [
  ["Dreaming Spanish", 0, "Vídeos hechos para aprender, con dibujos y gestos. Los puedes ordenar por dificultad. Empieza por este: cuentan las [tonterías|silly things] que hicieron por alguien que les gustaba.", "https://www.youtube.com/watch?v=zM4YHtcjad8", "Ver el vídeo"],
  ["Spanish After Hours", 0, "Una chica española te enseña cómo es su día y te lo cuenta despacio. Como ves lo que hace, entiendes casi todo.", "https://www.youtube.com/watch?v=CmrBg0KGYV8", "Pasar el día con ella"],
  ["Intermediate Spanish Podcast", 1, "César habla claro y sin prisa sobre cosas del día a día. Vive en Valencia, donde pasa tu cuento. Empieza por el episodio 242: un cerebro con 48 [pestañas|browser tabs] abiertas. No digo nada.", "https://open.spotify.com/episode/2dMpPDcQM1uQsjdKsmVXji", "Escuchar en Spotify"],
  ["Easy Spanish", 1, "Paran a gente por la calle y le hacen preguntas [cotillas|nosy]. Empieza por el vídeo de las peores [citas|dates]. Hay subtítulos en los dos idiomas: [tapa|cover] el inglés con el dedo.", "https://www.youtube.com/watch?v=ixAPv-4eZQg", "Ver el vídeo"],
  ["La Pija y la Quinqui", 2, "Dos amigos hablan con famosos, y hablan rapidísimo. No lo vas a entender todo y no pasa nada: ponlo [de fondo|in the background] y a ver cuántas palabras [cazas|you catch]. Tú eres la pija.", "https://open.spotify.com/show/22DdWpo8Dipj3PSMxn5yxv", "Escuchar en Spotify"]
];

// Real Spanish videos: [drawing, title, who and how long, text, link]
const VIDS = [
  ["bolso", "¿Qué lleva Rosalía en el bolso?", "VOGUE España, 6 minutos", "Saca las cosas una por una y dice qué son. La mejor clase de vocabulario del mundo.", "https://www.youtube.com/watch?v=F04lkU57HHM"],
  ["fila", "¿Cuál es la fila más rápida del supermercado?", "Derivando, 5 minutos", "Un matemático explica por qué tu [fila|queue] siempre es la más lenta. Las mates ya te las sabes. Solo te falta el español.", "https://www.youtube.com/watch?v=VPuRoEOVogo"],
  ["sevillana", "Tu primera sevillana", "unComo, 5 minutos", "Paso a paso. Mira los pies y repite. Con todos tus [trofeos|trophies], te la aprendes en una tarde.", "https://www.youtube.com/watch?v=M421EG_vY-s"],
  ["arquitecta", "Los secretos arquitectónicos de Dua Lipa", "Ter, 16 minutos", "Ter es arquitecta y habla de los famosos como si fueran [edificios|buildings]. Va rápido, pero enseña muchas fotos.", "https://www.youtube.com/watch?v=2wuS2u7Egpo"],
  ["bolso2", "¿Qué lleva Lola Índigo en el bolso?", "VOGUE España, 8 minutos", "Lo mismo, pero con una cantante que antes era bailarina. Después escucha LA REINA, un poco más abajo.", "https://www.youtube.com/watch?v=DQW65pF3Kv0"],
  ["jarra", "Un flat white en casa, sin máquina", "flat&white", "Lo prepara delante de ti, así que lo entiendes aunque no entiendas nada. Y [te ahorras|you save yourself] los precios de Londres.", "https://www.youtube.com/watch?v=dWEC_g0TEII"]
];

// Shows: [you liked, show, text, where, link]
const SHOWS = [
  ["gustó Euphoria", "Élite", "Niños ricos, [becados|scholarship kids], un asesinato y unos uniformes muy bonitos.", "Netflix", "https://www.netflix.com/title/80200942"],
  ["gustó Killing Eve", "La casa de papel", "[Ladrones|Thieves] con mucho estilo que toman decisiones horribles.", "Netflix", "https://www.netflix.com/title/80192098"],
  ["gustó One Day", "Valeria", "Una escritora en Madrid, tres amigas, muchos [líos|messy situations] y pisos preciosos. Bastante [picante|steamy].", "Netflix", "https://www.netflix.com/title/80212986"],
  ["gustan los documentales de cantantes", "Aitana: Metamorphosis", "Seis episodios con una de las cantantes más famosas de España. Después, escucha sus canciones.", "Netflix", "https://www.netflix.com/title/81786471"],
  ["gusta la ropa buena", "Cristóbal Balenciaga", "La historia del hombre que creó la [marca|brand] y triunfó en París en los años treinta. También se oye un poco de francés y de [euskera|Basque].", "Disney+", "https://www.disneyplus.com/en-gb/series/cristobal-balenciaga/55WZO9S4XJ4K"],
  ["gustaba Hannah Montana", "Soy Luna", "Una serie de Disney Channel en español: [patines|roller skates], bailes y amores. Fácil de seguir. Cero vergüenza.", "Disney+", "https://www.disneyplus.com/en-gb/browse/entity-a37f9781-a8f3-4f78-9dda-df2d863df892"]
];

// Songs: [title, artist, text, Spotify track]
const SONGS = [
  ["Reggaetón Lento (Remix)", "CNCO, Little Mix", "Esta ya la conoces. Ahora vas a saber qué dicen.", "5YH1A3YttSay4lgAR75tk3"],
  ["Gata", "Central Cee, Young Miko", "Él rapea en inglés y ella le contesta en español.", "79EyMEZdtzSoAvVA381QUf"],
  ["Fiebre", "Bad Gyal", "Se hizo famosa cantando Work, de Rihanna, en catalán.", "3e4EFbKbdLvnW42xGB6tIx"],
  ["LAS BABYS", "Aitana", "Si te gusta Ariana, empieza por Aitana.", "1FhRIZtz1d4qLVe4928exT"],
  ["DESPECHÁ", "ROSALÍA", "Para fans de JADE: pop que hace [lo que le da la gana|whatever it wants].", "5ildQOEKmJuWGl2vRkFdYc"],
  ["LA REINA", "Lola Índigo", "Antes de ser cantante era bailarina. [Se nota|You can tell].", "06JM1fuKPQOrSL6s9mzDvV"],
  ["Cómo Te Atreves", "Morat", "Cantan muy claro. Es la mejor para entender la letra.", "7M6CFruBrM5x7u0lTMtm6r"],
  ["Vida de Rico", "Camilo", "Una canción sobre tener poco dinero y [pasarlo bien|having a good time] de todas formas. [De nada|You're welcome].", "4nTduFjaTmGysc9WKNuCcs"],
  ["Si Antes Te Hubiera Conocido", "KAROL G", "Para bailar en la cocina.", "6WatFBLVB0x077xWeoVc2k"],
  ["Columbia", "Quevedo", "Para escuchar en la playa de Las Palmas, que es su ciudad.", "6XbtvPmIpyCbjuT0e8cQtp"]
];

// Reading: [drawing, title, who, text, link, link text]
const MAGS = [
  ["famosos", "¡HOLA!", "cada semana", "Famosos, bodas y casas enormes. Muchísimas fotos y frases cortas. Perfecta para [cotillear|having a nosy].", "https://www.hola.com", "Ver la web"],
  ["percha", "VOGUE España", "cada mes", "Moda, moda y más moda. Del tema ya sabes mucho. Solo te faltan las palabras.", "https://www.vogue.es", "Ver la web"],
  ["puntoycoma", "Punto y Coma", "para estudiantes, con audio", "Cine, música y viajes, con las palabras difíciles explicadas. Un [número|issue] digital cuesta unos 15 €.", "https://www.hablaconene.com/inicio/revista-punto-y-coma/", "Ver la revista"],
  ["carne", "Revistas gratis", "con el carné de la biblioteca", "Muchas bibliotecas del Reino Unido te dan acceso a PressReader. Ahí están ¡HOLA!, VOGUE España y muchas más.", "https://www.pressreader.com/magazines/fashion?language=es", "Ver las revistas"]
];
const BOOKS = [
  ["plato", "Croqueta y Empanadilla", "Ana Oncina, cómic", "Una pareja que vive junta. Él es una croqueta. Ella es una [empanadilla|little pasty]. Muy [tierno|sweet].", "https://blackwells.co.uk/bookshop/product/9788418809118", "Ver en Blackwell's", 0],
  ["carta", "Orgullo y prejuicio", "Ana Oncina, novela gráfica", "Ya sabes quién acaba con quién, así que puedes disfrutar de los dibujos y de los silencios incómodos. Acaba de salir en España: búscala en tu próximo viaje.", "https://www.planetadelibros.com/libro-orgullo-y-prejuicio-novela-grafica/423510", "Ver el libro", 1],
  ["manzana", "Malas mujeres", "María Hesse, libro ilustrado", "Princesas, brujas, Yoko Ono y Sarah Connor. La historia de las mujeres «malas», con ilustraciones preciosas.", "https://blackwells.co.uk/bookshop/product/9788426409690", "Ver en Blackwell's", 1],
  ["mundo", "Atlas mundial del café", "James Hoffmann, mapas y fotos", "Un viaje por el café de todo el mundo. El autor fundó una marca de café en el este de Londres. De café pijo, claro.", "https://blackwells.co.uk/bookshop/product/9791387934064", "Ver en Blackwell's", 1],
  ["tacon", "En los zapatos de Valeria", "Elísabet Benavent, novela", "La novela en la que se basa la serie. Ve primero la serie y después lee el libro: así ya conoces las caras y los líos. No tiene dibujos, pero [engancha|it's addictive]. Y cuesta unas 7 £.", "https://blackwells.co.uk/bookshop/product/En-Los-Zapatos-De-Valeria--In-Valerias-Shoes-by-Elsabet-Benavent/9788491294931", "Ver en Blackwell's", 2]
];

// Trips: [drawing, place, text, what to order, last line, [[link text, site, address], ...]]
const TRIPS = [
  ["valencia", "Valencia", "Aquí pasa tu cuento. Hay playa, un barrio lleno de cafeterías y de ropa vintage (Ruzafa) y un parque donde antes había un río.", "una horchata con fartons. Sí, se llaman así.", "La opción lógica para empezar: se come barato y puedes ir andando a casi todas partes.",
    [["Un paseo por Ruzafa", "Visit València", "https://www.visitvalencia.com/que-ver-valencia/ruzafa-y-ensanche/barrio-ruzafa"], ["15 planes en Valencia", "Mochileando por el Mundo", "https://www.mochileandoporelmundo.com/20-cosas-que-ver-y-hacer-en-valencia/"]]],
  ["sevilla", "Sevilla", "[Azulejos|Tiles] por todas partes y [naranjos|orange trees] en la calle. El mejor sitio para bailar sevillanas.", "lo mismo que la mesa de al lado.", "[Apúntate|Sign up] a una clase de baile o a un [taller|workshop] de cerámica en Triana. En agosto no vayas: aquello es un [horno|oven].",
    [["Flamenco en Sevilla", "Visita Sevilla", "https://visitasevilla.es/el-flamenco/"], ["10 consejos antes de ir", "Mochileando por el Mundo", "https://www.mochileandoporelmundo.com/consejos-viajar-sevilla/"]]],
  ["cadiz", "Cádiz", "Una ciudad pequeña y muy antigua, casi [rodeada|surrounded] de mar. Hay playa en el centro y te contestan menos en inglés.", "tortillitas de [camarones|tiny shrimps]. Son finas, fritas y buenísimas.", "Hablan rapidísimo. Es el modo difícil, pero con vistas al mar.",
    [["Conoce Cádiz", "Cádiz Turismo", "https://cadizturismo.com/es/municipios/cadiz"], ["Dos días en Cádiz", "El viaje de Sofi", "https://www.elviajedesofi.com/que-ver-en-cadiz/"]]],
  ["donosti", "San Sebastián", "La más pija. Bares de pintxos, una playa perfecta y restaurantes muy serios.", "la tarta de queso de La Viña.", "Es cara, así que quédate dos noches y come [de pie|standing up], en la [barra|bar counter].",
    [["Dónde comer pintxos", "San Sebastián Turismo", "https://sansebastianturismoa.eus/gastronomia/de-pintxos/"], ["8 sitios para comer bien", "Mochileando por el Mundo", "https://www.mochileandoporelmundo.com/donde-comer-en-san-sebastian-mejores-pintxos/"]]],
  ["laspalmas", "Las Palmas", "Una ciudad de verdad con una playa enorme, en Gran Canaria. En enero [hace bueno|the weather's nice].", "un barraquito: un café con [capas|layers], típico de Canarias, sobre todo de Tenerife.", "Ideal para escapar del invierno. El acento suena un poco caribeño.",
    [["Lo imprescindible", "LPA Visit", "https://lpavisit.com/las-palmas-de-gran-canaria/imprescindibles/"], ["16 sitios que ver", "Viajeros Callejeros", "https://www.viajeroscallejeros.com/que-ver-en-las-palmas-de-gran-canaria/"]]],
  ["colombia", "Colombia", "La que [igual no se te había ocurrido|you might not have thought of]. El país del café y del baile: cafeterías en Medellín y salsa en Cali.", "un café de filtro, en el sitio donde crece.", "Lo caro es el [vuelo|flight], así que mejor para un viaje largo. Antes de ir, mira los consejos del Foreign Office: hay zonas que no son seguras.",
    [["Cali y la salsa", "Colombia Travel", "https://colombia.travel/es/cali"], ["5 planes en la zona del café", "Mochileando por el Mundo", "https://www.mochileandoporelmundo.com/que-ver-y-hacer-en-el-eje-cafetero/"]]]
];
const TIPS = [
  ["Apúntate a una clase", "De baile, de cerámica, de cocina… Como estás ocupada, hablar es opcional. Y aprendes [igual|all the same]."],
  ["Ve a la misma cafetería cada mañana", "Al tercer día ya saben lo que quieres. Ya casi eres del barrio."],
  ["Busca un sitio con la carta solo en español", "Suele estar a dos calles de la plaza principal. Además, sale más barato."],
  ["Pasa una semana en un solo sitio", "Mejor que tres ciudades en cinco días. Más barato, más tranquilo y más español."]
];

// AI chats: [name, line, message to copy]
const CHAT_RULES = " Habla en español de España, despacio y con naturalidad. Mi nivel es B1 o un poco más: estudié español en el instituto y después por mi cuenta, y lo tengo un poco oxidado. Si ves que me resulta fácil, sube el nivel poco a poco. Di dos frases como máximo cada vez y haz una sola pregunta. Si digo una palabra en inglés, dímela en español y sigue. Si me quedo en blanco, hazme una pregunta más fácil. No me corrijas mientras hablamos. Cuando diga «paramos aquí», termina la conversación y dime, con cariño, tres frases útiles que podría haber usado. Empieza tú.";
const CHATS = [
  ["Lucía, tu compañera de piso", "Acaba de llegar a casa, se ha hecho un café y quiere cotilleos.", "Vamos a hacer un juego de rol en voz alta, en español. Eres Lucía, mi compañera de piso en Madrid. Eres graciosa, cotilla y muy leal. Acabas de llegar a casa y quieres que te cuente todos mis cotilleos. Tú también tienes uno: anoche tuviste una cita horrible."],
  ["El camarero de Valencia", "Practica antes de ir, sin nadie esperando detrás.", "Vamos a hacer un juego de rol en voz alta, en español. Eres un camarero simpático de una cafetería moderna de Valencia. Yo quiero pedir un café y algo de comer. Recomiéndame cosas, dime que algo se ha acabado y charla un poco conmigo."]
];
