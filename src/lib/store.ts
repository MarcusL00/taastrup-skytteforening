// Demo-lager i browserens localStorage, så bestyrelsens ændringer kan ses på tværs af sider.
// På det rigtige site erstattes dette af Supabase (tabeller: notices, activities, members, site_content)
// med rettigheder pr. rolle, så kun bestyrelsen kan skrive.
import { useMemo, useSyncExternalStore } from "react";
import { events, type Activity } from "../data/events";
import { members as baseMembers, type Member } from "../data/members";
import { defaultSite, type Site } from "../data/site";

export type Notice = { title: string; body: string } | null;
type State = { notice: Notice; activities: Activity[]; members: Member[]; site: Partial<Site> };

const KEY = "ts-demo-v2";
const DEFAULT: State = {
  notice: {
    title: "Pistolbane 25 m:",
    body: "al skydning foregår fra huset og kræver SKV2, skydelederuddannelse og stemplet indstiksskive.",
  },
  activities: events,
  members: baseMembers,
  site: {},
};

let cacheRaw: string | null | undefined;
let cache: State = DEFAULT;

function read(): State {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch { /* privat vindue */ }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try { cache = raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT; } catch { cache = DEFAULT; }
  return cache;
}

function write(patch: Partial<State>) {
  const next = { ...read(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignoreres */ }
  cacheRaw = undefined; cache = next;
  window.dispatchEvent(new Event("ts-store"));
}

function subscribe(cb: () => void) {
  window.addEventListener("ts-store", cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener("ts-store", cb); window.removeEventListener("storage", cb); };
}

// Handlinger er stabile funktioner og læser altid den nyeste tilstand.
const actions = {
  setNotice: (notice: Notice) => write({ notice }),
  setActivities: (activities: Activity[]) => write({ activities }),
  setMembers: (members: Member[]) => write({ members }),
  setSite: (patch: Partial<Site>) => write({ site: { ...read().site, ...patch } }),
  /** Fjerner egne ændringer for de givne dele, så standardværdien gælder igen. */
  resetSite: (keys: (keyof Site)[]) => {
    const site = { ...read().site };
    keys.forEach((k) => delete site[k]);
    write({ site });
  },
  reset: () => write({ ...DEFAULT, site: {} }),
  exportJson: () => JSON.stringify(read(), null, 2),
  importJson: (text: string) => {
    const p = JSON.parse(text);
    if (!p || typeof p !== "object" || Array.isArray(p)) throw new Error("Filen har ikke det rigtige format.");
    if (p.activities && !Array.isArray(p.activities)) throw new Error("Aktiviteter mangler eller er ugyldige.");
    if (p.members && !Array.isArray(p.members)) throw new Error("Medlemmer mangler eller er ugyldige.");
    write({ ...DEFAULT, ...p });
  },
};

export function useStore() {
  const s = useSyncExternalStore(subscribe, read, () => DEFAULT);
  const activities = useMemo(
    () => [...s.activities].sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0)),
    [s.activities],
  );
  const site = useMemo<Site>(
    () => ({ ...defaultSite, ...s.site, texts: { ...defaultSite.texts, ...s.site.texts } }),
    [s.site],
  );
  return { notice: s.notice, activities, members: s.members, site, ...actions };
}
