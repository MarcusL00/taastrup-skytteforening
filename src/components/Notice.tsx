import { useStore } from "../lib/store";

/** Gul driftsbesked øverst på forsiden. Bestyrelsen styrer den fra /bestyrelse. */
export default function Notice() {
  const { notice } = useStore();
  if (!notice) return null;
  return (
    <div className="notice" role="status">
      <b>{notice.title}</b>
      <span>{notice.body}</span>
    </div>
  );
}
