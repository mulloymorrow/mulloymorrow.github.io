/**
 * Friends, companies, and people worth following, shown on /friends/.
 * To add someone, add an object to this array. Every detail and link should come
 * from the person's own site or profile; don't fill in anything unverified.
 */
export interface FriendLink {
  label: string;
  url: string;
}

export interface Friend {
  /** Person or company name shown as the card heading. */
  name: string;
  /** Short role or description line under the name. */
  role: string;
  /** One or two sentences on who they are and what they're building. */
  summary: string;
  /** Their main website. */
  website: FriendLink;
  /** Optional latest work worth a look. */
  latest?: { text: string; link?: FriendLink };
  /** Public social profiles linked from their own site. */
  socials: FriendLink[];
}

export const friends: Friend[] = [
  {
    name: 'Demian Reidel',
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
  },
  {
    name: 'Cetadora',
    role: 'Design studio · Founded by Shayla',
    summary:
      'Cetadora is Shayla\'s full-service design studio for branding, data visualization, merchandise, and 1:1 mentorship, created to uplift communities, researchers, non-profits, creators, healers, and businesses working towards a more harmonic Earth.',
    website: { label: 'cetadora.com', url: 'https://www.cetadora.com/' },
    latest: {
      text: 'The FW26 capsule, including the "Remember Who You Are" Mineral Wash Tee, designed on Vancouver Island.',
      link: { label: 'Shop Cetadora', url: 'https://www.cetadora.com/shop' },
    },
    socials: [
      { label: 'Instagram', url: 'https://www.instagram.com/cetadora' },
      { label: 'LinkedIn (Shayla)', url: 'https://www.linkedin.com/in/shaylaauld/' },
    ],
  },
];
