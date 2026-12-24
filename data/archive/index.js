// Archived sites that share the pages in components/archive/.
//
// To archive another year this way, add data/archive/<year>.js, list it here,
// and give the edition `dates` and `archive` in data/editions.js.
export const archiveData = {
  2021: () => import("./2021.js"),
  2023: () => import("./2023.js"),
  2024: () => import("./2024.js"),
  2025: () => import("./2025.js"),
};

export const sharedArchiveYears = Object.keys(archiveData).map(Number);

const sections = [
  { path: "", component: "home" },
  { path: "/programme", component: "programme" },
  { path: "/profiles/speakers", component: "speakers" },
  { path: "/profiles/schools", component: "schools" },
  { path: "/profiles/organising-team", component: "team" },
  { path: "/photos", component: "photos" },
  { path: "/faq", component: "faq" },
];

export const sharedArchivePages = sharedArchiveYears.flatMap((year) =>
  sections.map(({ path, component }) => ({ year, path: `/${year}${path}`, component }))
);
