// Site-wide navigation, socials and redirects.
// Paths are relative to the site base (see composables/useBase.js).
import { editions, ordinal, upcoming } from "./editions.js";
import { sharedArchiveYears } from "./archive/index.js";

export const socials = {
  instagram: { url: "https://www.instagram.com/isyf2027/", handle: "@isyf2027" },
  youtube: { url: "https://www.youtube.com/channel/UCs9CbJcxC2x8OPYiNx5QDTg", handle: "@isyfsg" },
  email: "reach_isyf@hci.edu.sg",
};

// Contact details shown on the home page and the main site's footer.
// No phone or fax: Hwa Chong's general office can't answer ISYF questions.
export const contact = {
  email: "isyf@hci.edu.sg",
  // Goes to the student organising committee
  studentEmail: "reach_isyf@hci.edu.sg",
  address: "661 Bukit Timah Road, Singapore 269734",
};

// The organiser and the sponsor, featured on the home page
export const organisers = [
  {
    name: "Hwa Chong Institution",
    role: "Organised by",
    text: "ISYF is hosted and organised by Hwa Chong Institution’s Students’ Science Research Club (SSRC). Since its inception in 2009, the forum has remained a student-led initiative, reflecting the students’ passion for science, leadership and commitment to fostering scientific exchange.",
    href: "https://www.hci.edu.sg",
    image: "hc_logo.webp",
  },
  {
    name: "Ministry of Education, Singapore",
    role: "Sponsored by",
    text: "The Ministry of Education (MOE) sponsors ISYF and supports the forum each year.",
    href: "https://www.moe.gov.sg",
    image: "moe_logo.webp",
  },
];

export const acknowledgements = [
  { role: "In conjunction with", name: "Global Young Scientists Summit", href: "https://gyss.nrf.gov.sg", image: "gyss_logo.webp" },
  { role: "Supported by", name: "National Research Foundation", href: "https://www.nrf.gov.sg", image: "nrf_logo.webp", scale: 2.1 },
];

// Scale compensates for empty space within each logo file.
export const partners = [
  { name: "NTU Institute of Advanced Studies", href: "https://www.ntu.edu.sg/ias", image: "ntuias_logo.webp", scale: 1.15 },
  { name: "National University of Singapore", href: "https://nus.edu.sg", image: "nus_logo.webp" },
  { name: "Singapore University of Technology and Design", href: "https://sutd.edu.sg", image: "sutd_logo.webp" },
  { name: "Singapore Institute of Technology", href: "https://www.singaporetech.edu.sg/", image: "sit_logo.webp", scale: 0.8 },
  { name: "A*STAR", href: "https://a-star.edu.sg", image: "astar_logo.webp", scale: 1.35 },
  { name: "Science Centre Singapore", href: "https://www.science.edu.sg", image: "scs_logo.webp" },
];

// Photos in the home page carousel, from public/images/home/.
// Keep each about 440px tall (webp) so the home page stays light.
export const homePhotos = {
  edition: 2026,
  photos: [
    { file: "isyf-2026-01.webp", alt: "ISYF 2026 delegates in school blazers at the closing ceremony" },
    { file: "isyf-2026-02.webp", alt: "Delegates at the closing ceremony dinner, under the ISYF 2026 closing ceremony screen" },
    { file: "isyf-2026-03.webp", alt: "Student moderators in dialogue with Nobel laureate Professor Brian Schmidt on stage" },
    { file: "isyf-2026-04.webp", alt: "The Hwa Chong auditorium stage set for the opening, under the theme Curiosity Unlocked" },
    { file: "isyf-2026-05.webp", alt: "A token of appreciation presented on stage" },
    { file: "isyf-2026-06.webp", alt: "Delegates and a teacher in formal dress at the closing dinner" },
    { file: "isyf-2026-07.webp", alt: "Delegates exploring a glowing immersive art gallery" },
    { file: "isyf-2026-08.webp", alt: "A lecture on dark matter in the Hwa Chong auditorium" },
    { file: "isyf-2026-09.webp", alt: "Two student moderators with a Nobel laureate on stage" },
    { file: "isyf-2026-10.webp", alt: "Smiling delegates inside a light installation" },
    { file: "isyf-2026-11.webp", alt: "Student emcees at the podium" },
    { file: "isyf-2026-12.webp", alt: "Delegates silhouetted against rainbow-coloured light" },
    { file: "isyf-2026-13.webp", alt: "Educators at the closing dinner" },
    { file: "isyf-2026-14.webp", alt: "A delegate presenting research" },
    { file: "isyf-2026-15.webp", alt: "Awards presented on stage" },
  ],
};

// Sections of the upcoming edition's site. Until a page exists at
// pages/<year>/<slug>.vue, visiting it redirects to the coming-soon page
// (middleware/redirects.global.js). Once a page is added, mark it `live` so
// the coming-soon page links to it instead of calling it "coming soon".
export const upcomingSections = [
  { slug: "about", label: "About", icon: "info", archived: "2026/about/about_isyf", live: true },
  { slug: "programme", label: "Programme", icon: "event_note", archived: "2026/programme", live: true },
  { slug: "profiles", label: "Profiles", icon: "person", archived: "2026/profiles/speakers", live: true },
  { slug: "profiles/organising-team", label: "Organising Team", icon: "group", archived: "2026/profiles/organising-team", live: true },
  { slug: "faq", label: "FAQ", icon: "help_outline", archived: "2026/faq", live: true },
];

// The forum's three goals, shown on the home page and the upcoming edition's
// About page (the archived 2026 About page keeps its own copy in
// components/goals.vue).
export const goals = [
  {
    title: "Inspire a Passion for Science Among Youth",
    text: "Through personal encounters with Nobel laureates and eminent scientists, students are inspired by their journeys of scientific discovery, igniting curiosity and nurturing a lifelong passion for science.",
  },
  {
    title: "Foster Collaboration and Friendship Among Young Talented Students",
    text: "Through meaningful interactions across cultures and disciplines, students exchange ideas, broaden their perspectives and forge lasting friendships with like-minded peers from around the world.",
  },
  {
    title: "Empower Science Educators",
    text: "Through professional dialogue, knowledge exchange and the sharing of best practices, ISYF empowers science educators to strengthen their competencies and navigate an evolving educational landscape.",
  },
];

export const mainMenu = [
  { label: "Home", href: "" },
  {
    label: `ISYF ${upcoming.year}`,
    children: [
      { label: "Overview", href: `${upcoming.year}`, icon: "campaign" },
      ...upcomingSections.map((s) => ({
        label: s.label,
        href: `${upcoming.year}/${s.slug}`,
        icon: s.icon,
      })),
    ],
  },
  {
    label: "History",
    children: [
      { label: "Editions & Themes", href: "history", icon: "history_edu" },
      { label: "Nobel Laureates & Scientists", href: "laureates", icon: "workspace_premium" },
    ],
  },
  {
    label: "Archive",
    children: editions
      .filter((edition) => edition.archive)
      .map(({ year }) => ({ label: `ISYF ${year}`, href: `${year}`, icon: "inventory_2" }))
      .reverse(),
  },
];

// Menu of an archived site shown by the shared pages in components/archive/,
// with its content in data/archive/<year>.js.
function sharedArchive(year) {
  const { edition, dates, online } = editions.find((e) => e.year === year);
  return {
    title: `ISYF ${year}`,
    summary: `${ordinal(edition)} edition · ${dates}${online ? " (online)" : ""}`,
    highlights: [
      { label: "Website", href: `${year}` },
      { label: "Programme", href: `${year}/programme` },
      { label: "Speakers", href: `${year}/profiles/speakers` },
      { label: "Photos", href: `${year}/photos` },
    ],
    menu: [
      { label: "Home", href: `${year}` },
      { label: "Programme", href: `${year}/programme` },
      {
        label: "Profiles",
        children: [
          { label: "Speakers", href: `${year}/profiles/speakers`, icon: "person" },
          { label: "Schools", href: `${year}/profiles/schools`, icon: "school" },
          { label: "Organising Team", href: `${year}/profiles/organising-team`, icon: "group" },
        ],
      },
      { label: "Photos", href: `${year}/photos` },
      { label: "FAQ", href: `${year}/faq` },
    ],
  };
}

// Archived edition websites, keyed by year. Each keeps its original menu.
export const archives = {
  ...Object.fromEntries(sharedArchiveYears.map((year) => [year, sharedArchive(year)])),
  2026: {
    title: "ISYF 2026",
    summary: "18th edition · 5–9 January 2026",
    // Shortcuts shown wherever the edition is listed
    highlights: [
      { label: "Website", href: "2026" },
      { label: "Programme", href: "2026/programme" },
      { label: "Speakers", href: "2026/profiles/speakers" },
      { label: "Photos", href: "2026/photos" },
      { label: "Infographics", href: "2026/archive/infographics" },
    ],
    menu: [
      { label: "Home", href: "2026" },
      {
        label: "About",
        children: [
          { label: "About ISYF", href: "2026/about/about_isyf" },
          { label: "About Singapore", href: "2026/about/about_singapore" },
        ],
      },
      { label: "Programme", href: "2026/programme" },
      {
        label: "Profiles",
        children: [
          { label: "Speakers", href: "2026/profiles/speakers", icon: "person" },
          { label: "Schools", href: "2026/profiles/schools", icon: "school" },
          { label: "Organising Team", href: "2026/profiles/organising-team", icon: "group" },
        ],
      },
      { label: "Photos", href: "2026/photos" },
      { label: "FAQ", href: "2026/faq" },
    ],
  },
};

// URLs from when the ISYF 2026 site lived at the root. Event pages now point
// at their ISYF 2027 counterparts, which link back to the same 2026 page.
const legacyEventPages = [
  "/about/about_isyf",
  "/about/about_singapore",
  "/programme",
  "/profiles/speakers",
  "/profiles/schools",
  "/profiles/organising-team",
  "/photos",
  "/faq",
];
export const legacyRedirects = {
  ...Object.fromEntries(legacyEventPages.map((p) => [p, `/${upcoming.year}${p}`])),
  // The 2027 site has a single About page and no About Singapore page
  "/about/about_isyf": `/${upcoming.year}/about`,
  [`/${upcoming.year}/about/about_isyf`]: `/${upcoming.year}/about`,
  "/about/about_singapore": "/2026/about/about_singapore",
  [`/${upcoming.year}/about/about_singapore`]: "/2026/about/about_singapore",
  "/archive/infographics": "/2026/archive/infographics",
  // The 2026 reflection page was never finished; its photos live on Photos
  "/reflection": "/2026/photos",
  "/2026/reflection": "/2026/photos",
};

// Pages of an archived site, flattened from its menu.
export function archivePages(year) {
  return (archives[year]?.menu ?? []).flatMap((entry) => entry.children ?? [entry]);
}
