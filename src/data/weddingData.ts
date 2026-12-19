export type Lang = 'en' | 'fr';

export interface ProgramItem {
  number: number;
  time: string;
  title: { en: string; fr: string };
  officiant?: string;
  highlight?: boolean;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: { en: string; fr: string };
  subtitle: { en: string; fr: string };
  description: { en: string; fr: string };
  location: string;
  badge: { en: string; fr: string };
  highlight?: boolean;
}

export interface StoryMilestone {
  id: string;
  year: string;
  flightLeg: string;
  title: { en: string; fr: string };
  subtitle: { en: string; fr: string };
  description: { en: string; fr: string };
  image: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: 'engagement' | 'traditional' | 'details' | 'venue';
  caption: { en: string; fr: string };
  aspect: 'tall' | 'wide' | 'square';
}

export interface CrewMember {
  id: string;
  name: string;
  role: { en: string; fr: string };
  side: 'groom' | 'bride';
  note: { en: string; fr: string };
  initials: string;
  accent: 'emerald' | 'blush' | 'beige';
}

export interface GiftOption {
  id: string;
  title: { en: string; fr: string };
  subtitle: { en: string; fr: string };
  suggestedAmount: string;
  description: { en: string; fr: string };
  icon: 'plane' | 'home' | 'utensils' | 'heart';
}

export interface FaqItem {
  id: string;
  question: { en: string; fr: string };
  answer: { en: string; fr: string };
}

export interface WishEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  timestamp: string;
  likes: number;
}

export const WEDDING_INFO = {
  groom: 'Nfor Carlton',
  bride: 'Nwenjoh Sylvia',
  monogram: 'C & S',
  brandName: 'CalVia',
  hashtag: '#CalVia2026',
  domain: 'calvia.cm',
  flightNumber: 'CV-1926',
  cabinClass: 'LOVE CLASS',
  families: {
    en: 'The Mbunwe and Nwenjoh Families',
    fr: 'Les Familles Mbunwe et Nwenjoh',
  },
  // Saturday, 19 December 2026 at 2:30 PM WAT (Cameroon, UTC+1)
  weddingDateISO: '2026-12-19T14:30:00+01:00',
  dateDisplay: {
    en: 'Saturday, 19 December 2026',
    fr: 'Samedi 19 Décembre 2026',
  },
  shortDate: '19 DEC 2026',
  solemnisationTime: '2:30 PM',
  receptionTime: '6:00 PM',
  venue: {
    name: 'Château Beka Hoséré (Oasis Hotel)',
    city: 'Ngaoundéré',
    country: 'Cameroon',
    airportCode: 'NGE',
    address: 'Château Beka Hoséré (Oasis Hotel), Ngaoundéré, Adamawa Region, Cameroon',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chateau+Beka+Hosere+Oasis+Hotel+Ngaoundere+Cameroon',
  },
  contacts: [
    {
      label: { en: 'Wedding Desk 1', fr: 'Protocole & Accueil 1' },
      phoneDisplay: '+237 670 741 078',
      phoneRaw: '237670741078',
    },
    {
      label: { en: 'Wedding Desk 2', fr: 'Protocole & Accueil 2' },
      phoneDisplay: '+237 696 987 483',
      phoneRaw: '237696987483',
    },
  ],
  colors: [
    {
      name: { en: 'Emerald Green', fr: 'Vert Émeraude' },
      hex: '#065F46',
      ringHex: '#043D2D',
      vibe: {
        en: 'Regal elegance — deep jewel tones for suits, agbadas, silk gowns & gele.',
        fr: 'Élégance royale — teintes précieuses pour costumes, robes en soie et tenues de gala.',
      },
    },
    {
      name: { en: 'Beige', fr: 'Beige Champagne' },
      hex: '#EBD6BC',
      ringHex: '#C9B193',
      vibe: {
        en: 'Warm champagne & ivory accents for effortless sophistication.',
        fr: 'Champagne chaud et ivoire pour une sophistication lumineuse.',
      },
    },
    {
      name: { en: 'Blush Pink', fr: 'Rose Poudré' },
      hex: '#F4B8C1',
      ringHex: '#DF8E9D',
      vibe: {
        en: 'Soft romantic rose notes bringing warmth and celebration to the evening.',
        fr: 'Douceur romantique apportant chaleur et fraîcheur à la célébration.',
      },
    },
  ],
  // TODO: Replace placeholder mobile money / bank details with the couple's actual accounts
  paymentChannels: [
    {
      provider: 'MTN Mobile Money',
      accountName: 'Nfor Carlton / Nwenjoh Sylvia',
      number: '+237 670 741 078',
      note: 'Reference: #CalVia2026 Gift',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    },
    {
      provider: 'Orange Money',
      accountName: 'Nfor Carlton / Nwenjoh Sylvia',
      number: '+237 696 987 483',
      note: 'Reference: #CalVia2026 Gift',
      badgeColor: 'bg-orange-100 text-orange-900 border-orange-300',
    },
  ],
};

export const HERO_IMAGE = '/images/IMG_4703.JPG.jpeg';
export const VENUE_IMAGE = '/images/venue-chateau.jpg';

// TODO: Update the milestones below once you receive Carlton & Sylvia's real love story details
export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'departure',
    year: 'Chapter I',
    flightLeg: 'BOARDING • FIRST SPARK',
    title: { en: 'When Two Journeys Crossed', fr: 'Quand Deux Chemins Se Croisent' },
    subtitle: { en: 'A conversation that turned into forever', fr: 'Une conversation devenue éternité' },
    description: {
      en: 'Every unforgettable journey begins with a single spark. From the very first warm greeting and effortless laughter, Carlton and Sylvia knew they had found a rare sense of home in each other.',
      fr: 'Chaque voyage inoubliable commence par une étincelle. Dès le premier sourire et les premiers éclats de rire, Carlton et Sylvia ont su qu’ils avaient trouvé leur port d’attache.',
    },
    image: '/images/IMG_4709.JPG.jpeg',
  },
  {
    id: 'cruising',
    year: 'Chapter II',
    flightLeg: 'IN-FLIGHT • GROWING TOGETHER',
    title: { en: 'Grace, Laughter & Shared Dreams', fr: 'Grâce, Rires & Rêves Partagés' },
    subtitle: { en: 'Building a life full of purpose and joy', fr: 'Construire une vie pleine de sens et de joie' },
    description: {
      en: 'Through seasons of ambition, family celebrations, and quiet Sunday afternoons, their love grew deeper—anchored in faith, mutual respect, and endless encouragement for one another.',
      fr: 'Au fil des saisons, des projets et des moments en famille, leur amour s’est affermi—ancré dans la foi, le respect mutuel et un soutien sans faille.',
    },
    image: '/images/IMG_4706.JPG.jpeg',
  },
  {
    id: 'proposal',
    year: 'Chapter III',
    flightLeg: 'CLEARANCE GRANTED • SHE SAID YES',
    title: { en: 'The Question & The Promise', fr: 'La Demande & La Promesse' },
    subtitle: { en: 'Cleared for takeoff into a lifetime together', fr: 'Autorisation de décollage pour la vie' },
    description: {
      en: 'Surrounded by candlelight, blush roses, and heartfelt vows, Carlton asked the easiest question of his life—and Sylvia answered with a joyful, tear-filled "Yes!"',
      fr: 'Entourés de bougies, de roses poudrées et de promesses sincères, Carlton a posé la question d’une vie—et Sylvia a répondu par un joyeux « Oui ! ».',
    },
    image: '/images/IMG_4703.JPG.jpeg',
  },
  {
    id: 'destination',
    year: '19 Dec 2026',
    flightLeg: 'ARRIVAL • NGAOUNDÉRÉ (NGE)',
    title: { en: 'Destination: Love Class Forever', fr: 'Destination : Amour Éternel' },
    subtitle: { en: 'Château Beka Hoséré, Ngaoundéré', fr: 'Château Beka Hoséré, Ngaoundéré' },
    description: {
      en: 'Now the Nwenjoh and Mbunwe families invite you aboard Flight CV-1926 in Ngaoundéré to witness the solemnisation and dance the night away in Emerald Green, Beige & Blush Pink.',
      fr: 'Les familles Nwenjoh et Mbunwe vous invitent à bord du Vol CV-1926 à Ngaoundéré pour célébrer l’union sacrée et danser toute la nuit en Vert Émeraude, Beige et Rose Poudré.',
    },
    image: '/images/IMG_4708.JPG.jpeg',
  },
];

export const PROGRAM_COORDINATORS = {
  names: 'Mr. Ngong Paul & Dr. Tamonkeng Roger',
  label: {
    en: 'Program Coordinators',
    fr: 'Coordinateurs du Programme',
  },
};

export const SOLEMNISATION_PROGRAM: ProgramItem[] = [
  {
    number: 1,
    time: '2:30 – 2:35 PM',
    title: { en: 'Presentation of the Program', fr: 'Présentation du Programme' },
    officiant: 'Mr. Ngong Paul & Dr. Tamonkeng Roger',
  },
  {
    number: 2,
    time: '2:35 – 3:00 PM',
    title: { en: 'Procession', fr: 'Procession' },
  },
  {
    number: 3,
    time: '3:00 PM',
    title: { en: 'Receiving of the Bride', fr: 'Accueil de la Mariée' },
    highlight: true,
  },
  {
    number: 4,
    time: '3:05 – 3:10 PM',
    title: { en: 'Call to Worship', fr: 'Appel à l’Adoration' },
    officiant: 'Rev. Kari Prophet',
  },
  {
    number: 5,
    time: '3:10 – 3:15 PM',
    title: { en: 'Hymns', fr: 'Cantiques' },
    officiant: 'Calvary Praise Team',
  },
  {
    number: 6,
    time: '3:15 – 3:27 PM',
    title: { en: 'Praise and Worship', fr: 'Louange et Adoration' },
    officiant: 'Douala Youth Praise Team',
  },
  {
    number: 7,
    time: '3:27 – 3:37 PM',
    title: { en: 'Prayer Time', fr: 'Temps de Prière' },
    officiant: 'Rev. NDIFON Ephraim',
  },
  {
    number: 8,
    time: '3:37 – 3:40 PM',
    title: { en: 'Welcome Address', fr: 'Mot de Bienvenue' },
    officiant: 'Rev. NDIFON Ephraim (The Host)',
  },
  {
    number: 9,
    time: '3:40 – 3:45 PM',
    title: { en: 'Choir Ministration', fr: 'Prestation de la Chorale' },
    officiant: 'Pentacost Choir of Calvary',
  },
  {
    number: 10,
    time: '3:45 – 3:48 PM',
    title: { en: 'Introduction of the Preacher of the Day', fr: 'Présentation du Prédicateur du Jour' },
    officiant: 'By Rev. NDIFON E.',
  },
  {
    number: 11,
    time: '3:48 – 4:18 PM',
    title: { en: 'Wedding Message', fr: 'Message de Mariage' },
    officiant: 'Rev. Dr. Ngoh Fabian',
    highlight: true,
  },
  {
    number: 12,
    time: '4:18 – 4:25 PM',
    title: { en: 'Church Offerings', fr: 'Offrandes' },
    officiant: 'Calvary Praise Team',
  },
  {
    number: 13,
    time: '4:25 – 4:50 PM',
    title: { en: 'Marriage Solemnization', fr: 'Célébration du Mariage' },
    officiant: 'Rev. Tata Elvis Nfor',
    highlight: true,
  },
  {
    number: 14,
    time: '4:50 – 4:53 PM',
    title: { en: 'Announcements', fr: 'Annonces' },
    officiant: 'Program Coordinators',
  },
  {
    number: 15,
    time: '4:53 – 4:55 PM',
    title: { en: 'Benediction', fr: 'Bénédiction Finale' },
    officiant: 'Preacher of the day',
  },
  {
    number: 16,
    time: '4:55 – 5:00 PM',
    title: { en: 'Recession', fr: 'Sortie du Cortège' },
  },
];

export const SCHEDULE_EVENTS: TimelineEvent[] = [
  {
    id: 'solemnisation',
    time: '2:30 – 5:00 PM',
    title: { en: 'Solemnisation of Holy Matrimony', fr: 'Cérémonie de Bénédiction Nuptiale' },
    subtitle: { en: 'Vows, Rings & Blessings', fr: 'Vœux, Alliances & Bénédictions' },
    description: {
      en: 'Please arrive by 2:00 PM for smooth boarding and seating. Coordinated by Mr. Ngong Paul & Dr. Tamonkeng Roger — see the full 16-part order of service below.',
      fr: 'Merci d’arriver dès 14h00 pour un accueil serein. Coordonné par M. Ngong Paul & Dr. Tamonkeng Roger — voir le programme détaillé ci-dessous.',
    },
    location: 'Château Beka Hoséré (Oasis Hotel), Ngaoundéré',
    badge: { en: 'Official Time', fr: 'Horaire Officiel' },
    highlight: true,
  },
  {
    id: 'cocktail',
    time: '5:00 PM',
    title: { en: 'Love Class Lounge & Portraits', fr: 'Cocktail & Séance Photos' },
    subtitle: { en: 'Refreshments, Mingling & Family Photos', fr: 'Rafraîchissements & Photos de Famille' },
    description: {
      en: 'Enjoy chilled cocktails, hors d’oeuvres, and live acoustic melodies on the terrace while the couple captures timeless portraits with loved ones.',
      fr: 'Profitez de cocktails frais et d’une ambiance musicale pendant que les mariés immortalisent ces instants précieux avec leurs proches.',
    },
    location: 'Garden Terrace • Oasis Hotel',
    badge: { en: 'Lounge', fr: 'Détente' },
  },
  {
    id: 'reception',
    time: '6:00 PM',
    title: { en: 'Grand Wedding Reception', fr: 'Grande Réception de Mariage' },
    subtitle: { en: 'Grand Entrance, Fine Dining & Toasts', fr: 'Entrée Triomphale, Dîner & Toasts' },
    description: {
      en: 'Fasten your seatbelts for an unforgettable evening! Grand royal entrance, gourmet Cameroonian & international banquet, heartfelt speeches, and champagne toasts.',
      fr: 'Attachez vos ceintures pour une soirée mémorable : entrée royale des mariés, festin gastronomique, discours émouvants et coupe de champagne.',
    },
    location: 'Château Beka Hoséré (Oasis Hotel), Ngaoundéré',
    badge: { en: 'Official Time', fr: 'Horaire Officiel' },
    highlight: true,
  },
  {
    id: 'afterparty',
    time: '9:00 PM',
    title: { en: 'First Dance & Celebration Party', fr: 'Ouverture de Bal & Soirée Dansante' },
    subtitle: { en: 'Cake Cutting, Makossa, Afrobeats & Joy', fr: 'Pièce Montée, Makossa, Afrobeats & Joie' },
    description: {
      en: 'Watch Carlton & Sylvia glide onto the dance floor, share the wedding cake, and celebrate late into the highland night with non-stop music and joy!',
      fr: 'Admirez la première danse de Carlton et Sylvia, partagez le gâteau des mariés et célébrez jusqu’au bout de la nuit !',
    },
    location: 'Grand Ballroom • Château Beka Hoséré',
    badge: { en: 'Party', fr: 'Fête' },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'img-4703',
    src: '/images/IMG_4703.JPG.jpeg',
    alt: 'Nfor Carlton and Nwenjoh Sylvia close portrait in black tuxedo and royal blue gown',
    category: 'engagement',
    caption: {
      en: 'Love Class Forever — Showing Off the Ring',
      fr: 'Classe Amour pour Toujours — La Bague au Doigt',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4701',
    src: '/images/IMG_4701.JPG.jpeg',
    alt: 'Nfor Carlton and Nwenjoh Sylvia smiling in tuxedo and royal blue evening gown',
    category: 'engagement',
    caption: {
      en: 'Timeless Elegance — Tuxedo & Royal Blue',
      fr: 'Élégance Intemporelle — Smoking & Bleu Royal',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4702',
    src: '/images/IMG_4702.JPG.jpeg',
    alt: 'Full-length portrait of Nfor Carlton and Nwenjoh Sylvia against warm draped beige backdrop',
    category: 'engagement',
    caption: {
      en: 'Standing Tall Together — #CalVia2026',
      fr: 'Fiers & Unis — #CalVia2026',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4706',
    src: '/images/IMG_4706.JPG.jpeg',
    alt: 'Nfor Carlton and Nwenjoh Sylvia in coordinated royal blue traditional Toghu and Ndop attire',
    category: 'traditional',
    caption: {
      en: 'Rooted in Heritage — Royal Ndop Grace',
      fr: 'Ancrés dans nos Racines — Grâce & Noblesse Ndop',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4704',
    src: '/images/IMG_4704.JPG.jpeg',
    alt: 'Groom seated with traditional staff beside bride in matching royal blue Ndop attire',
    category: 'traditional',
    caption: {
      en: 'Royal Posture — Traditional Splendor',
      fr: 'Allure Royale — Splendeur Traditionnelle',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4705',
    src: '/images/IMG_4705.JPG.jpeg',
    alt: 'Bride standing in front in royal blue Ndop outfit with groom standing proudly behind',
    category: 'traditional',
    caption: {
      en: 'Queen & King — Strength & Grace',
      fr: 'Reine & Roi — Force & Grâce',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4715',
    src: '/images/IMG_4715.JPG.jpeg',
    alt: 'Side by side full-length portrait of the couple in embroidered blue traditional outfits',
    category: 'traditional',
    caption: {
      en: 'Side by Side in Culture & Love',
      fr: 'Côte à Côte dans la Culture & l’Amour',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4707',
    src: '/images/IMG_4707.JPG.jpeg',
    alt: 'Nfor Carlton and Nwenjoh Sylvia in striking black and gold traditional wedding attire',
    category: 'traditional',
    caption: {
      en: 'Golden Glow — Black & Gold Royalty',
      fr: 'Éclat Doré — Royauté Noir & Or',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4708',
    src: '/images/IMG_4708.JPG.jpeg',
    alt: 'Bride seated in regal gold dress as groom stands proudly beside her',
    category: 'traditional',
    caption: {
      en: 'Crown & Heart — Tradition Meets Elegance',
      fr: 'Couronne & Cœur — Tradition & Élégance',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4709',
    src: '/images/IMG_4709.JPG.jpeg',
    alt: 'Couple embracing in white tees and denim smiling eye-to-eye',
    category: 'engagement',
    caption: {
      en: 'Eyes Locked — Simple, Pure Joy',
      fr: 'Regards Complices — Joie Pure',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4710',
    src: '/images/IMG_4710.JPG.jpeg',
    alt: 'Playful studio portrait of couple in white tops and blue jeans',
    category: 'engagement',
    caption: {
      en: 'Best Friends First — Playful Moments',
      fr: 'Meilleurs Amis d’Abord — Complicité',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4711',
    src: '/images/IMG_4711.JPG.jpeg',
    alt: 'Groom seated playfully with bride standing beside him in matching white and denim',
    category: 'engagement',
    caption: {
      en: 'Joy in Every Frame',
      fr: 'La Joie à Chaque Instant',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4712',
    src: '/images/IMG_4712.JPG.jpeg',
    alt: 'Couple holding hands smiling in crisp white shirts and denim jeans',
    category: 'engagement',
    caption: {
      en: 'Hand in Hand Into Forever',
      fr: 'Main dans la Main Vers l’Éternité',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4713',
    src: '/images/IMG_4713.JPG.jpeg',
    alt: 'Couple standing hand in hand gazing lovingly at one another',
    category: 'engagement',
    caption: {
      en: 'Looking Ahead Together',
      fr: 'Tournés Vers l’Avenir Ensemble',
    },
    aspect: 'tall',
  },
  {
    id: 'img-4714',
    src: '/images/IMG_4714.JPG.jpeg',
    alt: 'Monochrome editorial black and white portrait of Nfor Carlton and Nwenjoh Sylvia',
    category: 'engagement',
    caption: {
      en: 'Classic Monochrome — Forever Yours',
      fr: 'Noir & Blanc Classique — Pour la Vie',
    },
    aspect: 'tall',
  },
  {
    id: 'g4',
    src: '/images/gallery-rings.jpg',
    alt: 'Gold wedding rings on emerald velvet and blush roses',
    category: 'details',
    caption: {
      en: 'Two Rings, One Love Class Journey',
      fr: 'Deux Alliances, Un Voyage en Classe Amour',
    },
    aspect: 'square',
  },
  {
    id: 'g6',
    src: '/images/venue-chateau.jpg',
    alt: 'Château Beka Hoséré evening wedding reception decor',
    category: 'venue',
    caption: {
      en: 'Destination Ngaoundéré — Château Beka Hoséré Atmosphere',
      fr: 'Destination Ngaoundéré — Ambiance Château Beka Hoséré',
    },
    aspect: 'wide',
  },
];

// TODO: Replace placeholder bridal party names with the real wedding party members
export const WEDDING_CREW: CrewMember[] = [
  {
    id: 'crew-1',
    name: 'Best Man (TBD)',
    role: { en: 'Co-Pilot • Best Man', fr: 'Copilote • Témoin du Marié' },
    side: 'groom',
    note: {
      en: 'Brother, confidant, and keeper of the rings.',
      fr: 'Frère, confident et gardien des alliances.',
    },
    initials: 'BM',
    accent: 'emerald',
  },
  {
    id: 'crew-2',
    name: 'Maid of Honor (TBD)',
    role: { en: 'Chief Purser • Maid of Honor', fr: 'Cheffe de Cabine • Demoiselle d’Honneur' },
    side: 'bride',
    note: {
      en: 'Best friend, stylist, and Sylvia’s lifelong cheerleader.',
      fr: 'Meilleure amie et soutien inconditionnel de Sylvia.',
    },
    initials: 'MH',
    accent: 'blush',
  },
  {
    id: 'crew-3',
    name: 'Chief Groomsman (TBD)',
    role: { en: 'First Class Crew • Groomsman', fr: 'Équipage • Garçon d’Honneur' },
    side: 'groom',
    note: {
      en: 'Bringing unmatched energy to the reception floor.',
      fr: 'Toujours prêt à enflammer la piste de danse.',
    },
    initials: 'CG',
    accent: 'beige',
  },
  {
    id: 'crew-4',
    name: 'Bridesmaid (TBD)',
    role: { en: 'First Class Crew • Bridesmaid', fr: 'Équipage • Demoiselle d’Honneur' },
    side: 'bride',
    note: {
      en: 'Grace, elegance, and smiles from takeoff to touchdown.',
      fr: 'Grâce, élégance et sourires du décollage à l’atterrissage.',
    },
    initials: 'BR',
    accent: 'blush',
  },
  {
    id: 'crew-5',
    name: 'Innovative Clan Team',
    role: { en: 'VIP Guests • Tech & Family', fr: 'Invités VIP • Famille & Amis' },
    side: 'groom',
    note: {
      en: 'Celebrating our boss and friend on the flight of a lifetime!',
      fr: 'Fiers de célébrer notre patron et ami pour ce grand voyage !',
    },
    initials: 'IC',
    accent: 'emerald',
  },
  {
    id: 'crew-6',
    name: 'Family Protocol Leads',
    role: { en: 'Ground Control • Protocol', fr: 'Contrôle au Sol • Protocole' },
    side: 'bride',
    note: {
      en: 'Ensuring every guest receives a warm Ngaoundéré welcome.',
      fr: 'Aux petits soins pour accueillir chaque invité à Ngaoundéré.',
    },
    initials: 'FP',
    accent: 'beige',
  },
];

export const GIFT_OPTIONS: GiftOption[] = [
  {
    id: 'honeymoon',
    title: { en: 'Love Class Honeymoon Fund', fr: 'Voyage de Noces Classe Amour' },
    subtitle: { en: 'First-Class Getaway', fr: 'Escapade en Première Classe' },
    suggestedAmount: '50,000+ FCFA',
    description: {
      en: 'Help Carlton & Sylvia jet off for a dreamy, sun-soaked honeymoon adventure after the wedding.',
      fr: 'Offrez à Carlton et Sylvia une lune de miel inoubliable après la célébration.',
    },
    icon: 'plane',
  },
  {
    id: 'home',
    title: { en: 'Building Our Dream Home', fr: 'Notre Nid Douillet' },
    subtitle: { en: 'Home Essentials & Decor', fr: 'Maison & Décoration' },
    suggestedAmount: '25,000+ FCFA',
    description: {
      en: 'Contribute towards warm furniture, artwork, and cozy memories in their new home together.',
      fr: 'Participez à l’aménagement chaleureux de leur nouveau foyer.',
    },
    icon: 'home',
  },
  {
    id: 'dining',
    title: { en: 'Romantic Dinners & Experiences', fr: 'Dîners Romantiques & Expériences' },
    subtitle: { en: 'Date Nights for Year One', fr: 'Soirées en Amoureux' },
    suggestedAmount: '15,000+ FCFA',
    description: {
      en: 'Treat the newlyweds to candlelit dinners, weekend escapes, and joyful first-year dates.',
      fr: 'Offrez aux jeunes mariés des dîners aux chandelles et des moments d’évasion.',
    },
    icon: 'utensils',
  },
  {
    id: 'blessing',
    title: { en: 'Open Blessing Envelope', fr: 'Enveloppe Libre de Bénédiction' },
    subtitle: { en: 'Any Amount from the Heart', fr: 'Le Montant de Votre Cœur' },
    suggestedAmount: 'Your Choice',
    description: {
      en: 'Your presence and prayers are the greatest gift. Feel free to sow any loving blessing you wish.',
      fr: 'Votre présence et vos prières sont le plus beau cadeau. Tout geste du cœur est le bienvenu.',
    },
    icon: 'heart',
  },
];

export const INITIAL_WISHES: WishEntry[] = [
  {
    id: 'w1',
    name: 'Innovative Clan',
    relation: 'Colleagues & Friends',
    message:
      'Congratulations Boss & Sylvia! May your Love Class flight be filled with endless laughter, peace, prosperity, and zero turbulence. We cannot wait to celebrate with you in Ngaoundéré!',
    timestamp: 'Just now',
    likes: 18,
  },
  {
    id: 'w2',
    name: 'The Nwenjoh Family',
    relation: 'Bride’s Family',
    message:
      'Watching your love blossom has been our greatest joy. May God continually bless your union and fill your home with grace and abundance.',
    timestamp: '2 hours ago',
    likes: 24,
  },
  {
    id: 'w3',
    name: 'The Mbunwe Family',
    relation: 'Groom’s Family',
    message:
      'Welcome to the family, dear Sylvia! Carlton, you found a true gem. Wishing you both a lifetime of harmony, faith, and sweet memories.',
    timestamp: '5 hours ago',
    likes: 21,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Where exactly is the wedding taking place?',
      fr: 'Où se déroule exactement le mariage ?',
    },
    answer: {
      en: 'Both the Solemnisation (2:30 PM) and the Grand Reception (6:00 PM) will be celebrated at Château Beka Hoséré (Oasis Hotel) in Ngaoundéré, Cameroon.',
      fr: 'La cérémonie de bénédiction (14h30) et la grande réception (18h00) auront lieu au Château Beka Hoséré (Oasis Hotel) à Ngaoundéré, Cameroun.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'What is the official dress code & color palette?',
      fr: 'Quel est le code vestimentaire officiel ?',
    },
    answer: {
      en: 'Formal / Elegant Traditional attire inspired by our wedding colors: Emerald Green, Beige, and Blush Pink. Feel free to style one or blend them with tasteful gold accents!',
      fr: 'Tenue de gala ou tenue traditionnelle élégante aux couleurs du mariage : Vert Émeraude, Beige et Rose Poudré, relevées de touches dorées.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'How do I get my personalized Love Class Boarding Pass?',
      fr: 'Comment obtenir ma carte d’embarquement personnalisée ?',
    },
    answer: {
      en: 'Scroll to the "Boarding Pass" section on this page, enter your name (or group name), and click "Download Boarding Pass" to save your crisp VIP invitation card straight to your phone!',
      fr: 'Rendez-vous dans la section « Boarding Pass », entrez votre nom et cliquez sur « Télécharger » pour enregistrer votre invitation VIP directement sur votre téléphone.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Travel & accommodation tips for guests coming to Ngaoundéré?',
      fr: 'Conseils de voyage et d’hébergement à Ngaoundéré ?',
    },
    answer: {
      en: 'Ngaoundéré is reachable by flight (NGE Airport), Camrail express train from Yaoundé, or road. Rooms are available right at Château Beka Hoséré (Oasis Hotel) and nearby hotels—please call our wedding desk numbers for assistance with bookings and local directives.',
      fr: 'Ngaoundéré est accessible par avion (aéroport NGE), par train Camrail depuis Yaoundé ou par la route. Des chambres sont disponibles directement au Château Beka Hoséré (Oasis Hotel). Contactez nos numéros d’accueil pour toute directive.',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Who should I contact for directions or special directives?',
      fr: 'Qui contacter pour des directives ou renseignements ?',
    },
    answer: {
      en: 'Please reach out via phone call or WhatsApp to +237 670 741 078 or +237 696 987 483. Our welcoming protocol team will be delighted to assist you.',
      fr: 'Contactez-nous par appel ou WhatsApp au +237 670 741 078 ou au +237 696 987 483. Notre équipe protocole sera ravie de vous guider.',
    },
  },
];
