export const EVENT = {
  title: 'Girls in Tech: InnovateHER 2027',
  shortName: 'InnovateHER 2027',
  subtitle: 'First-Ever Girls in Tech Challenge & Festival',
  tagline: 'Her Ideas. Her Innovation. Her Future.',
  pills: ['Imagine.', 'Innovate.', 'Inspire.'],
  organizer: 'Trajectory Training & Consultancy',
  organizerDesc: 'STEM, Robotics, AI, IoT, Electronics, Sustainable Technology & Educator Training',
  date: '28 January 2027',
  time: '9:00 AM – 4:00 PM',
  duration: 'One day event',
  venue: 'KIET University, North Nazimabad Campus',
  participants: 'Female Students Only',
  contact: '0345-2849452 / 0336-2246010',
  contactPrimary: '03452849452',
};

export const CATEGORIES = [
  { id: 'junior', name: 'Junior Innovators', grades: 'Grades 5–8', ages: 'Ages 10–14' },
  { id: 'senior', name: 'Senior Innovators', grades: 'Grades 9–12 & College', ages: 'Ages 15–18' },
];

/** Filter pills for the "Choose Your Challenge" section — these are the module names. */
export const COMPETITION_CATEGORIES = [
  'All',
  'Robotics: Robo Race',
  'Circuit Design Challenge',
  'Tech Quiz-Jeopardy',
  'AI Creative Poster Challenge',
];

/**
 * Master list of competition modules (4 for InnovateHER 2027).
 * `fee` is the early-bird (discounted) fee that is actually charged; `normalFee` is the
 * struck-through standard fee. `feeMode` decides how the total is calculated:
 *   'per-team'  → flat fee per team (do NOT multiply by team size)
 *   'per-person'→ fee × team size
 *   'team-or-individual' → flat `fee` per team, or `individualFee` per solo participant
 *   'included'  → free / compulsory add-on
 */
export const COMPETITIONS = [
  {
    id: 'robo-race',
    name: 'Robotics: Robo Race',
    chip: 'Robotics',
    fee: 1500,
    normalFee: 2000,
    individualFee: 650,
    feeMode: 'team-or-individual',
    minTeam: 2,
    maxTeam: 3,
    tagline: 'BUILD. PROGRAM. COMPETE.',
    desc: 'Participants will compete in an exciting Robo Race using their own robotic kits. Each participant must bring their personal robotics kit to design, build, and prepare their robot for the race. The challenge will test creativity, technical skills, problem-solving abilities, and an understanding of robotics.',
    importantNote: 'Participants must bring their own robotic kit.',
  },
  {
    id: 'circuit',
    name: 'Circuit Design Challenge',
    chip: 'Electronics',
    fee: 1500,
    normalFee: 2000,
    individualFee: 650,
    feeMode: 'team-or-individual',
    minTeam: 2,
    maxTeam: 3,
    tagline: 'SOLDER & WIRE THE FUTURE.',
    desc: 'Participants will explore basic electronics and hands-on circuit designing using Arduino and basic sensors. They will be given a practical task to connect an Arduino board with different sensors and demonstrate their understanding of electronic circuits.',
    importantNote: 'No materials or equipment are required from participants. Arduino boards, basic sensors, and all necessary components will be provided by the organizers.',
  },
  {
    id: 'geo-quiz',
    name: 'Tech Quiz-Jeopardy',
    chip: 'Compulsory',
    fee: 0,
    normalFee: 0,
    feeMode: 'included',
    minTeam: 1,
    maxTeam: 1,
    selectable: false,
    badge: 'Compulsory for All Registered Teams',
    tagline: 'MANDATORY FOR ALL TEAMS · NO REGISTRATION CHARGES',
    desc: 'The Tech Quiz-Jeopardy is a mandatory activity for every registered team, regardless of the competition category they choose. All participants must take part in this quiz as part of the event. After registration, participants will receive a sample set of questions to help them prepare. The quiz will cover general knowledge and STEM-related topics.',
    importantNote: 'Quiz Challenge is mandatory for all teams participating. No registration charges.',
  },
  {
    id: 'poster',
    name: 'AI Creative Poster Challenge',
    chip: 'AI & Creativity',
    fee: 650,
    normalFee: 1000,
    feeMode: 'per-person',
    minTeam: 1,
    maxTeam: 1,
    tagline: 'IMAGINE YOUR FUTURE THROUGH AI.',
    desc: 'In this challenge, selected participant will design a creative poster showing where she sees herself in the future, in any field of her choice. Whether her interests lie in science, business, arts, healthcare, education, technology, or another field, she should present her ambitions and future goals while creatively integrating technology into her vision.',
    importantNote: 'Participants may use AI tools to create their posters, but they must identify and present the exact prompt used to generate the design. On the final day, selected participants will present and explain their posters, describe their chosen field and future aspirations, and share how technology connects with or supports her vision. Each participant must create and present her own poster.',
  },
];

export const COMPETITION_MAP = Object.fromEntries(COMPETITIONS.map((c) => [c.id, c]));

/** Early-bird discount validity, shown on cards, the summary sidebar and the payment step. */
export const EARLY_BIRD_NOTE = 'Early Bird Discount · Valid till 15 Jan';

/**
 * Resolve the payable fee for a competition + selection.
 * Returns { unit, total, normalTotal } where `unit` is the headline fee
 * (per team / per participant), `total` the payable amount and `normalTotal`
 * the struck-through standard amount.
 */
export function computeFee(comp, { teamType = 'individual', teamSize = 1 } = {}) {
  if (!comp || comp.feeMode === 'included') return { unit: 0, total: 0, normalTotal: 0 };
  const isTeam = teamType === 'team';
  if (comp.feeMode === 'team-or-individual') {
    if (isTeam) {
      const unit = Number(comp.fee) || 0;
      return { unit, total: unit, normalTotal: Number(comp.normalFee ?? comp.fee) || 0 };
    }
    const unit = Number(comp.individualFee ?? comp.fee) || 0;
    return { unit, total: unit, normalTotal: unit };
  }
  if (comp.feeMode === 'per-team') {
    const unit = Number(comp.fee) || 0;
    return { unit, total: unit, normalTotal: Number(comp.normalFee ?? comp.fee) || 0 };
  }
  // per-person
  const size = isTeam ? Math.max(1, Number(teamSize) || 1) : 1;
  const unit = Number(comp.fee) || 0;
  return {
    unit,
    total: unit * size,
    normalTotal: (Number(comp.normalFee ?? comp.fee) || 0) * size,
  };
}

export const AWARDS = [
  { title: 'First Position', desc: 'Top-performing team/participant of each competition.' },
  { title: 'Second Position', desc: 'Runner-up with outstanding execution.' },
  { title: 'Third Position', desc: 'Third place across competition categories.' },
  { title: 'Outstanding Innovation', desc: 'Most novel and impactful idea.' },
  { title: 'Best Creative Idea', desc: 'Exceptional creativity and originality.' },
  { title: 'Special Recognition', desc: 'Judges’ special mention for notable effort.' },
];

export const WORKSHOPS = [
  {
    title: 'Introductory Technology Sessions',
    desc: 'Beginner-friendly sessions covering robotics, AI, IoT and electronics fundamentals.',
  },
  {
    title: 'Inspiring Tech Talks & Interactive Learning Sessions',
    desc: 'Meet inspiring women technology experts, entrepreneurs, and industry professionals who will share their knowledge, experiences, and journeys. Explore emerging technologies like AI, Robotics, IoT, digital innovation, and entrepreneurship. Get inspired, interact with experts, discover future career opportunities, and learn how technology can empower you to become a future innovator and leader in any field.',
  },
  {
    title: 'Live IoT Project Showcase',
    desc: 'Interactive real-world technology demos — see connected devices in action.',
  },
];

export const NAV_LINKS = [
  { href: '/#home', label: 'Home' },
  { href: '/#competitions', label: 'Competition Modules' },
  { href: '/#workshops', label: 'Interactive Learning Sessions' },
  { href: '/#awards', label: 'Awards' },
  { href: '/register', label: 'Register' },
];

export const DEFAULT_SETTINGS = {
  venue: EVENT.venue,
  registrationOpen: true,
  bankDetails: {
    bankName: 'Meezan Bank',
    accountTitle: 'AFROZ YASMEEN',
    accountNumber: '01190109587210',
    iban: 'PK06MEZN0001190109587210',
    easypaisaName: 'Anees Ahmed',
    easypaisa: '03363973066',
  },
  competitions: COMPETITIONS.filter((c) => c.selectable !== false).map((c) => ({
    id: c.id,
    name: c.name,
    fee: c.fee,
    minTeam: c.minTeam,
    maxTeam: c.maxTeam,
  })),
};
