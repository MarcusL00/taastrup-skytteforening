import { useStore } from "../lib/store";
import { parts } from "../data/events";

export default function NextActivity() {
  const { activities } = useStore();
  const e = activities[0];
  if (!e) return <div className="v">Ingen planlagt</div>;
  const p = parts(e.d);
  return (
    <div className="v">
      {e.n}
      <small>{p.weekday} {p.day}. {p.month} kl. {e.t}</small>
    </div>
  );
}
