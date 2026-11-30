import { useState } from "react";
import { useStore } from "../lib/store";
import { parts, type Activity } from "../data/events";

function Row({ e }: { e: Activity }) {
  const p = parts(e.d);
  return (
    <div className="ev">
      <div className="d">
        {p.day}. {p.month}
        <small>{p.weekday}</small>
      </div>
      <div>
        <div className="n">
          <span className={e.r ? "tag r" : "tag"}>{e.r ? "Tilmelding" : e.k}</span>
          {e.n}
        </div>
        <div className="m">{e.s}</div>
      </div>
      <div className="t">{e.t}</div>
    </div>
  );
}

/** Aktivitetsliste. Med `filters` vises filterknapper pr. type (bruges på /kalender). */
export default function EventList({ limit, filters = false }: { limit?: number; filters?: boolean }) {
  const { activities } = useStore();
  const [f, setF] = useState("Alle");
  const kinds = ["Alle", ...new Set(activities.map((e) => e.k))];
  const list = activities.filter((e) => f === "Alle" || e.k === f).slice(0, limit);
  return (
    <>
      {filters && (
        <div className="filters">
          {kinds.map((k) => (
            <button key={k} aria-pressed={k === f} onClick={() => setF(k)}>{k}</button>
          ))}
        </div>
      )}
      {list.map((e, i) => <Row key={e.d + e.n + i} e={e} />)}
    </>
  );
}
