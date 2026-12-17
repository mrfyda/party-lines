/* Party Lines — data
 * 18 scenarios (6 per axis), 3 axes, 9 types.
 *
 * Pole signs, by axis:
 *   econ   : -1 = left,  +1 = right
 *   social : +1 = progressive, -1 = conservative
 *   power  : +1 = authoritarian (more state), -1 = libertarian (less state)
 *
 * Rules for items:
 *   - Scene: 2-3 short sentences, one idea, country-neutral, plain English.
 *   - A and B: same word count, same tone, both defensible.
 *   - A/B pole balance: 3 positive, 3 negative per axis.
 */

const ITEMS = [
  /* ---- Economic: 6 ---- */
  {
    id: 'E1', axis: 'econ',
    scene: 'Your city has too few homes, and the rent goes up each year. The city owns a large piece of empty land near the centre.',
    A: { t: 'The city builds new homes on the land and rents them at low cost.', p: -1 },
    B: { t: 'The city sells the land so private firms can build and rent more homes.', p: +1 }
  },
  {
    id: 'E2', axis: 'econ',
    scene: 'Your country must pick a new tax plan. Schools and hospitals say they need more money next year.',
    A: { t: 'Cut taxes for everyone and spend less on public services.', p: +1 },
    B: { t: 'Raise taxes on the people who have the most money.', p: -1 }
  },
  {
    id: 'E3', axis: 'econ',
    scene: 'A friend needs an operation for a health problem. The cost is high, and she cannot pay it alone.',
    A: { t: 'The country pays for all health care with taxes.', p: -1 },
    B: { t: 'Each person pays for health care as they choose.', p: +1 }
  },
  {
    id: 'E4', axis: 'econ',
    scene: 'New AI tools can now do the work of many office clerks. Some firms say they will need fewer staff next year.',
    A: { t: 'Cut taxes and rules so firms can make many more new jobs.', p: +1 },
    B: { t: 'The state must make firms retrain every clerk that an AI replaces.', p: -1 }
  },
  {
    id: 'E5', axis: 'econ',
    scene: 'Many people work full time and still live in poverty. Your country can raise the minimum wage.',
    A: { t: 'Raise the minimum wage by a large amount this year.', p: -1 },
    B: { t: 'Leave pay to the market and cut taxes on firms.', p: +1 }
  },
  {
    id: 'E6', axis: 'econ',
    scene: 'A foreign company sells steel in your country for a low price. Local steel mills say they may close.',
    A: { t: 'Keep trade open and let the local mills compete and adapt.', p: +1 },
    B: { t: 'Put a tax on the foreign steel to protect local jobs.', p: -1 }
  },

  /* ---- Social / cultural: 6 ---- */
  {
    id: 'S1', axis: 'social',
    scene: 'Many people want to move to your country for work. Firms say they need more workers, and some towns say they have too little housing.',
    A: { t: 'Let them come and give them a way to stay.', p: +1 },
    B: { t: 'Let only a few come and make the rules tighter.', p: -1 }
  },
  {
    id: 'S2', axis: 'social',
    scene: 'Two men in your town want to marry each other. They ask the town office for a marriage license.',
    A: { t: 'Marriage should stay as it is: one man, one woman.', p: -1 },
    B: { t: 'They must have the same right to marry as anyone.', p: +1 }
  },
  {
    id: 'S3', axis: 'social',
    scene: 'Your town will remove an old statue of a past leader. Some of his acts were cruel, and some people still honor him.',
    A: { t: 'Take the statue down and tell the full story.', p: +1 },
    B: { t: 'Keep the statue up and honor the past leader.', p: -1 }
  },
  {
    id: 'S4', axis: 'social',
    scene: 'A neighbor wears clothes that shock the older people on your street. Your street has a meeting to talk about it.',
    A: { t: 'The street belongs to all. He should fit in.', p: -1 },
    B: { t: 'People should wear what they want. Leave him be.', p: +1 }
  },
  {
    id: 'S5', axis: 'social',
    scene: 'New families move to your town and speak a different language at home. The town office prints all its forms in one language.',
    A: { t: 'Print the forms in both languages to help the new families.', p: +1 },
    B: { t: 'Keep one language and ask new families to learn it fast.', p: -1 }
  },
  {
    id: 'S6', axis: 'social',
    scene: 'A father asks for a year at home with his new baby. The law gives this long leave to mothers only.',
    A: { t: 'Keep the whole long leave only for the mother.', p: -1 },
    B: { t: 'Let parents split the long leave as they choose.', p: +1 }
  },

  /* ---- State power: 6 ---- */
  {
    id: 'A1', axis: 'power',
    scene: 'A crime happens in your town, and people want the police to do more. The police ask for a new rule on street cameras.',
    A: { t: 'Let the police watch every street camera at all times.', p: +1 },
    B: { t: "Let the police watch cameras only with a judge's order.", p: -1 }
  },
  {
    id: 'A2', axis: 'power',
    scene: 'A powerful AI system can now decide who gets a loan. The firms say it is faster and fairer than a person.',
    A: { t: 'Leave AI to the firms and the people who build it.', p: -1 },
    B: { t: 'The state must check and limit what the AI can do.', p: +1 }
  },
  {
    id: 'A3', axis: 'power',
    scene: 'Your country could make every adult carry an ID card. The police say it helps them find people fast; others say it treats all adults like suspects.',
    A: { t: 'Make all adults carry a state ID card with them.', p: +1 },
    B: { t: 'Let people live and travel without a state ID card.', p: -1 }
  },
  {
    id: 'A4', axis: 'power',
    scene: 'A nearby country is at war and asks your country for soldiers. Your leaders say the war could spread to your border.',
    A: { t: 'Keep our soldiers home and send only food and tools.', p: -1 },
    B: { t: 'Send our soldiers to help our allies in that war.', p: +1 }
  },
  {
    id: 'A5', axis: 'power',
    scene: 'A group wants to hold a large protest on the main street. The police say the crowd may get out of hand.',
    A: { t: 'Let the police ban the protest if they expect any trouble.', p: +1 },
    B: { t: 'Let the protest go ahead, even if it upsets some people.', p: -1 }
  },
  {
    id: 'A6', axis: 'power',
    scene: 'A web site prints lies about a person in your town. The lies spread fast, and the person asks for help.',
    A: { t: 'Keep the law out; let the person sue the site.', p: -1 },
    B: { t: 'The law must make the site delete the lies fast.', p: +1 }
  }
];

const ITEM_BY_ID = Object.fromEntries(ITEMS.map(it => [it.id, it]));

/* The 9 regions on the map.
 * x = economic (-100 left .. +100 right)
 * y = social   (+100 progressive .. -100 conservative)
 * type + power score (blob size). */
const TYPES = {
  reformer: {
    name: 'The Reformer',
    sub: 'Economic left · Socially progressive',
    color: '#2E7D7A', tint: '#D9EBE7',
    desc: 'You want more shared wealth and fewer old rules. You think a strong public purse helps people live as they choose.'
  },
  moderniser: {
    name: 'The Moderniser',
    sub: 'Economic right · Socially progressive',
    color: '#C08B26', tint: '#F3E6C6',
    desc: 'You trust markets to make money and people to run their own lives. You want new ideas to win and old customs to move aside.'
  },
  villageWorker: {
    name: 'The Village Worker',
    sub: 'Economic left · Socially conservative',
    color: '#BF5145', tint: '#F3DAD4',
    desc: 'You want shared money and strong roots. You think the state should help working people and guard the ways of the town.'
  },
  steward: {
    name: 'The Steward',
    sub: 'Economic right · Socially conservative',
    color: '#6F5A9B', tint: '#E3DDF1',
    desc: 'You trust private effort and old customs. You think families should keep what they build, and the town should keep its ways.'
  },
  leveler: {
    name: 'The Leveler',
    sub: 'Economic left · Socially balanced',
    color: '#4C9A95', tint: '#DBEDEB',
    desc: 'Your focus is money and power in the market. On culture your view is calm: you do not want either side to rule.'
  },
  merchant: {
    name: 'The Merchant',
    sub: 'Economic right · Socially balanced',
    color: '#D3A23F', tint: '#F5E8C5',
    desc: 'Your focus is the market: low tax, free trade, a light touch. On social questions you stay in the middle.'
  },
  pioneer: {
    name: 'The Pioneer',
    sub: 'Socially progressive · Economic centre',
    color: '#6E9A63', tint: '#E0EBDB',
    desc: 'Your focus is culture: open minds, new rights, new ideas. On money you take each case as it comes.'
  },
  keeper: {
    name: 'The Keeper',
    sub: 'Socially conservative · Economic centre',
    color: '#A96B7E', tint: '#EEDBE0',
    desc: 'Your focus is culture: family, customs and continuity. On money you take each case as it comes.'
  },
  balancer: {
    name: 'The Balancer',
    sub: 'Economic centre · Socially balanced',
    color: '#8C8677', tint: '#E7E2D5',
    desc: 'You do not join a camp. You weigh each case on its own and take the side that works.'
  }
};

const POWER_TEXT = {
  '-100': 'You want a small state. You trust people and local groups more than the government.',
  '-67':  'You want a lean state. It should do much less than it does now.',
  '-33':  'You want a modest state. It should do a little less than it does now.',
  '0':    'You want a balanced state. It does its part and no more.',
  '33':   'You want a somewhat stronger state. It should do a little more to steer the country.',
  '67':   'You want a stronger state. It should do more to steer the country.',
  '100':  'You want a strong state. You trust it to lead and keep order.'
};

const WORD = {
  econ: {
    '-100': 'Far left', '-67': 'Strongly left', '-33': 'Leaning left', '0': 'Balanced',
    '33': 'Leaning right', '67': 'Strongly right', '100': 'Far right'
  },
  social: {
    '100': 'Very progressive', '67': 'Strongly progressive', '33': 'Leaning progressive', '0': 'Balanced',
    '-33': 'Leaning conservative', '-67': 'Strongly conservative', '-100': 'Very conservative'
  },
  power: {
    '100': 'Much more state', '67': 'More state', '33': 'Leaning to more state', '0': 'Balanced',
    '-33': 'Leaning to less state', '-67': 'Less state', '-100': 'Much less state'
  }
};
