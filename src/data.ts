import { FlavourVariant, Milestone } from './types';

export const FLAVOURS: FlavourVariant[] = [
  {
    id: 'original',
    name: 'Original Taste',
    tagline: 'Real Magic in Every Sip',
    description: 'The legendary taste that started it all in 1886. Perfectly balanced, icy cold, and packed with effervescent bubbles that ignite your senses and bring people together.',
    accentColor: 'bg-coke-red text-white',
    glowColor: 'rgba(230, 28, 36, 0.5)',
    textColor: 'text-coke-red',
    bgColor: 'from-coke-red/20 to-coke-black',
    nutrition: {
      calories: '140 kcal',
      sugar: '39g',
      sodium: '45mg'
    },
    funFact: 'The iconic contour bottle shape was inspired by the curves of a cocoa pod, designed to be identified in total darkness!'
  },
  {
    id: 'zero',
    name: 'Zero Sugar',
    tagline: 'Zero Sugar, Pure Sensation',
    description: 'Legendary Coca-Cola taste with absolutely zero sugar and zero calories. Crafted for those who refuse to compromise on flavour, delivering a crisp, refreshing, guilt-free surge.',
    accentColor: 'bg-neutral-950 text-white border border-coke-red/40',
    glowColor: 'rgba(13, 2, 3, 0.8)',
    textColor: 'text-neutral-400',
    bgColor: 'from-neutral-900/40 to-coke-black',
    nutrition: {
      calories: '0 kcal',
      sugar: '0g',
      sodium: '40mg'
    },
    funFact: 'Coca-Cola Zero Sugar uses a state-of-the-art blend of sweeteners that replicates the classic flavor profile closer than ever.'
  },
  {
    id: 'diet',
    name: 'Diet Coke',
    tagline: 'Light, Crisp, & Unapologetic',
    description: 'A lighter, highly carbonated, sparkling taste sensation. Perfect for a refreshing midday lift, Diet Coke features a distinctive flavor profile that is beautifully crisp and entirely calorie-free.',
    accentColor: 'bg-zinc-300 text-neutral-900',
    glowColor: 'rgba(212, 212, 216, 0.4)',
    textColor: 'text-zinc-400',
    bgColor: 'from-zinc-400/10 to-coke-black',
    nutrition: {
      calories: '0 kcal',
      sugar: '0g',
      sodium: '35mg'
    },
    funFact: 'Diet Coke has its own unique formula and taste profile; it is not simply a sugar-free version of Coca-Cola Original!'
  },
  {
    id: 'cherry',
    name: 'Cherry Coke',
    tagline: 'A Wild, Sweet Kick',
    description: 'Our classic sparkling beverage infused with a luscious, natural cherry flavor payoff. Bold, sassy, and incredibly thirst-quenching with a deliciously sweet, fruity finish.',
    accentColor: 'bg-red-800 text-white',
    glowColor: 'rgba(153, 11, 17, 0.5)',
    textColor: 'text-red-400',
    bgColor: 'from-red-950/30 to-coke-black',
    nutrition: {
      calories: '150 kcal',
      sugar: '42g',
      sodium: '45mg'
    },
    funFact: 'Coca-Cola Cherry was officially introduced in 1985 after consumers had spent decades adding cherry syrup to fountain Cokes.'
  },
  {
    id: 'vanilla',
    name: 'Vanilla Coke',
    tagline: 'Incredibly Smooth Refreshment',
    description: 'The familiar rich bite of Coca-Cola rounded off with a smooth, warm finish of natural vanilla. Cozy, luxurious, and unbelievably smooth, making every sip feel like a premium soda fountain treat.',
    accentColor: 'bg-amber-100 text-yellow-950 border border-amber-300/30',
    glowColor: 'rgba(244, 196, 48, 0.3)',
    textColor: 'text-amber-200',
    bgColor: 'from-amber-500/10 to-coke-black',
    nutrition: {
      calories: '150 kcal',
      sugar: '41g',
      sodium: '40mg'
    },
    funFact: 'Vanilla Coke has a dedicated cult following and is loved by baristas and soda-mixologists for creating custom float recipes.'
  }
];

export const MILESTONES: Milestone[] = [
  {
    year: '1886',
    title: 'The First Ever Sip',
    description: 'Dr. John S. Pemberton concocts a unique caramel-colored syrup in Atlanta, Georgia. Mixed with carbonated water, the legendary refreshment is born.'
  },
  {
    year: '1915',
    title: 'The Contour Bottle',
    description: 'To battle imitators, the famous glass contour bottle is patented. Its design brief: "so distinctive it can be recognized by touch alone in the dark."'
  },
  {
    year: '1971',
    title: 'I\'d Like to Buy the World a Coke',
    description: 'A simple ad on an Italian hilltop becomes a global cultural anthem, showing young people from around the world singing in perfect, peaceful harmony.'
  },
  {
    year: '1985',
    title: 'Out of This World',
    description: 'Coca-Cola becomes the first soft drink consumed in space! Astronauts aboard the Space Shuttle Challenger test a specially engineered "space can".'
  },
  {
    year: '2005',
    title: 'The Zero Sugar Era',
    description: 'Coca-Cola Zero is launched globally. It offers the full, bold taste profile of the original Coke formula, but with absolute zero sugar and calories.'
  },
  {
    year: '2026',
    title: 'Digital Refreshment',
    description: 'Entering a new era of digital creativity, merging stunning cinematic video technologies and real-time physical-simulation graphics to elevate brand joy.'
  }
];
