import { useStore } from "../lib/store";

export default function BoardKpi() {
  const { members, activities } = useStore();
  const items = [
    [members.length, "medlemmer i eksemplet"],
    [members.filter((m) => !m.paid).length, "mangler kontingent"],
    [members.filter((m) => !m.shootingLeader).length, "uden skydelederprøve"],
    [activities.filter((e) => e.d.startsWith("2026-12")).length, "aktiviteter i december"],
  ] as const;
  return (
    <div className="kpi">
      {items.map(([n, l]) => <div key={l}><b>{n}</b>{l}</div>)}
    </div>
  );
}
