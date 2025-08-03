const series = [
  {
    title: "Agents of S.H.I.E.L.D.",
    releaseDate: "2013-09-24",
    episodes: 136,
    posterUrl: `${process.env.PUBLIC_URL}/posters/agents_of_shield.jpg`,
    plot: "Le missioni della forza di intervento strategico guidata da Phil Coulson per proteggere il mondo da minacce straordinarie."
  },
  {
    title: "Agent Carter",
    releaseDate: "2015-01-06",
    episodes: 18,
    posterUrl: `${process.env.PUBLIC_URL}/posters/agent_carter.jpg`,
    plot: "Nel 1946 Peggy Carter lavora in segreto con Howard Stark per riabilitare il suo nome, affrontando complotti e spie."
  },
  {
    title: "Daredevil",
    releaseDate: "2015-04-10",
    episodes: 39,
    posterUrl: `${process.env.PUBLIC_URL}/posters/daredevil.jpg`,
    plot: "Matt Murdock, avvocato cieco di giorno e vigilante di notte, combatte il crimine come Daredevil a Hell’s Kitchen."
  },
  {
    title: "Jessica Jones",
    releaseDate: "2015-11-20",
    episodes: 39,
    posterUrl: `${process.env.PUBLIC_URL}/posters/jessica_jones.jpg`,
    plot: "Ex supereroina, Jessica Jones diventa investigatrice privata e affronta casi legati a persone con poteri straordinari."
  },
  {
    title: "Luke Cage",
    releaseDate: "2016-09-30",
    episodes: 26,
    posterUrl: `${process.env.PUBLIC_URL}/posters/luke_cage.jpg`,
    plot: "Luke Cage, dotato di pelle indistruttibile e forza sovrumana, difende Harlem dalle minacce locali."
  },
  {
    title: "Iron Fist",
    releaseDate: "2017-03-17",
    episodes: 23,
    posterUrl: `${process.env.PUBLIC_URL}/posters/iron_fist.jpg`,
    plot: "Danny Rand ritorna a New York con il potere mistico di Iron Fist per reclamare la sua eredità e combattere il male."
  },
  {
    title: "The Defenders",
    releaseDate: "2017-08-18",
    episodes: 8,
    posterUrl: `${process.env.PUBLIC_URL}/posters/the_defenders.jpg`,
    plot: "Daredevil, Jessica Jones, Luke Cage e Iron Fist uniscono le forze contro l’organizzazione criminale The Hand."
  },
  {
    title: "Inhumans",
    releaseDate: "2017-09-29",
    episodes: 8,
    posterUrl: `${process.env.PUBLIC_URL}/posters/inhumans.jpg`,
    plot: "Una famiglia reale di superumani combatte per la sopravvivenza e il futuro del loro popolo nascosto."
  },
  {
    title: "The Punisher",
    releaseDate: "2017-11-17",
    episodes: 26,
    posterUrl: `${process.env.PUBLIC_URL}/posters/the_punisher.jpg`,
    plot: "Frank Castle diventa il vigilante Punisher, cercando vendetta per la morte della sua famiglia."
  },
  {
    title: "Runaways",
    releaseDate: "2017-11-21",
    episodes: 33,
    posterUrl: `${process.env.PUBLIC_URL}/posters/runaways.jpg`,
    plot: "Un gruppo di adolescenti fugge dopo aver scoperto che i propri genitori fanno parte di un’organizzazione criminale."
  },
  {
    title: "Cloak & Dagger",
    releaseDate: "2018-06-07",
    episodes: 20,
    posterUrl: `${process.env.PUBLIC_URL}/posters/cloak_and_dagger.jpg`,
    plot: "Due giovani con poteri complementari si incontrano e formano una coppia di eroi legati dal destino."
  },
  {
    title: "WandaVision",
    releaseDate: "2021-01-15",
    episodes: 9,
    posterUrl: `${process.env.PUBLIC_URL}/posters/wandavision.jpg`,
    plot: "Wanda e Vision vivono una vita suburbana apparentemente perfetta che nasconde segreti inquietanti."
  },
  {
    title: "The Falcon and the Winter Soldier",
    releaseDate: "2021-03-19",
    episodes: 6,
    posterUrl: `${process.env.PUBLIC_URL}/posters/falcon_winter_soldier.jpg`,
    plot: "Sam Wilson e Bucky Barnes affrontano nuove minacce e il retaggio dello scudo di Captain America."
  },
  {
    title: "Loki",
    releaseDate: "2021-06-09",
    episodes: 12,
    posterUrl: `${process.env.PUBLIC_URL}/posters/loki.jpg`,
    plot: "Dopo gli eventi di Endgame, Loki affronta la TVA e i pericoli di linee temporali alternative."
  },
  {
    title: "What If...?",
    releaseDate: "2021-08-11",
    episodes: 26,
    posterUrl: `${process.env.PUBLIC_URL}/posters/what_if.jpg`,
    plot: "Una serie animata che esplora realtà alternative dell’MCU attraverso i multiversi."
  },
  {
    title: "Hawkeye",
    releaseDate: "2021-11-24",
    episodes: 6,
    posterUrl: `${process.env.PUBLIC_URL}/posters/hawkeye.jpg`,
    plot: "Clint Barton addestra la giovane arciere Kate Bishop mentre affrontano minacce del passato."
  },
  {
    title: "Moon Knight",
    releaseDate: "2022-03-30",
    episodes: 6,
    posterUrl: `${process.env.PUBLIC_URL}/posters/moon_knight.jpg`,
    plot: "Marc Spector, avatar del dio egizio Khonshu, combatte il crimine affrontando i suoi disturbi dissociativi."
  },
  {
    title: "Ms. Marvel",
    releaseDate: "2022-06-08",
    episodes: 6,
    posterUrl: `${process.env.PUBLIC_URL}/posters/ms_marvel.jpg`,
    plot: "Kamala Khan, una ragazza del New Jersey, scopre di avere poteri polimorfici e sogna di diventare un’eroina."
  },
  {
    title: "She-Hulk: Attorney at Law",
    releaseDate: "2022-08-18",
    episodes: 9,
    posterUrl: `${process.env.PUBLIC_URL}/posters/she_hulk.jpg`,
    plot: "Jennifer Walters, avvocato e cugina di Bruce Banner, acquisisce poteri simili a Hulk."
  },
  {
    title: "Secret Invasion",
    releaseDate: "2023-06-21",
    episodes: 6,
    posterUrl: `${process.env.PUBLIC_URL}/posters/secret_invasion.jpg`,
    plot: "Nick Fury e Talos cercano di fermare un’invasione segreta degli Skrull sulla Terra."
  },
  {
    title: "Echo",
    releaseDate: "2023-11-29",
    episodes: 5,
    posterUrl: `${process.env.PUBLIC_URL}/posters/echo.jpg`,
    plot: "Maya Lopez affronta il suo passato e le sue origini per trovare il suo posto nel mondo."
  },
  {
    title: "Agatha All Along",
    releaseDate: "2024-09-18",
    episodes: 9,
    posterUrl: `${process.env.PUBLIC_URL}/posters/agatha_all_along.jpg`,
    plot: "Agatha Harkness vive nuove avventure dopo gli eventi di WandaVision."
  },
  {
    title: "Daredevil: Born Again",
    releaseDate: "2025-03-15",
    episodes: 17,
    posterUrl: `${process.env.PUBLIC_URL}/posters/daredevil_born_again.jpg`,
    plot: "Matt Murdock torna a vestire i panni di Daredevil per affrontare Wilson Fisk e nuove minacce."
  },
  {
    title: "Ironheart",
    releaseDate: "2025-06-20",
    episodes: 6,
    posterUrl: `${process.env.PUBLIC_URL}/posters/ironheart.jpg`,
    plot: "La giovane inventrice Riri Williams crea un’armatura tecnologica degna di Iron Man."
  }
];

export default series;
