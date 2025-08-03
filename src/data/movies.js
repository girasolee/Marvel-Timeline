const movies = [
  {
    title: "Iron Man",
    releaseDate: "2008-05-02",
    inUniverseYear: 2010,
    phase: 1,
    saga: "Infinity Saga",
    type: "movie",
     posterUrl: `${process.env.PUBLIC_URL}/posters/ironman.png`,
    plot: "Tony Stark, miliardario geniale, viene rapito da terroristi in Afghanistan. Costruisce un’armatura hi‑tech e decide di proteggere il mondo come Iron Man"
  },
  {
    title: "L'incredibile Hulk",
    releaseDate: "2008-06-13",
    inUniverseYear: 2008,
    phase: 1,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/incredibile_hulk.jpg`,
    plot: "Bruce Banner cerca una cura per la sua trasformazione in gigante verde mentre affronta il generale Ross e il mostro Abominio"
  },
  {
    title: "Iron Man 2",
    releaseDate: "2010-05-07",
    inUniverseYear: 2011,
    phase: 1,
    saga: "Infinity Saga",
    type: "movie",
     posterUrl: `${process.env.PUBLIC_URL}/posters/ironman_2.jpg`,
    plot: "Tony affronta l'avvelenamento del suo reattore Arc, lotta contro un rivale industriale e costruisce un nuovo alleato"
  },
  {
    title: "Thor",
    releaseDate: "2011-05-06",
    inUniverseYear: 2011,
    phase: 1,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/thor.jpg`,
    plot: "Il dio del tuono viene diseredato da Asgard e impara l’umiltà mentre affronta il fratello Loki"
  },
  {
    title: "Captain America: Il primo Vendicatore",
    releaseDate: "2011-07-22",
    inUniverseYear: 1943,
    phase: 1,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/capitanamerica_ilprimovendicatore.jpg`,
    plot: "Steve Rogers, trasformato in supersoldato nella Seconda Guerra Mondiale, combatte Hydra e diventa simbolo patriottico"
  },
  {
    title: "The Avengers",
    releaseDate: "2012-05-04",
    inUniverseYear: 2012,
    phase: 1,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/the_avengers.png`,
    plot: "I supereroi insieme sfidano Loki e la sua armata aliena per salvare New York"
  },
  {
    title: "Iron Man 3",
    releaseDate: "2013-05-03",
    inUniverseYear: 2012,
    phase: 2,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/ironman_3.jpg`,
    plot: "Tony affronta disturbo post-traumatico e un terrorista noto come il Mandarino"
  },
  {
    title: "Thor: The Dark World",
    releaseDate: "2013-11-08",
    inUniverseYear: 2013,
    phase: 2,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/thor_thedarkworld.jpg`,
    plot: "Thor deve salvare la Terra da un’antica e potente razza oscura guidata da Malekith"
  },
  {
    title: "Captain America: The Winter Soldier",
    releaseDate: "2014-04-04",
    inUniverseYear: 2014,
    phase: 2,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/capitanamerica_thewintersoldier.jpg`,
    plot: "Cap scopre che il suo miglior amico è diventato un assassino controllato da HYDRA"
  },
  {
    title: "Guardiani della Galassia",
    releaseDate: "2014-08-01",
    inUniverseYear: 2014,
    phase: 2,
    saga: "Infinity Saga",
    type: "movie",
   posterUrl: `${process.env.PUBLIC_URL}/posters/guardianidellagalassia.jpg`,
    plot: "Un gruppo di outsider si unisce per fermare un pericoloso artefatto cosmico"
  },
    {
    title: "Avengers: Age of Ultron",
    releaseDate: "2015-05-01",
    inUniverseYear: 2015,
    phase: 2,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/avengersageofultron.jpg`,
    plot: "I Vendicatori affrontano Ultron, un'intelligenza artificiale nata dal loro tentativo di proteggere il mondo"
  },
  {
    title: "Ant‑Man",
    releaseDate: "2015-07-17",
    inUniverseYear: 2015,
    phase: 2,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/antman.jpg`,
    plot: "Un ladro rimpicciolito acquisisce poteri straordinari e diventa un eroe in miniatura"
  },
  {
    title: "Captain America: Civil War",
    releaseDate: "2016-05-06",
    inUniverseYear: 2016,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
   posterUrl: `${process.env.PUBLIC_URL}/posters/captainamericacivilwar.jpg`,
    plot: "I Vendicatori si spaccano per divergenze politiche, portando a scontro Captain America contro Iron Man"
  },
  {
    title: "Doctor Strange",
    releaseDate: "2016-11-04",
    inUniverseYear: 2016,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/doctorstrange.jpg`,
    plot: "Stephen Strange scopre il mondo delle arti mistiche dopo un incidente che gli cambia la vita"
  },
  {
    title: "Guardiani della Galassia Vol. 2",
    releaseDate: "2017-05-05",
    inUniverseYear: 2014,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/guardianidellagalassiavol2.jpg`,
    plot: "La squadra affronta segreti familiari e una minaccia cosmica legata al padre di Peter"
  },
  {
    title: "Spider‑Man: Homecoming",
    releaseDate: "2017-07-07",
    inUniverseYear: 2016,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/spidermanhomecoming.jpg`,
    plot: "Peter Parker cerca di bilanciare scuola, amicizie e vita da supereroe sotto la guida di Tony Stark"
  },
  {
    title: "Thor: Ragnarok",
    releaseDate: "2017-11-03",
    inUniverseYear: 2017,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
     posterUrl: `${process.env.PUBLIC_URL}/posters/thorragnarok.jpg`,
    plot: "Thor combatte per salvare Asgard dall’apocalisse imminente con l’aiuto di Hulk"
  },
  {
    title: "Black Panther",
    releaseDate: "2018-02-16",
    inUniverseYear: 2017,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/blackpanther.jpg`,
    plot: "Il re del Wakanda protegge il suo paese e il vibranio da un nemico interno"
  },
  {
    title: "Avengers: Infinity War",
    releaseDate: "2018-04-27",
    inUniverseYear: 2018,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/avengersinfinitywar.jpg`,
    plot: "Thanos raccoglie le Gemme dell’Infinito per spazzare via metà della vita nell’universo"
  },
  {
    title: "Ant‑Man and the Wasp",
    releaseDate: "2018-07-06",
    inUniverseYear: 2018,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/antmanandthewasp.jpg`,
    plot: "Scott Lang collabora con Wasp in una missione nel regno quantico per salvare Janet Van Dyne"
  },
    {
    title: "Captain Marvel",
    releaseDate: "2019-03-08",
    inUniverseYear: 1995,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/captainmarvel.jpg`,
    plot: "Ambientato negli anni ’90: Carol Danvers acquisisce poteri cosmici e diventa un’eroina interstellare"
  },
  {
    title: "Avengers: Endgame",
    releaseDate: "2019-04-26",
    inUniverseYear: 2023,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/avengersendgame.jpg`,
    plot: "I Vendicatori rimasti tentano di annullare lo schiocco di Thanos viaggiando nel tempo"
  },
  {
    title: "Spider‑Man: Far from Home",
    releaseDate: "2019-07-02",
    inUniverseYear: 2024,
    phase: 3,
    saga: "Infinity Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/spidermanfarfromhome.jpg`,
    plot: "Peter Parker affronta minacce post‑Endgame mentre è in viaggio in Europa"
  },
  {
    title: "Black Widow",
    releaseDate: "2021-07-09",
    inUniverseYear: 2016,
    phase: 4,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/blackwidow.jpg`,
    plot: "Natasha Romanoff affronta il suo passato e una rete di spie oscure in fuga all’indomani di Civil War"
  },
  {
    title: "Shang‑Chi e la leggenda dei Dieci Anelli",
    releaseDate: "2021-09-03",
    inUniverseYear: 2023,
    phase: 4,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/shangchi.jpg`,
    plot: "Shang‑Chi confronta le aspettative familiari e diventa un maestro delle arti marziali"
  },
  {
    title: "Eternals",
    releaseDate: "2021-11-05",
    inUniverseYear: 2023,
    phase: 4,
    saga: "Multiverse Saga",
    type: "movie",
     posterUrl: `${process.env.PUBLIC_URL}/posters/eternals.jpeg`,
    plot: "Un antico gruppo di superumani si risveglia per proteggere l’umanità da uno scontro cosmico"
  },
  {
    title: "Spider‑Man: No Way Home",
    releaseDate: "2021-12-17",
    inUniverseYear: 2024,
    phase: 4,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/spidermannowayhome.jpg`,
    plot: "Le identità multiple del multiverso convergono portando Spider-Men alternativi su Terra"
  },
  {
    title: "Doctor Strange nel Multiverso della Follia",
    releaseDate: "2022-05-06",
    inUniverseYear: 2024,
    phase: 4,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/doctorstrangemultiverso.jpeg`,
    plot: "Strange naviga nel multiverso affrontando realtà distorte e minacce arcane"
  },
  {
    title: "Thor: Love and Thunder",
    releaseDate: "2022-07-08",
    inUniverseYear: 2025,
    phase: 4,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/thorloveandthunder.jpg`,
    plot: "Thor affronta Gorr, il Dio macellatore, con il supporto di Jane Foster/Thunder"
  },
  {
    title: "Black Panther: Wakanda Forever",
    releaseDate: "2022-11-11",
    inUniverseYear: 2025,
    phase: 4,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/blackpantherwakandaforever.jpg`,
    plot: "Wakanda affronta un nuovo equilibrio di potere dopo la morte di T’Challa"
  },
  {
    title: "Ant‑Man and the Wasp: Quantumania",
    releaseDate: "2023-02-17",
    inUniverseYear: 2025,
    phase: 5,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/antmanquantumania.jpg`,
    plot: "I protagonisti affrontano Kang il Conquistatore nel regno quantico"
  },
  {
    title: "Guardiani della Galassia Vol. 3",
    releaseDate: "2023-05-05",
    inUniverseYear: 2026,
    phase: 5,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/guardianidellagalassiavol3.jpg`,
    plot: "La squadra affronta vecchie minacce e cerca un nuovo scopo insieme"
  },
  {
    title: "The Marvels",
    releaseDate: "2023-11-10",
    inUniverseYear: 2026,
    phase: 5,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/themarvels.jpg`,
    plot: "Captain Marvel, Ms. Marvel e Photon uniscono i loro poteri per affrontare una minaccia interstellare"
  },
  {
    title: "Deadpool & Wolverine",
    releaseDate: "2024-07-26",
    inUniverseYear: 2026,
    phase: 5,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/deadpoolwolverine.jpg`,
    plot: "Deadpool e Wolverine si uniscono in un caos esilarante tra universi"
  },
  {
    title: "Captain America: Brave New World",
    releaseDate: "2025-02-14",
    inUniverseYear: 2026,
    phase: 5,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/captainamericabravenewworld.jpg`,
    plot: "Steve Rogers adatta il suo codice morale a una nuova era globale"
  },
  {
    title: "Thunderbolts",
    releaseDate: "2025-05-02",
    inUniverseYear: 2026,
    phase: 5,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/thunderbolts.jpg`,
    plot: "Un gruppo di anti‑eroi si unisce sotto controllo statale per missioni pericolose"
  },
  {
    title: "I Fantastici Quattro – Gli inizi",
    releaseDate: "2025-07-25",
    inUniverseYear: 2026,
    phase: 6,
    saga: "Multiverse Saga",
    type: "movie",
    posterUrl: `${process.env.PUBLIC_URL}/posters/ifantasticiquattro.jpg`,
    plot: "Nuovi eroi emergono mentre affrontano la minaccia di un’entità cosmica antica"
  }
];

export default movies;
