// Oproepen that are shown on /oproepen.
//
// New oproepen come in through the Tally form "Plaats een oproep" or via DM.
// Read them first, then add them here. Put the newest at the top.
// - id: a unique number, used in the "Reageer" link so you know which oproep it is about
// - naam / leeftijd: only if the person said it may be shown
// - voorbeeld: true shows a "Voorbeeld" label and no reply button.
//   Remove the examples once real oproepen are online.

export type Oproep = {
  id: string;
  titel: string;
  tekst: string;
  naam?: string;
  leeftijd?: number;
  geplaatst: string; // 'YYYY-MM-DD'
  voorbeeld?: boolean;
};

export const oproepen: Oproep[] = [
  {
    id: 'v4',
    titel: 'Foodie zoekt een date',
    tekst:
      'Ik sta graag in de keuken, maar uit eten gaan vind ik nog leuker. Ik zoek een man tussen de 27 en 35 voor een eerste date: een goed glas wijn, lekker eten en een gesprek dat vanzelf gaat. Bonuspunten als je om jezelf kunt lachen.',
    geplaatst: '2026-12-14',
    voorbeeld: true,
  },
  {
    id: 'v3',
    titel: 'Wie kijkt de F1 met mij?',
    tekst:
      'Mijn vrienden snappen niks van undercuts en DRS. Ik zoek iemand om op zondag de race mee te kijken, met snacks en veel te sterke meningen.',
    geplaatst: '2026-12-13',
    voorbeeld: true,
  },
  {
    id: 'v2',
    titel: 'Wandelliefhebber zoekt wandelmaatje (en wie weet meer)',
    tekst:
      'Ik ben het gelukkigst op een lange wandeling met een thermoskan koffie. Ik zoek een vrouw tussen de 25 en 35 die daar ook van houdt. Vooral op zoek naar vriendschap, maar als het meer wordt, sta ik daar zeker voor open.',
    geplaatst: '2026-12-13',
    voorbeeld: true,
  },
  {
    id: 'v1',
    titel: 'Tennismaatje gezocht voor woensdag',
    tekst:
      'Ik speel al een paar jaar en zoek iemand om op woensdagavond een balletje mee te slaan. Niveau maakt niet zoveel uit, gezelligheid wel.',
    geplaatst: '2026-12-13',
    voorbeeld: true,
  },
];

export const replyUrl = (base: string, o: Oproep) =>
  `${base}?oproep=${encodeURIComponent(o.id)}&titel=${encodeURIComponent(o.titel)}`;
