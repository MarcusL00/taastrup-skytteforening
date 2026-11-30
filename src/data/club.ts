// Foreningens faste oplysninger, hentet fra taastrup-skytteforening.dk (november 2026).
export const club = {
  name: "Taastrup Skytteforening",
  founded: 1871,
  cvr: "33411103",
  outdoor: { address: "Snubbekorsvej 24A", city: "2630 Taastrup", ranges: "25, 50, 100 og 200 m" },
  indoor: { address: "Parkskolen, Parkvej 76", city: "2630 Taastrup", ranges: "15 m" },
  domain: "taastrup-skytteforening.dk",
};

export const ranges = [
  { m: "15 m", title: "Indendørs", text: "Parkskolen, Parkvej 76. Siden 1963." },
  { m: "25 m", title: "Pistol og revolver", text: "med vendeanlæg til duelskydning." },
  { m: "50 m", title: "Riffel og pistol", text: "på Snubbekorsvej." },
  { m: "100 m", title: "Riffel", text: "på Snubbekorsvej." },
  { m: "200 m", title: "Riffel", text: "kræver godkendelse." },
];

export const board = [
  { initial: "P", name: "Peter", role: "Formand", mail: "formand@" },
  { initial: "N", name: "Niels", role: "Kasserer", mail: "kasserer@" },
  { initial: "C", name: "Charlotte", role: "Aktivitetsudvalget", mail: "aktivitet@" },
  { initial: "+", name: "Ronni, Tim og Dennis", role: "Bestyrelsesmedlemmer", mail: "" },
];

export const history = [
  { year: "1870", text: "Første skydninger med 9 aktive medlemmer, på initiativ af Julius Mengel." },
  { year: "1871", text: "Foreningen dannes. Der skydes på Katrinedal frem til 1931." },
  { year: "1937", text: "Gårdejer Niels Nielsens grusgrav, indtil krigen i 1940." },
  { year: "1945", text: "Baner ved Dybendals mose på 200 m og 50 m." },
  { year: "1963", text: "15 m-banen under Parkskolen åbner. Den bruges stadig." },
  { year: "1971", text: "Snubbekorsvej i Nordparken tages i brug, senere også 25 m." },
];

export const contacts = [
  ["Nye skytter, pistol", "nyeskytter@"],
  ["Nye skytter, riffel", "instruktoer@"],
  ["Formand", "formand@"],
  ["Kasserer", "kasserer@"],
  ["Aktiviteter", "aktivitet@"],
  ["Hjemmesiden", "webmaster@"],
];
