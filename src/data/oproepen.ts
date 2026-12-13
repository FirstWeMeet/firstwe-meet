// Oproepen that are shown on /oproepen.
//
// New oproepen come in through the Tally form "Plaats een oproep" or via DM.
// Read them first, then add them here. Put the newest at the top.
// - id: a unique number, used in the "Reageer" link so you know which oproep it is about
// - naam / leeftijd: only if the person said it may be shown
// - voorbeeld: true shows a "Voorbeeld" label and no reply button.
//   Remove the examples once real oproepen are online.

export type Categorie = 'date' | 'vriendschap' | 'activiteit' | 'anders';

export type Oproep = {
  id: string;
  categorie: Categorie;
  titel: string;
  tekst: string;
  naam?: string;
  leeftijd?: number;
  geplaatst: string; // 'YYYY-MM-DD'
  voorbeeld?: boolean;
};

export const categorieen: Record<Categorie, string> = {
  date: 'Date',
  vriendschap: 'Vriendschap',
  activiteit: 'Sport & activiteit',
  anders: 'Iets anders',
};

export const oproepen: Oproep[] = [
  {
    id: 'v3',
    categorie: 'vriendschap',
    titel: 'Wie kijkt de F1 met mij?',
    tekst:
      'Mijn vrienden snappen niks van undercuts en DRS. Ik zoek iemand om op zondag de race mee te kijken, met snacks en veel te sterke meningen.',
    geplaatst: '2026-12-13',
    voorbeeld: true,
  },
  {
    id: 'v2',
    categorie: 'date',
    titel: 'Wandelliefhebber zoekt vrouw (25–35)',
    tekst:
      'Ik ben het gelukkigst op een lange wandeling met een thermoskan koffie. Ik zoek een vrouw tussen de 25 en 35 die daar ook van houdt, en daarna best nog een drankje wil doen.',
    geplaatst: '2026-12-13',
    voorbeeld: true,
  },
  {
    id: 'v1',
    categorie: 'activiteit',
    titel: 'Tennismaatje gezocht voor woensdag',
    tekst:
      'Ik speel al een paar jaar en zoek iemand om op woensdagavond een balletje mee te slaan. Niveau maakt niet zoveel uit, gezelligheid wel.',
    geplaatst: '2026-12-13',
    voorbeeld: true,
  },
];

export const replyUrl = (base: string, o: Oproep) =>
  `${base}?oproep=${encodeURIComponent(o.id)}&titel=${encodeURIComponent(o.titel)}`;
