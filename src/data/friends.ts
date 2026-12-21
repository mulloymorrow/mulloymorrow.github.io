/**
 * Friends, companies, and people worth following, shown on /friends/.
 * To add someone, add an object to this array. Every detail and link should come
 * from the person's own site or profile; don't fill in anything unverified.
 * Photos are saved under public/friends/ (downloaded from the person's own site).
 */
/** Which side of Mulloy's heart-centered vs. cerebral, industrial-engineering tension a story leans toward. */
export type FriendCamp = 'engineering' | 'heart';

/** Editorial labels for each camp, shown as a small eyebrow on each spread and in the masthead legend. */
export const campLabels: Record<FriendCamp, string> = {
  engineering: 'Cerebral · Industrial Engineering',
  heart: 'Heart-Centered',
};

export interface FriendLink {
  label: string;
  url: string;
}

export interface FriendPhoto {
  /** Path under public/, e.g. "/friends/demian-reidel.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for cropping, e.g. "50% 30%". */
  position?: string;
  /** Where the photo came from, shown as a small credit line. */
  credit: string;
}

export interface Friend {
  /** Person or company name shown as the story heading. */
  name: string;
  /** The side of the tension this person speaks to: 'engineering' or 'heart'. */
  camp: FriendCamp;
  /** Short role or description line above the name. */
  role: string;
  /** One or two sentences on who they are and what they're building. */
  summary: string;
  /** Their main website. */
  website: FriendLink;
  /** Optional latest work worth a look. */
  latest?: { text: string; link?: FriendLink };
  /** Public social profiles linked from their own site. */
  socials: FriendLink[];
  /** Editorial photo from their own site. */
  photo?: FriendPhoto;
}

export const friends: Friend[] = [
  {
    name: 'Demian Reidel',
    camp: 'engineering',
    role: 'Physicist, economist · Founder and CEO of Siderian',
    summary:
      'Demian co-founded a hedge fund that grew past $3 billion, was deputy governor of Argentina\'s central bank, and led the President\'s advisors and the country\'s nuclear operator. He is now founder and CEO of Siderian.',
    website: { label: 'demianreidel.com', url: 'https://demianreidel.com/en/' },
    latest: {
      text: 'Siderian, building the future of the nuclear industry, and "Minimum Viable Scale", an October 2026 working paper written with Javier Milei.',
      link: { label: 'Visit Siderian', url: 'https://siderian.energy/' },
    },
    socials: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/demianreidel/' },
      { label: 'X', url: 'https://x.com/dreidel1' },
    ],
    photo: {
      src: '/friends/demian-reidel.webp',
      alt: 'Portrait of Demian Reidel smiling, wearing a dark jacket over an open white shirt, against a light stone wall',
      width: 757,
      height: 953,
      position: '50% 20%',
      credit: 'Photo: World Economic Forum',
    },
  },
  {
    name: 'Cetadora',
    camp: 'heart',
    role: 'Design studio · Founded by Shayla',
    summary:
      'Cetadora is Shayla\'s full-service design studio for branding, data visualization, merchandise, and 1:1 mentorship, created to uplift communities, researchers, non-profits, creators, healers, and businesses working towards a more harmonic Earth.',
    website: { label: 'cetadora.com', url: 'https://www.cetadora.com/' },
    latest: {
      text: 'Quantum Leap Lookbook Template + Free Wallpaper: a 40-page editable Canva template by Shayla, built to feel and look like a lookbook for your future.',
      link: { label: 'See the template', url: 'https://stan.store/cetadora/p/quantum-leap-template' },
    },
    socials: [
      { label: 'Instagram', url: 'https://www.instagram.com/cetadora' },
      { label: 'LinkedIn (Shayla)', url: 'https://www.linkedin.com/in/shaylaauld/' },
    ],
    photo: {
      src: '/friends/cetadora.webp',
      alt: 'Shayla Auld, founder of Cetadora, seated and smiling in a white T-shirt printed "The Year of Me / The End of The Hustle"',
      width: 1200,
      height: 1800,
      position: '50% 25%',
      credit: 'Photo: cetadora.com',
    },
  },
];
