import { Fragment, type ReactNode } from "react";
import { url } from "../lib/url";
import { useStore } from "../lib/store";
import type { TextKey } from "../data/site";

// Små "øer" der viser indhold bestyrelsen kan redigere. Standardværdierne ligger i src/data/site.ts.

/** Tekst med linjeskift (\n) vist som <br>. */
const lines = (s: string): ReactNode =>
  s.split("\n").map((l, i) => <Fragment key={i}>{i > 0 && <br />}{l}</Fragment>);

/** Én redigerbar tekst, fx <LiveText name="proevHero" client:load />. */
export function LiveText({ name }: { name: TextKey }) {
  return <>{lines(useStore().site.texts[name])}</>;
}

export function BrandText() {
  const { club } = useStore().site;
  return <>{club.name}<small>Siden {club.founded}</small></>;
}

export function FooterCols() {
  const { club } = useStore().site;
  return (
    <>
      <div>
        <b className="disp" style={{ fontSize: 24, color: "#fff" }}>{club.name}</b><br />Pistol, revolver og riffel siden {club.founded}
        <div className="photo"><img src={url("/img/klubhus.jpg")} alt="Klubhuset på Snubbekorsvej" /></div>
      </div>
      <div><b style={{ color: "#fff" }}>Udendørs</b><br />{club.outdoor.address}<br />{club.outdoor.city}<br />{club.outdoor.ranges}</div>
      <div><b style={{ color: "#fff" }}>Indendørs</b><br />{club.indoor.address}<br />{club.indoor.city}<br />{club.indoor.ranges}</div>
      <div><b style={{ color: "#fff" }}>Genveje</b><br /><a href={url("/proev-skydning")}>Prøv skydning</a><br /><a href={url("/kontakt")}>Kontakt</a><br /><a href={url("/log-ind")}>Medlemslogin</a><br />CVR {club.cvr}</div>
    </>
  );
}

export function HomeHero() {
  const { texts } = useStore().site;
  return <><h1>{lines(texts.homeTitle)}</h1><p>{texts.homeText}</p></>;
}

export function StripInfo() {
  const { texts, club } = useStore().site;
  return (
    <>
      <div><div className="k">Prøv pistol</div><div className="v">{texts.stripTitle}<small>{texts.stripSub}</small></div></div>
      <div><div className="k">Find os</div><div className="v">{club.outdoor.address}<small>{club.outdoor.city}</small></div></div>
    </>
  );
}

export function RangesText() {
  const { texts, ranges } = useStore().site;
  return (
    <>
      <h2>{texts.rangesTitle}</h2>
      <p className="lede">{texts.rangesLede}</p>
      <ul className="rl">
        {ranges.map((r, i) => <li key={i}><b>{r.m}</b><span><strong>{r.title}</strong>, {r.text}</span></li>)}
      </ul>
    </>
  );
}

export function TryText() {
  const { texts, schedule } = useStore().site;
  return (
    <>
      <h2>{texts.tryTitle}</h2>
      <p className="lede">{texts.tryLede}</p>
      <div className="price"><b>{texts.tryPrice}</b><span>{texts.tryPriceText}</span></div>
      <div className="sched">
        {schedule.map((s, i) => <div key={i}><b>{s.tag}</b><span>{[s.time, s.short].filter(Boolean).join(", ")}</span></div>)}
      </div>
    </>
  );
}

export function HistoryText() {
  const { texts } = useStore().site;
  return (
    <>
      <div className="big">{texts.historyBig}</div>
      <h2 style={{ marginTop: 14 }}>{texts.historyTitle}</h2>
      <p className="lede">{texts.historyLede}</p>
    </>
  );
}

export function Steps() {
  const { steps } = useStore().site;
  return (
    <ol className="steps">
      {steps.map((s, i) => <li key={i}><div><h3>{s.title}</h3><p>{lines(s.text)}</p></div></li>)}
    </ol>
  );
}

export function ScheduleCards() {
  const { schedule } = useStore().site;
  return (
    <>
      {schedule.map((s, i) => <div className="card" key={i}><span className="tag">{s.tag}</span><h3>{s.time}</h3><p>{s.text}</p></div>)}
    </>
  );
}

export function PriceTables() {
  const { trialPrices, fees, texts } = useStore().site;
  const table = (rows: typeof fees) => (
    <div className="scroll"><table><tbody>
      {rows.map((r, i) => <tr key={i}><td>{r.label}</td><td className="n">{r.price}</td></tr>)}
    </tbody></table></div>
  );
  return (
    <>
      <div><h2>Priser</h2>{table(trialPrices)}</div>
      <div><h2>Kontingent</h2>{table(fees)}{texts.priceNote && <p className="note">{texts.priceNote}</p>}</div>
    </>
  );
}

export function AboutBoard() {
  const { board, club } = useStore().site;
  return (
    <>
      <div className="people">
        {board.map((b, i) => <div className="card" key={i}><div className="ini">{b.initial}</div><h3>{b.name}</h3><p>{b.role}{b.mail && <><br />{b.mail}</>}</p></div>)}
      </div>
      <p className="note">Alle adresser slutter på @{club.domain}. CVR {club.cvr}.</p>
    </>
  );
}

export function AboutHistory() {
  const { history } = useStore().site;
  return <div className="tl">{history.map((h, i) => <div key={i}><b>{h.year}</b><span>{h.text}</span></div>)}</div>;
}

export function ContactTable() {
  const { contacts, club } = useStore().site;
  return (
    <>
      <div className="scroll" style={{ marginTop: 20 }}><table><tbody>
        {contacts.map((c, i) => <tr key={i}><td>{c.label}</td><td>{c.mail}</td></tr>)}
      </tbody></table></div>
      <p className="note">Alle adresser slutter på @{club.domain}</p>
    </>
  );
}

export function JoinSteps() {
  const { joinSteps } = useStore().site;
  return (
    <ol className="steps">
      {joinSteps.map((s, i) => <li key={i}><div><h3>{s.title}</h3><p>{lines(s.text)}</p></div></li>)}
    </ol>
  );
}

export function JoinFees() {
  const { fees, texts, club } = useStore().site;
  return (
    <div className="card">
      <h2 style={{ fontSize: 30 }}>Kontingent</h2>
      <div className="scroll"><table><tbody>
        {fees.map((r, i) => <tr key={i}><td>{r.label}</td><td className="n">{r.price}</td></tr>)}
      </tbody></table></div>
      {texts.joinNote && <p className="note">{texts.joinNote}</p>}
      <div className="btns"><a className="btn" href={`mailto:kasserer@${club.domain}`}>{texts.joinButton}</a></div>
    </div>
  );
}
