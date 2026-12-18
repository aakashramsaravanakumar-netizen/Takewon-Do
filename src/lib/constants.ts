export const BELT_RANKS = [
  "White Belt",
  "Yellow Stripe",
  "Yellow Belt",
  "Green Stripe",
  "Green Belt",
  "Blue Stripe",
  "Blue Belt",
  "Red Stripe",
  "Red Belt",
  "Black Stripe",
  "1st Dan Black Belt",
  "2nd Dan Black Belt",
  "3rd Dan Black Belt",
  "4th Dan+ Master",
] as const;

export const TRAINING_TYPES = [
  "Regular Class",
  "Apartment",
  "School",
  "Personal",
] as const;

export const DISCIPLINE_NAMES = [
  "Martial Arts",
  "Stick Fighting",
  "Self Defense",
  "Sword Fighting",
  "Nunchaku Techniques",
  "Yoga",
] as const;

export const COMPETITION_LEVELS = [
  "Seminars",
  "District Level",
  "State Level",
  "South Zone",
  "National Level",
  "International Level",
] as const;

export const EVENT_CATEGORIES = [
  "Sparring",
  "Patterns",
  "Stick Fighting",
  "Sword/Nunchaku",
  "Special Technique",
  "Power Breaking",
] as const;

export const WEIGHT_AGE_GROUPS = [
  "Sub-Junior (Under 12)",
  "Cadet (12-14 Years)",
  "Junior (15-17 Years)",
  "Senior Light (18+ / -63kg)",
  "Senior Middle (18+ / -78kg)",
  "Senior Heavy (18+ / +78kg)",
  "Veteran (35+ Years)",
] as const;

export interface DisciplineDetail {
  id: string;
  title: string;
  korean: string;
  tagline: string;
  summary: string;
  highlights: string[];
  level: string;
  accent: "teal" | "crimson" | "gold";
}

export const DISCIPLINES: DisciplineDetail[] = [
  {
    id: "martial-arts",
    title: "Martial Arts",
    korean: "태권도 무술",
    tagline: "Traditional ITF Taekwon-Do & Scientific Foot-Fist Technique",
    summary:
      "Master authentic International Taekwon-Do Federation fundamentals: Tul (patterns), Matsogi (sparring), power breaking, and Sine-Wave mechanics taught by certified Black Belt instructors.",
    highlights: [
      "ITF Patterns (Chon-Ji through Tong-Il)",
      "Semi-contact & Tournament Sparring",
      "Sine-Wave Power Generation & Balance",
      "Structured Belt Grading Pathway",
    ],
    level: "All Ages & Belts",
    accent: "teal",
  },
  {
    id: "stick-fighting",
    title: "Stick Fighting",
    korean: "봉술 무예",
    tagline: "Precision Escrima & Single/Double Stick Combat Drills",
    summary:
      "Develop lightning-fast wrist control, footwork angles, and defensive parries through structured single- and double-stick drills engineered for timing, distance control, and tactical awareness.",
    highlights: [
      "12 Angles of Attack & Counter-Strikes",
      "Flow Drills & Disarming Mechanics",
      "Ambidextrous Coordination",
      "Tournament Point-Sparring Readiness",
    ],
    level: "Beginner to Advanced",
    accent: "crimson",
  },
  {
    id: "self-defense",
    title: "Self Defense",
    korean: "호신술",
    tagline: "Real-World Situational Awareness & Close-Range Protection",
    summary:
      "Practical self-defence designed for students, working professionals, women, and seniors. Learn verbal de-escalation, assertive body language, grip releases, and high-percentage defensive escapes.",
    highlights: [
      "Threat Recognition & Body Language",
      "Wrist, Collar & Bear-Hug Escapes",
      "Close-Quarters Strike & Leverage",
      "Confidence Under Adrenaline",
    ],
    level: "No Prior Experience Needed",
    accent: "teal",
  },
  {
    id: "sword-fighting",
    title: "Sword Fighting",
    korean: "검술 수련",
    tagline: "Classical Bladed Form, Posture & Disciplined Precision",
    summary:
      "Cultivate razor-sharp focus, posture, and fluid geometry through traditional wooden and practice-sword forms. Emphasizes breath control, clean cutting lines, and ceremonial discipline.",
    highlights: [
      "Basic Cuts, Guards & Footwork",
      "Choreographed Sword Patterns",
      "Spatial Awareness & Timing",
      "Ceremonial & Championship Forms",
    ],
    level: "Intermediate & Youth+",
    accent: "gold",
  },
  {
    id: "nunchaku-techniques",
    title: "Nunchaku Techniques",
    korean: "쌍절곤",
    tagline: "Dynamic Rhythm, Speed Control & Freestyle Weapon Mastery",
    summary:
      "Build extraordinary hand-eye coordination, reflex speed, and focus with progressive Nunchaku training—moving from safe foam drills to synchronized twin-weapon competition routines.",
    highlights: [
      "Safe Grip Transitions & Strikes",
      "Figure-Eight Flow & Aerial Catches",
      "Double-Nunchaku Synchronization",
      "Stage & Championship Demonstrations",
    ],
    level: "All Skill Levels",
    accent: "crimson",
  },
  {
    id: "yoga",
    title: "Yoga",
    korean: "요가 및 호흡",
    tagline: "Flexibility, Breathwork & Athletic Recovery",
    summary:
      "Integrate mindful Hatha and dynamic athletic stretching with pranayama breath control to unlock high-kick mobility, prevent joint strain, and anchor mental calm inside and outside the Dojang.",
    highlights: [
      "Dynamic Hip & Hamstring Mobility",
      "Pranayama Breath & Stress Relief",
      "Core Stability for High Kicks",
      "Post-Training Joint Recovery",
    ],
    level: "All Ages & Fitness Levels",
    accent: "teal",
  },
];

export const LEADERSHIP_PROFILES = [
  {
    name: "Gen. Choi Hong Hi",
    years: "1942 – 2003",
    role: "Founder",
    badge: "Father of Taekwon-Do (Est. 1955)",
    bio: "Founded Taekwon-Do in 1955 in Korea and established the International Taekwon-Do Federation (ITF), uniting scientific biomechanics with moral philosophy: Courtesy, Integrity, Perseverance, Self-Control, and Indomitable Spirit.",
    accent: "gold" as const,
  },
  {
    name: "Grand Master Choi Jung Wha",
    years: "IX Dan Black Belt",
    role: "President, International Taekwon-Do Federation",
    badge: "Global ITF Leadership",
    bio: "Leading the International Taekwon-Do Federation globally and guiding affiliated national bodies—including NTF India (MO#466)—in authentic technical standards and ethical governance.",
    accent: "crimson" as const,
  },
  {
    name: "Millat Anwar",
    years: "Senior Master & President",
    role: "President, National Taekwon-Do Federation",
    badge: "NTF India Leadership",
    bio: "Spearheading the National Taekwon-Do Federation across Karnataka, Tamil Nadu, and India for over three decades—mentoring 35+ active Black Belts and empowering 6,000+ students to excel nationally and internationally.",
    accent: "teal" as const,
  },
];

export const WHY_LEARN_PILLARS = [
  {
    id: "respect",
    title: "Respect",
    subtitle: "Dojang Etiquette & Character",
    description:
      "Respect for those with greater knowledge and experience; building respectful relationships with parents, teachers, and peers.",
    stat: "5 Tenets",
  },
  {
    id: "self-defence",
    title: "Self Defence",
    subtitle: "Confidence Without Aggression",
    description:
      "Coping with physical situations and avoiding confrontation through proper body language, awareness, and disciplined response.",
    stat: "Real-World Ready",
  },
  {
    id: "mental-discipline",
    title: "Mental Discipline",
    subtitle: "Calm Under Pressure",
    description:
      "Managing stress, maintaining focus, and building resilience against peer pressure and anxiety in daily life.",
    stat: "Laser Focus",
  },
  {
    id: "skill",
    title: "It's a Skill",
    subtitle: "No Experience Needed",
    description:
      "Develops hand-eye coordination, endurance, and physical fitness regardless of starting athletic ability or age.",
    stat: "All Levels Welcome",
  },
  {
    id: "academics",
    title: "Better School Grades",
    subtitle: "Focus That Carries Forward",
    description:
      "Improved focus, goal-setting, and self-discipline that positively impact academic performance and future careers.",
    stat: "Proven Habits",
  },
];

export const ANNUAL_EVENTS_TIERS = [
  {
    level: "Seminars",
    frequency: "Quarterly",
    description:
      "Technical masterclasses led by senior Black Belts covering ITF patterns, sine-wave power, weapon choreography, and referee certification.",
    highlight: "ITF Curriculum",
  },
  {
    level: "District Level",
    frequency: "Annual",
    description:
      "Entry-level championship platform for dojo students across Bangalore, Dindigul, and regional centers to earn their first competitive medals.",
    highlight: "Grassroots Talent",
  },
  {
    level: "State Level",
    frequency: "Annual",
    description:
      "Premier inter-district showdown featuring Sparring, Patterns, Stick Fighting, and Nunchaku divisions for belt holders across the state.",
    highlight: "State Ranking",
  },
  {
    level: "South Zone",
    frequency: "Annual",
    description:
      "High-intensity regional championship uniting top martial artists from Karnataka, Tamil Nadu, Kerala, Andhra Pradesh, and Telangana.",
    highlight: "Regional Glory",
  },
  {
    level: "National Level",
    frequency: "Annual",
    description:
      "The flagship National Taekwon-Do Federation Championship crowning Indian national champions and selecting the international squad.",
    highlight: "National Team Trials",
  },
  {
    level: "International Level",
    frequency: "Biennial / Invitational",
    description:
      "Global ITF UK-sanctioned championships where NTF representatives compete on the world stage with pride, discipline, and sportsmanship.",
    highlight: "ITF UK Affiliated",
  },
];

export const NTF_CONTACT = {
  phones: ["+91 80 50 36 8672", "+91 93 84 37 42 72"],
  email: "ntfanwar@gmail.com",
  website: "www.ntforq.in",
  facebook: "/ntfindia1",
  address:
    "#85, Al-Noor Arcade, First Floor, Madurai Road, Begampur, Dindigul - 624002",
  affiliation:
    "Affiliated to International Taekwon-Do Federation UK. MO#466 | Registered under Societies Registration Act 1960, Regn#595",
};
