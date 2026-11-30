// Alt redigerbart indhold med standardværdier. Bestyrelsen kan ændre alt herfra på /bestyrelse;
// ændringer lægges oven på disse standardværdier (se src/lib/store.ts).
import { club, ranges, board, history, contacts } from "./club";

export type Row = { label: string; price: string };
export type Slot = { tag: string; time: string; short: string; text: string };
export type Step = { title: string; text: string };
export type Range = { m: string; title: string; text: string };
export type Person = { initial: string; name: string; role: string; mail: string };
export type Milestone = { year: string; text: string };
export type Contact = { label: string; mail: string };
export type Club = {
  name: string; founded: number; cvr: string; domain: string;
  outdoor: { address: string; city: string; ranges: string };
  indoor: { address: string; city: string; ranges: string };
};

export const textFields = [
  { key: "homeTitle", group: "Forsiden", label: "Overskrift (linjeskift tilladt)", area: true },
  { key: "homeText", group: "Forsiden", label: "Intro under overskriften", area: true },
  { key: "stripTitle", group: "Forsiden", label: "Stribe: prøv pistol, tidspunkt" },
  { key: "stripSub", group: "Forsiden", label: "Stribe: prøv pistol, underlinje" },
  { key: "rangesTitle", group: "Forsiden", label: "Baner: overskrift" },
  { key: "rangesLede", group: "Forsiden", label: "Baner: tekst", area: true },
  { key: "tryTitle", group: "Forsiden", label: "Første gang: overskrift" },
  { key: "tryLede", group: "Forsiden", label: "Første gang: tekst", area: true },
  { key: "tryPrice", group: "Forsiden", label: "Første gang: pris (stor)" },
  { key: "tryPriceText", group: "Forsiden", label: "Første gang: tekst ved prisen" },
  { key: "historyBig", group: "Forsiden", label: "Historie: stort tal" },
  { key: "historyTitle", group: "Forsiden", label: "Historie: overskrift" },
  { key: "historyLede", group: "Forsiden", label: "Historie: tekst", area: true },
  { key: "proevHero", group: "Andre sider", label: "Prøv skydning: tekst øverst", area: true },
  { key: "priceNote", group: "Andre sider", label: "Prøv skydning: note under priserne", area: true },
  { key: "aboutHero", group: "Andre sider", label: "Om os: tekst øverst", area: true },
  { key: "contactLede", group: "Andre sider", label: "Kontakt: tekst øverst", area: true },
  { key: "joinHero", group: "Andre sider", label: "Bliv medlem: tekst øverst", area: true },
  { key: "joinButton", group: "Andre sider", label: "Bliv medlem: knaptekst" },
  { key: "joinNote", group: "Andre sider", label: "Bliv medlem: note under kontingent", area: true },
] as const;

export type TextKey = (typeof textFields)[number]["key"];

export type Site = {
  club: Club;
  texts: Record<TextKey, string>;
  trialPrices: Row[];
  fees: Row[];
  schedule: Slot[];
  steps: Step[];
  joinSteps: Step[];
  ranges: Range[];
  board: Person[];
  history: Milestone[];
  contacts: Contact[];
};

export const defaultSite: Site = {
  club: structuredClone(club),
  texts: {
    homeTitle: "Skyd med os\ni Taastrup",
    homeText: "Pistol, revolver og riffel på 15 til 200 meter. Udendørs hele året, indendørs om vinteren, og nye skytter er velkomne.",
    stripTitle: "Mandage 16.30",
    stripSub: "Instruktion efter aftale",
    rangesTitle: "Fem baner, én forening",
    rangesLede: "Fra .22 indendørs under Parkskolen til grov riffel på 200 meter i Nordparken.",
    tryTitle: "Første gang? Vi låner dig det hele",
    tryLede: "Kom op til tre gange som gæst sammen med en instruktør. Vi stiller våben og høreværn, du medbringer legitimation og SKV6-godkendelse fra politiet.",
    tryPrice: "210 kr.",
    tryPriceText: "for én skydning inkl. lån af pistol og 50 skud .22",
    historyBig: "1871",
    historyTitle: "155 år på skydebanen",
    historyLede: "Taastrups næstældste forening. Fra Katrinedal og Dybendals mose til Snubbekorsvej.",
    proevHero: "Op til tre gange som gæst med instruktør. Derefter melder du dig ind.",
    priceNote: "Priserne er fra det nuværende site, som ikke viser hvornår de er fra.",
    aboutHero: "Dannet i 1871. Taastrups næstældste forening, kun overgået af Taastrup & Omegns Fugleskydnings Selskab fra 1859.",
    contactLede: "Hører du ikke fra os inden for et par dage, så skriv til formand@taastrup-skytteforening.dk.",
    joinHero: "Har du prøvet at skyde op til tre gange? Så er du klar til at blive medlem. Her er hele vejen på ét sted.",
    joinButton: "Skriv til kassereren",
    joinNote: "Kontingentet følger kalenderåret.",
  },
  trialPrices: [
    { label: "Prøveskydning inkl. lån af pistol og 50 stk. .22", price: "210 kr." },
    { label: "Indskydning af egen riffel med egne patroner", price: "125 kr." },
    { label: "Ørepropper", price: "5 kr." },
    { label: "Sodavand", price: "fra 10 kr." },
  ],
  fees: [
    { label: "Senior", price: "900 kr./år" },
    { label: "Junior, født 2009 eller senere", price: "250 kr./år" },
  ],
  schedule: [
    { tag: "Pistol", time: "Mandage 16.30–18.00", short: "", text: "Instruktion efter aftale. Du prøver kaliber .22." },
    { tag: "Riffel", time: "Tirsdage 18.00–20.00", short: ".22 og 6.5×55", text: "Du prøver kaliber .22 og 6.5×55." },
    { tag: "Jægere", time: "Lørdage 9–12", short: "med bestået riffelprøve", text: "Med bestået riffelprøve må du skyde alene. Det obligatoriske riffelskydeforløb er ikke nok." },
  ],
  steps: [
    { title: "Søg SKV6 hos politiet", text: "Godkendelsen skal være på plads før første skydning." },
    { title: "Skriv til os", text: "Pistol: nyeskytter@taastrup-skytteforening.dk\nRiffel: instruktoer@taastrup-skytteforening.dk" },
    { title: "Mød op med legitimation", text: "Pas, kørekort eller kommune-ID og sygesikringsbevis. Vi låner dig våben og høreværn." },
    { title: "Meld dig ind", text: "Efter højst tre gæstebesøg. Kontingentet følger kalenderåret." },
  ],
  joinSteps: [
    { title: "Prøv at skyde op til tre gange", text: "Som gæst sammen med en instruktør. Efter højst tre besøg melder du dig ind." },
    { title: "Skriv til kassereren", text: "Send en mail til kassereren, at du gerne vil være medlem. Skriv dit navn og hvilken gren du skyder." },
    { title: "Betal kontingent", text: "Du får besked om, hvordan du betaler. Kontingentet følger kalenderåret." },
    { title: "Du er medlem", text: "Du får adgang til medlemsområdet og kan skyde, når banerne er åbne." },
  ],
  ranges: structuredClone(ranges),
  board: structuredClone(board),
  history: structuredClone(history),
  contacts: contacts.map(([label, mail]) => ({ label, mail })),
};
