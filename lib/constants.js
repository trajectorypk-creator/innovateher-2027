export const EVENT = {
  title: 'Girls in Tech: InnovateHER 2027',
  shortName: 'InnovateHER 2027',
  subtitle: 'First-Ever Girls in Tech Challenge & Festival',
  tagline: 'Her Ideas. Her Innovation. Her Future.',
  pills: ['Imagine.', 'Innovate.', 'Inspire.'],
  organizer: 'Trajectory Training & Consultancy',
  organizerDesc: 'STEM, Robotics, AI, IoT, Electronics & Educator Training',
  date: '30 January 2027',
  time: '9:00 AM – 4:00 PM',
  duration: 'One-day event',
  venue: 'To Be Announced',
  participants: 'Female Students Only',
  contact: '03362246010',
};

export const CATEGORIES = [
  { id: 'junior', name: 'Junior Innovators', grades: 'Grades 5–8', ages: 'Ages 10–14' },
  { id: 'senior', name: 'Senior Innovators', grades: 'Grades 9–12, College & University', ages: 'Ages 14–22' },
];

export const COMPETITION_CATEGORIES = [
  'All',
  'Hardware & Robotics',
  'AI & Creativity',
  'Quiz & Strategy',
  'Sustainability',
];

/** Master list of competitions. Fees/team sizes here are the defaults; live values come from Settings. */
export const COMPETITIONS = [
  {
    id: 'robotics',
    name: 'Robotics Challenge',
    category: 'Hardware & Robotics',
    fee: 1500,
    minTeam: 1,
    maxTeam: 3,
    tagline: 'Build. Program. Compete.',
    desc: 'Hands-on robotics operation & problem-solving tasks.',
    details: [
      'Assemble and drive a robot through an obstacle/arena course.',
      'Diagnose faults and apply quick engineering fixes under time limits.',
      'Judged on control, precision, teamwork and problem-solving.',
    ],
  },
  {
    id: 'circuit',
    name: 'Circuit Design Innovation',
    category: 'Hardware & Robotics',
    fee: 1200,
    minTeam: 1,
    maxTeam: 2,
    tagline: 'Solder the future.',
    desc: 'Electronic components, circuit connections & creative circuit design.',
    details: [
      'Work with resistors, capacitors, sensors and breadboard/PCB builds.',
      'Design a working circuit that solves a stated real-world problem.',
      'Judged on correctness, creativity and neatness of the design.',
    ],
  },
  {
    id: 'quiz',
    name: 'Jeopardy-Style Tech Quiz',
    category: 'Quiz & Strategy',
    fee: 800,
    minTeam: 1,
    maxTeam: 2,
    tagline: 'Buzz in and win.',
    desc: 'Interactive game-show quiz on AI, Robotics, IoT, CS & emerging tech.',
    details: [
      'Fast-paced game-show format with rapid-fire buzzer rounds.',
      'Categories: AI, Robotics, IoT, Computer Science & emerging technology.',
      'Points for accuracy and speed; strategic round selection.',
    ],
  },
  {
    id: 'poster',
    name: 'AI Creative Poster Challenge',
    category: 'AI & Creativity',
    fee: 1000,
    minTeam: 1,
    maxTeam: 1,
    tagline: 'My Future in Technology.',
    desc: 'Digital poster created using AI tools + required AI prompt submission.',
    details: [
      'Theme: “My Future in Technology”.',
      'Submission must include the AI poster AND the exact prompt(s) used.',
      'Judged on concept, originality, message clarity and effective AI usage.',
    ],
  },
  {
    id: 'innovation',
    name: 'Innovation Challenge',
    category: 'AI & Creativity',
    fee: 1500,
    minTeam: 1,
    maxTeam: 4,
    tagline: 'Ideate. Prototype. Pitch.',
    desc: 'Practical tech ideation and prototyping challenge.',
    details: [
      'Identify a real problem and propose a technology-driven solution.',
      'Build a working prototype or detailed concept model.',
      'Present a short pitch to the judging panel.',
    ],
  },
  {
    id: 'sdgs',
    name: 'Sustainable Future & SDGs',
    category: 'Sustainability',
    fee: 1200,
    minTeam: 1,
    maxTeam: 3,
    tagline: 'Tech for the planet.',
    desc: 'Tech-driven solutions addressing UN Sustainable Development Goals.',
    details: [
      'Choose one UN SDG and design a technology-based intervention.',
      'Show measurable impact potential for your community.',
      'Judged on relevance, feasibility, innovation and sustainability.',
    ],
  },
];

export const COMPETITION_MAP = Object.fromEntries(COMPETITIONS.map((c) => [c.id, c]));

export const AWARDS = [
  { title: 'First Position', desc: 'Top-performing team/participant of each competition.' },
  { title: 'Second Position', desc: 'Runner-up with outstanding execution.' },
  { title: 'Third Position', desc: 'Third place across competition categories.' },
  { title: 'Outstanding Innovation', desc: 'Most novel and impactful idea.' },
  { title: 'Best Creative Idea', desc: 'Exceptional creativity and originality.' },
  { title: 'Special Recognition', desc: 'Judges’ special mention for notable effort.' },
  { title: 'Participation Certificates', desc: 'For all registered students.' },
];

export const WORKSHOPS = [
  {
    title: 'Introductory Technology Sessions',
    desc: 'Beginner-friendly sessions covering robotics, AI, IoT and electronics fundamentals.',
  },
  {
    title: 'Guest Speakers',
    desc: 'Inspiring talks by women leaders and professionals working in technology.',
  },
  {
    title: 'Live IoT Project Showcase',
    desc: 'Interactive real-world technology demos — see connected devices in action.',
  },
];

export const NAV_LINKS = [
  { href: '/#home', label: 'Home' },
  { href: '/#competitions', label: 'Competitions' },
  { href: '/#workshops', label: 'Workshops' },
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
  competitions: COMPETITIONS.map((c) => ({
    id: c.id,
    name: c.name,
    fee: c.fee,
    minTeam: c.minTeam,
    maxTeam: c.maxTeam,
  })),
};
