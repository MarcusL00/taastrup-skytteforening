// Eksempeldata. På det rigtige site kommer aktiviteterne fra databasen (fx Supabase) eller et CMS.
export type Activity = {
  d: string; // dato, ÅÅÅÅ-MM-DD
  t: string; // tidspunkt
  n: string; // navn
  s: string; // sted
  k: string; // type
  r?: boolean; // kræver tilmelding
};

export const events: Activity[] = [
  { d: "2026-12-05", t: "9–12", n: "Åben riffel for jægere", s: "Snubbekorsvej, 100 m", k: "Riffel" },
  { d: "2026-12-07", t: "16.30–18.00", n: "Holdtræning med instruktør", s: "Vendeanlæg, 25 m", k: "Pistol" },
  { d: "2026-12-08", t: "18.00–20.00", n: "Prøveskydning riffel", s: "Parkskolen, 15 m", k: "Nye skytter" },
  { d: "2026-12-10", t: "18.00–20.00", n: "Skydelederkursus, del 1", s: "Klubhuset", k: "Kursus", r: true },
  { d: "2026-12-12", t: "10–14", n: "Juleskydning", s: "Snubbekorsvej", k: "Fælles", r: true },
  { d: "2026-12-14", t: "16.30–18.00", n: "Prøveskydning pistol", s: "25 m", k: "Nye skytter" },
  { d: "2026-12-21", t: "16.30–18.00", n: "Holdtræning med instruktør", s: "Vendeanlæg, 25 m", k: "Pistol" },
  { d: "2026-12-24", t: "Hele dagen", n: "Lukket, glædelig jul", s: "Alle baner", k: "Lukket" },
  { d: "2027-01-04", t: "16.30–18.00", n: "Holdtræning med instruktør", s: "Vendeanlæg, 25 m", k: "Pistol" },
  { d: "2027-02-25", t: "19.00", n: "Generalforsamling", s: "Klubhuset", k: "Fælles" },
];

const wd = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];
const mo = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

export function parts(d: string) {
  const x = new Date(d + "T12:00");
  return { day: x.getDate(), month: mo[x.getMonth()], weekday: wd[x.getDay()] };
}
