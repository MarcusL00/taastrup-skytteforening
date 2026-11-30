import { useEffect, useState, type ReactNode } from "react";

/** Fælles byggeklodser til bestyrelsens redigering: kladde med "Gem", og lister man kan tilføje til, flytte og slette fra. */

export function Editor<T>({ value, onSave, onReset, children, title, help }: {
  value: T;
  onSave: (draft: T) => void;
  /** Hvis angivet, vises "Gendan standard", som fjerner egne ændringer. */
  onReset?: () => void;
  title?: string;
  help?: string;
  children: (draft: T, set: (d: T) => void) => ReactNode;
}) {
  const sig = JSON.stringify(value);
  const [d, setD] = useState(value);
  const [saved, setSaved] = useState(false);
  useEffect(() => { setD(value); }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  const dirty = JSON.stringify(d) !== sig;
  return (
    <form className="card ed" onSubmit={(e) => { e.preventDefault(); onSave(d); setSaved(true); }}>
      {title && <h2 style={{ fontSize: 28 }}>{title}</h2>}
      {help && <p style={{ color: "var(--mut)" }}>{help}</p>}
      {children(d, (x) => { setD(x); setSaved(false); })}
      <div className="btns ed-bar">
        <button className="btn" type="submit" disabled={!dirty}>Gem ændringer</button>
        {dirty && <button className="btn ghost" type="button" onClick={() => setD(value)}>Fortryd</button>}
        {onReset && (
          <button className="btn ghost" type="button" onClick={() => { if (confirm("Fjerne dine ændringer her og gå tilbage til standardteksterne?")) { onReset(); setSaved(false); } }}>
            Gendan standard
          </button>
        )}
        {saved && !dirty && <span className="ok" role="status">Gemt. Ændringen står nu på siden.</span>}
        {dirty && <span className="note" style={{ margin: 0 }}>Ikke gemt endnu</span>}
      </div>
    </form>
  );
}

export function Text({ label, value, onChange, area, type = "text", required }: {
  label: string; value: string | number; onChange: (v: string) => void; area?: boolean; type?: string; required?: boolean;
}) {
  return (
    <label>{label}
      {area
        ? <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} required={required} />
        : <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required} />}
    </label>
  );
}

export type Field<T> = {
  k: keyof T & string;
  label: string;
  type?: "text" | "area" | "date" | "check" | "select";
  options?: string[];
  /** Fylder hele rækken */
  wide?: boolean;
  required?: boolean;
};

export function ListEditor<T extends object>({ items, onChange, fields, blank, addLabel, itemName, ordered = true, show }: {
  items: T[];
  onChange: (items: T[]) => void;
  fields: Field<T>[];
  blank: () => T;
  addLabel: string;
  itemName: (item: T) => string;
  ordered?: boolean;
  /** Skjul rækker (fx filter) uden at ændre listen */
  show?: (item: T) => boolean;
}) {
  const patch = (i: number, p: Partial<T>) => onChange(items.map((x, j) => (j === i ? { ...x, ...p } : x)));
  const move = (i: number, by: number) => {
    const n = [...items]; const [x] = n.splice(i, 1); n.splice(i + by, 0, x); onChange(n);
  };
  return (
    <div className="ed-list">
      {items.map((it, i) => {
        if (show && !show(it)) return null;
        return (
          <fieldset className="ed-row" key={i}>
            <legend>{itemName(it) || `Ny række ${i + 1}`}</legend>
            <div className="ed-grid">
              {fields.map((f) => {
                const v = (it as Record<string, unknown>)[f.k];
                const set = (x: unknown) => patch(i, { [f.k]: x } as Partial<T>);
                if (f.type === "check") {
                  return <label key={f.k} className="ed-check"><input type="checkbox" checked={!!v} onChange={(e) => set(e.target.checked)} /> {f.label}</label>;
                }
                if (f.type === "select") {
                  return (
                    <label key={f.k}>{f.label}
                      <select value={String(v ?? "")} onChange={(e) => set(e.target.value)}>
                        {f.options!.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </label>
                  );
                }
                return (
                  <div key={f.k} style={f.wide || f.type === "area" ? { gridColumn: "1 / -1" } : undefined}>
                    <Text label={f.label} value={String(v ?? "")} onChange={set} area={f.type === "area"} type={f.type === "date" ? "date" : "text"} required={f.required} />
                  </div>
                );
              })}
            </div>
            <div className="ed-tools">
              {ordered && <button type="button" className="mini" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Flyt op">↑ Op</button>}
              {ordered && <button type="button" className="mini" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Flyt ned">↓ Ned</button>}
              <button type="button" className="mini danger" onClick={() => { if (confirm(`Fjerne "${itemName(it) || "rækken"}"?`)) onChange(items.filter((_, j) => j !== i)); }}>Fjern</button>
            </div>
          </fieldset>
        );
      })}
      <button type="button" className="btn ghost" style={{ justifySelf: "start" }} onClick={() => onChange([...items, blank()])}>+ {addLabel}</button>
    </div>
  );
}
