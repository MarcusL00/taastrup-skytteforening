import { useState, type ChangeEvent } from "react";
import { url } from "../lib/url";
import { useStore } from "../lib/store";
import { textFields, type Site } from "../data/site";
import type { Activity } from "../data/events";
import type { Member } from "../data/members";
import { Editor, ListEditor, Text } from "./Editing";

/** Bestyrelsens redigering: stort set alt på sitet kan ændres herfra. */

const TABS = [
  "Driftsbesked", "Aktiviteter", "Medlemmer", "Priser", "Prøv-siden", "Bliv medlem",
  "Forsiden", "Foreningen", "Bestyrelse og historie", "Sikkerhedskopi",
] as const;
type Tab = (typeof TABS)[number];

export default function BoardTools() {
  const [tab, setTab] = useState<Tab>("Priser");
  return (
    <section className="band"><div className="in">
      <h2>Rediger sitet</h2>
      <div className="filters" role="tablist" aria-label="Hvad vil du rette?">
        {TABS.map((t) => <button key={t} role="tab" aria-pressed={t === tab} aria-selected={t === tab} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      <div style={{ marginTop: 18 }}>
        {tab === "Driftsbesked" && <NoticeTab />}
        {tab === "Aktiviteter" && <ActivitiesTab />}
        {tab === "Medlemmer" && <MembersTab />}
        {tab === "Priser" && <PricesTab />}
        {tab === "Prøv-siden" && <TrialTab />}
        {tab === "Bliv medlem" && <JoinTab />}
        {tab === "Forsiden" && <HomeTab />}
        {tab === "Foreningen" && <ClubTab />}
        {tab === "Bestyrelse og historie" && <PeopleTab />}
        {tab === "Sikkerhedskopi" && <BackupTab />}
      </div>
    </div></section>
  );
}

function NoticeTab() {
  const { notice, setNotice } = useStore();
  const value = { on: !!notice, title: (notice?.title ?? "Lukket i aften").replace(/:\s*$/, ""), body: notice?.body ?? "Udendørsbanerne er lukket pga. sne. Parkskolen holder åbent." };
  return (
    <Editor title="Driftsbesked" help="Gul besked øverst på forsiden, fx ved lukning eller ændrede tider." value={value}
      onSave={(d) => setNotice(d.on ? { title: d.title.trim() + ":", body: d.body } : null)}>
      {(d, set) => (
        <div style={{ display: "grid", gap: 14 }}>
          <label className="ed-check"><input type="checkbox" checked={d.on} onChange={(e) => set({ ...d, on: e.target.checked })} /> Vis beskeden på forsiden</label>
          <Text label="Overskrift" value={d.title} onChange={(v) => set({ ...d, title: v })} />
          <Text label="Besked" value={d.body} onChange={(v) => set({ ...d, body: v })} area />
          <p className="note" style={{ margin: 0 }}>Se resultatet på <a href={url("/")}>forsiden</a>.</p>
        </div>
      )}
    </Editor>
  );
}

function ActivitiesTab() {
  const { activities, setActivities } = useStore();
  return (
    <Editor title="Aktiviteter" help="Ret, slet og opret aktiviteter. De sorteres efter dato, når du gemmer." value={activities} onSave={setActivities}>
      {(d, set) => (
        <ListEditor<Activity> items={d} onChange={set} ordered={false} addLabel="Ny aktivitet"
          itemName={(a) => [a.d, a.n].filter(Boolean).join(" · ")}
          blank={() => ({ d: new Date().toISOString().slice(0, 10), t: "", n: "", s: "Snubbekorsvej", k: "Fælles", r: false })}
          fields={[
            { k: "n", label: "Navn", required: true, wide: true },
            { k: "d", label: "Dato", type: "date", required: true },
            { k: "t", label: "Tid" },
            { k: "k", label: "Type", type: "select", options: ["Fælles", "Pistol", "Riffel", "Kursus", "Nye skytter", "Lukket"] },
            { k: "s", label: "Sted" },
            { k: "r", label: "Kræver tilmelding", type: "check" },
          ]} />
      )}
    </Editor>
  );
}

function MembersTab() {
  const { members, setMembers } = useStore();
  const [filter, setFilter] = useState("Alle");
  const show = (m: Member) => filter === "Alle" || (filter === "Junior" ? m.type === "Junior" : !m.paid);
  return (
    <Editor title="Medlemmer" help="Kun bestyrelsen ser listen. Navnene er opdigtede." value={members} onSave={setMembers}>
      {(d, set) => (
        <>
          <div className="filters">
            {["Alle", "Mangler kontingent", "Junior"].map((k) => <button type="button" key={k} aria-pressed={k === filter} onClick={() => setFilter(k)}>{k}</button>)}
          </div>
          <ListEditor<Member> items={d} onChange={set} ordered={false} show={show} addLabel="Nyt medlem"
            itemName={(m) => m.name}
            blank={() => ({ id: "m" + Date.now(), name: "", type: "Senior", paid: false, shootingLeader: false, approvals: "" })}
            fields={[
              { k: "name", label: "Navn", required: true, wide: true },
              { k: "type", label: "Type", type: "select", options: ["Senior", "Junior"] },
              { k: "approvals", label: "Godkendelser" },
              { k: "paid", label: "Kontingent betalt", type: "check" },
              { k: "shootingLeader", label: "Skydeleder", type: "check" },
            ]} />
        </>
      )}
    </Editor>
  );
}

function PricesTab() {
  const { site, setSite, resetSite } = useStore();
  const value = { trialPrices: site.trialPrices, fees: site.fees, tryPrice: site.texts.tryPrice, tryPriceText: site.texts.tryPriceText, priceNote: site.texts.priceNote };
  const fields = [{ k: "label" as const, label: "Beskrivelse", wide: true }, { k: "price" as const, label: "Pris, fx 210 kr." }];
  return (
    <Editor title="Priser og kontingent" help="Vises på siden Prøv skydning. Prisen med stort tal og teksten ved den vises på forsiden."
      value={value}
      onSave={(d) => setSite({ trialPrices: d.trialPrices, fees: d.fees, texts: { ...site.texts, tryPrice: d.tryPrice, tryPriceText: d.tryPriceText, priceNote: d.priceNote } })}
      onReset={() => resetSite(["trialPrices", "fees"])}>
      {(d, set) => (
        <div style={{ display: "grid", gap: 22 }}>
          <div>
            <h3>Priser (prøveskydning m.m.)</h3>
            <ListEditor items={d.trialPrices} onChange={(x) => set({ ...d, trialPrices: x })} fields={fields} addLabel="Ny pris" itemName={(r) => `${r.label} ${r.price}`.trim()} blank={() => ({ label: "", price: "" })} />
          </div>
          <div>
            <h3>Kontingent</h3>
            <ListEditor items={d.fees} onChange={(x) => set({ ...d, fees: x })} fields={fields} addLabel="Ny kontingentsats" itemName={(r) => `${r.label} ${r.price}`.trim()} blank={() => ({ label: "", price: "" })} />
          </div>
          <div>
            <h3>Forsiden og noter</h3>
            <div className="ed-grid">
              <Text label="Pris på forsiden (stor)" value={d.tryPrice} onChange={(v) => set({ ...d, tryPrice: v })} />
              <Text label="Tekst ved prisen" value={d.tryPriceText} onChange={(v) => set({ ...d, tryPriceText: v })} />
              <div style={{ gridColumn: "1 / -1" }}><Text label="Note under priserne (tom = ingen note)" value={d.priceNote} onChange={(v) => set({ ...d, priceNote: v })} area /></div>
            </div>
          </div>
          <p className="note" style={{ margin: 0 }}>Se resultatet på <a href={url("/proev-skydning")}>Prøv skydning</a>.</p>
        </div>
      )}
    </Editor>
  );
}

function TrialTab() {
  const { site, setSite, resetSite } = useStore();
  const value = { schedule: site.schedule, steps: site.steps, proevHero: site.texts.proevHero };
  return (
    <Editor title="Prøv-siden: skydetider og trin" help="Skydetiderne vises både på forsiden og på Prøv skydning. Linjeskift i teksterne bevares."
      value={value}
      onSave={(d) => setSite({ schedule: d.schedule, steps: d.steps, texts: { ...site.texts, proevHero: d.proevHero } })}
      onReset={() => resetSite(["schedule", "steps"])}>
      {(d, set) => (
        <div style={{ display: "grid", gap: 22 }}>
          <Text label="Tekst øverst på siden" value={d.proevHero} onChange={(v) => set({ ...d, proevHero: v })} area />
          <div>
            <h3>Skydetider</h3>
            <ListEditor items={d.schedule} onChange={(x) => set({ ...d, schedule: x })} addLabel="Ny skydetid" itemName={(s) => s.tag}
              blank={() => ({ tag: "", time: "", short: "", text: "" })}
              fields={[
                { k: "tag", label: "Gren, fx Pistol" },
                { k: "time", label: "Tidspunkt, fx Mandage 16.30–18.00" },
                { k: "short", label: "Kort tillæg på forsiden", wide: true },
                { k: "text", label: "Tekst på Prøv skydning", type: "area" },
              ]} />
          </div>
          <div>
            <h3>Sådan kommer du i gang</h3>
            <ListEditor items={d.steps} onChange={(x) => set({ ...d, steps: x })} addLabel="Nyt trin" itemName={(s) => s.title}
              blank={() => ({ title: "", text: "" })}
              fields={[{ k: "title", label: "Overskrift", wide: true }, { k: "text", label: "Tekst", type: "area" }]} />
          </div>
        </div>
      )}
    </Editor>
  );
}

function JoinTab() {
  const { site, setSite, resetSite } = useStore();
  const value = { joinSteps: site.joinSteps, joinHero: site.texts.joinHero, joinButton: site.texts.joinButton, joinNote: site.texts.joinNote };
  return (
    <Editor title="Bliv medlem" help="Siden for dem, der har prøvet at skyde og vil melde sig ind. Kontingentsatserne rettes under Priser. Knappen sender en mail til kasserer@ på foreningens domæne."
      value={value}
      onSave={(d) => setSite({ joinSteps: d.joinSteps, texts: { ...site.texts, joinHero: d.joinHero, joinButton: d.joinButton, joinNote: d.joinNote } })}
      onReset={() => resetSite(["joinSteps"])}>
      {(d, set) => (
        <div style={{ display: "grid", gap: 22 }}>
          <Text label="Tekst øverst på siden" value={d.joinHero} onChange={(v) => set({ ...d, joinHero: v })} area />
          <div>
            <h3>Trin</h3>
            <ListEditor items={d.joinSteps} onChange={(x) => set({ ...d, joinSteps: x })} addLabel="Nyt trin" itemName={(s) => s.title}
              blank={() => ({ title: "", text: "" })}
              fields={[{ k: "title", label: "Overskrift", wide: true }, { k: "text", label: "Tekst", type: "area" }]} />
          </div>
          <div className="ed-grid">
            <Text label="Knaptekst" value={d.joinButton} onChange={(v) => set({ ...d, joinButton: v })} />
            <Text label="Note under kontingent" value={d.joinNote} onChange={(v) => set({ ...d, joinNote: v })} />
          </div>
          <p className="note" style={{ margin: 0 }}>Se resultatet på <a href={url("/bliv-medlem")}>Bliv medlem</a>.</p>
        </div>
      )}
    </Editor>
  );
}

function HomeTab() {
  const { site, setSite, resetSite } = useStore();
  const groups = [...new Set(textFields.map((f) => f.group))];
  return (
    <Editor title="Tekster på forside og andre sider" help="Alle overskrifter og tekster, som ikke står i en liste andre steder." value={site.texts}
      onSave={(texts) => setSite({ texts })} onReset={() => resetSite(["texts"])}>
      {(d, set) => (
        <div style={{ display: "grid", gap: 22 }}>
          {groups.map((g) => (
            <div key={g}>
              <h3>{g}</h3>
              <div className="ed-grid">
                {textFields.filter((f) => f.group === g).map((f) => (
                  <div key={f.key} style={"area" in f ? { gridColumn: "1 / -1" } : undefined}>
                    <Text label={f.label} value={d[f.key]} onChange={(v) => set({ ...d, [f.key]: v })} area={"area" in f} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Editor>
  );
}

function ClubTab() {
  const { site, setSite, resetSite } = useStore();
  const value = { club: site.club, ranges: site.ranges, contacts: site.contacts };
  return (
    <Editor title="Foreningen: adresser, baner og kontakt" help="Navn, adresser og CVR vises i sidens fod og på flere sider."
      value={value} onSave={(d) => setSite(d)} onReset={() => resetSite(["club", "ranges", "contacts"])}>
      {(d, set) => {
        const c = d.club;
        const setClub = (p: Partial<typeof c>) => set({ ...d, club: { ...c, ...p } });
        return (
          <div style={{ display: "grid", gap: 22 }}>
            <div>
              <h3>Foreningen</h3>
              <div className="ed-grid">
                <Text label="Navn" value={c.name} onChange={(v) => setClub({ name: v })} />
                <Text label="Stiftet (år)" type="number" value={c.founded} onChange={(v) => setClub({ founded: Number(v) || 0 })} />
                <Text label="CVR" value={c.cvr} onChange={(v) => setClub({ cvr: v })} />
                <Text label="Mail-domæne" value={c.domain} onChange={(v) => setClub({ domain: v })} />
              </div>
            </div>
            <div>
              <h3>Udendørs</h3>
              <div className="ed-grid">
                <Text label="Adresse" value={c.outdoor.address} onChange={(v) => setClub({ outdoor: { ...c.outdoor, address: v } })} />
                <Text label="Postnr. og by" value={c.outdoor.city} onChange={(v) => setClub({ outdoor: { ...c.outdoor, city: v } })} />
                <Text label="Baner" value={c.outdoor.ranges} onChange={(v) => setClub({ outdoor: { ...c.outdoor, ranges: v } })} />
              </div>
            </div>
            <div>
              <h3>Indendørs</h3>
              <div className="ed-grid">
                <Text label="Adresse" value={c.indoor.address} onChange={(v) => setClub({ indoor: { ...c.indoor, address: v } })} />
                <Text label="Postnr. og by" value={c.indoor.city} onChange={(v) => setClub({ indoor: { ...c.indoor, city: v } })} />
                <Text label="Baner" value={c.indoor.ranges} onChange={(v) => setClub({ indoor: { ...c.indoor, ranges: v } })} />
              </div>
            </div>
            <div>
              <h3>Baner på forsiden</h3>
              <ListEditor items={d.ranges} onChange={(x) => set({ ...d, ranges: x })} addLabel="Ny bane" itemName={(r) => `${r.m} ${r.title}`.trim()}
                blank={() => ({ m: "", title: "", text: "" })}
                fields={[{ k: "m", label: "Afstand, fx 25 m" }, { k: "title", label: "Titel" }, { k: "text", label: "Tekst", wide: true }]} />
            </div>
            <div>
              <h3>Kontaktadresser</h3>
              <ListEditor items={d.contacts} onChange={(x) => set({ ...d, contacts: x })} addLabel="Ny kontaktadresse" itemName={(r) => r.label}
                blank={() => ({ label: "", mail: "" })}
                fields={[{ k: "label", label: "Hvem" }, { k: "mail", label: "Adresse, fx formand@" }]} />
            </div>
          </div>
        );
      }}
    </Editor>
  );
}

function PeopleTab() {
  const { site, setSite, resetSite } = useStore();
  const value = { board: site.board, history: site.history, aboutHero: site.texts.aboutHero };
  return (
    <Editor title="Om os: bestyrelse og historie" help="Vises på siden Om os."
      value={value}
      onSave={(d) => setSite({ board: d.board, history: d.history, texts: { ...site.texts, aboutHero: d.aboutHero } })}
      onReset={() => resetSite(["board", "history"])}>
      {(d, set) => (
        <div style={{ display: "grid", gap: 22 }}>
          <Text label="Tekst øverst på siden" value={d.aboutHero} onChange={(v) => set({ ...d, aboutHero: v })} area />
          <div>
            <h3>Bestyrelsen</h3>
            <ListEditor items={d.board} onChange={(x) => set({ ...d, board: x })} addLabel="Nyt bestyrelsesmedlem" itemName={(p) => p.name}
              blank={() => ({ initial: "", name: "", role: "", mail: "" })}
              fields={[{ k: "name", label: "Navn" }, { k: "role", label: "Rolle" }, { k: "initial", label: "Bogstav i cirklen" }, { k: "mail", label: "Mail, fx formand@" }]} />
          </div>
          <div>
            <h3>Historien</h3>
            <ListEditor items={d.history} onChange={(x) => set({ ...d, history: x })} addLabel="Ny begivenhed" itemName={(h) => `${h.year} ${h.text}`.slice(0, 40)}
              blank={() => ({ year: "", text: "" })}
              fields={[{ k: "year", label: "År" }, { k: "text", label: "Tekst", type: "area" }]} />
          </div>
        </div>
      )}
    </Editor>
  );
}

function BackupTab() {
  const { exportJson, importJson, reset } = useStore();
  const [msg, setMsg] = useState("");
  const download = () => {
    const url = URL.createObjectURL(new Blob([exportJson()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = "taastrup-skytteforening-indhold.json"; a.click();
    URL.revokeObjectURL(url);
  };
  const upload = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try { importJson(await f.text()); setMsg("Indholdet er indlæst."); }
    catch (err) { setMsg("Kunne ikke indlæse filen: " + (err instanceof Error ? err.message : "ukendt fejl")); }
    e.target.value = "";
  };
  return (
    <div className="card ed">
      <h2 style={{ fontSize: 28 }}>Sikkerhedskopi</h2>
      <p style={{ color: "var(--mut)" }}>Gem alt indhold i en fil, eller læs en tidligere fil ind igen. I denne skitse ligger ændringerne kun i din egen browser, så filen er også måden at flytte dem til en anden computer.</p>
      <div className="btns">
        <button className="btn" type="button" onClick={download}>Download indhold</button>
        <label className="btn ghost" style={{ cursor: "pointer", display: "inline-flex" }}>Indlæs fra fil<input type="file" accept="application/json" onChange={upload} hidden /></label>
        <button className="btn ghost" type="button" onClick={() => { if (confirm("Nulstille ALT indhold til standard? Det kan ikke fortrydes.")) { reset(); setMsg("Alt er nulstillet."); } }}>Nulstil alt</button>
      </div>
      {msg && <p className="note" role="status">{msg}</p>}
    </div>
  );
}

export type { Site };
