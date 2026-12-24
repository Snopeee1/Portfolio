import type { CSSProperties } from "react";
import { Check, FileSpreadsheet } from "lucide-react";
import { lightOf } from "@/data/cases";

/* A still of the import demo, used as the cover for the private Revive systems. */
const AU = [["Ana Reyes", "M-1041 · Club 07", "88 days late", "$258.00", "Remove copy"], ["Lea Cruz", "M-1302 · Club 07", "75 days late", "$120.00", "OK"], ["Paolo Lim", "M-1333 · Club 99", "62 days late", "$86.00", "Set to Club 09"], ["Mark Tan", "M-1187 · Club 12", "41 days late", "$129.00", "OK"], ["Grace Uy", "M-1410 · Club 12", "17 days late", "$129.00", "OK"]];
const UK = [["Tom Hale", "UK-204 · Branch 03", "Pending", "£24.99", "Follow up"], ["Amy Shah", "UK-187 · Branch 01", "31 days late", "£49.98", "Follow up"], ["Joe Webb", "UK-260 · Branch 03", "28 days late", "£24.99", "Followed up"], ["Zoe Park", "UK-173 · Branch 02", "14 days late", "£24.99", "Followed up"], ["Ben Cole", "UK-291 · Branch 01", "9 days late", "£24.99", "Followed up"]];

export function RecoveryStill({ slug }: { slug: string }) {
  const uk = slug.endsWith("uk");
  return (
    <div className="pc-cover pc-rd" role="img" aria-label="Import and follow-up screen with made-up members" style={{ ["--light" as string]: lightOf(slug) } as CSSProperties}>
      <div className="rd">
        <div className="rd-bar"><FileSpreadsheet size={16} /><strong>{uk ? "2 to follow up" : "2 rows need you"}</strong><span>Demo data</span></div>
        <div>{(uk ? UK : AU).map(([name, id, days, amount, act]) => {
          const ok = act === "OK" || act === "Followed up";
          return <div key={id} className="rd-row" data-state={ok || uk ? "ok" : "bad"}><div><strong>{name}</strong><small>{id}</small></div><span className="rd-days">{days}</span><span className="rd-amount">{amount}</span><div className="rd-act">{ok ? <em><Check size={15} /> {act}</em> : <b>{act}</b>}</div></div>;
        })}</div>
      </div>
    </div>
  );
}
