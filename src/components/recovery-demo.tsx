"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, FileSpreadsheet, RotateCcw } from "lucide-react";

/* A small working version of an import in Revive: check the file, sort out the
   rows that need a person, import, then work the follow-up list. Everything
   runs in the browser on made-up members. */
type Issue = { what: string; fix: string; apply: Partial<Row> | "remove"; log: string };
type Row = { key: number; id: string; name: string; club: string; days: number; amount: string; issue?: Issue; bad?: "club" | "amount" };
type Phase = "file" | "checking" | "review" | "work";

const FILE: Row[] = [
  { key: 1, id: "M-1041", name: "Ana Reyes", club: "Club 07", days: 88, amount: "258.00" },
  { key: 2, id: "M-1187", name: "Mark Tan", club: "Club 12", days: 41, amount: "129.00" },
  { key: 3, id: "M-1041", name: "Ana Reyes", club: "Club 07", days: 88, amount: "258.00", issue: { what: "Same member twice", fix: "Remove copy", apply: "remove", log: "Removed the second M-1041" } },
  { key: 4, id: "M-1302", name: "Lea Cruz", club: "Club 07", days: 75, amount: "12O.00", bad: "amount", issue: { what: "Letter O in the amount", fix: "Use 120.00", apply: { amount: "120.00" }, log: "Fixed the amount for M-1302" } },
  { key: 5, id: "M-1333", name: "Paolo Lim", club: "Club 99", days: 62, amount: "86.00", bad: "club", issue: { what: "No Club 99 on the list", fix: "Set to Club 09", apply: { club: "Club 09" }, log: "Moved M-1333 to Club 09" } },
];
const money = (n: number) => `$${n.toFixed(2)}`;

export function RecoveryDemo() {
  const [phase, setPhase] = useState<Phase>("file");
  const [rows, setRows] = useState<Row[]>(FILE);
  const [checked, setChecked] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const next = useRef<HTMLButtonElement>(null);

  /* go through the file one row at a time */
  useEffect(() => {
    if (phase !== "checking") return;
    const t = window.setTimeout(() => {
      if (checked < rows.length) setChecked(checked + 1);
      else { setPhase("review"); setLog([`Checked ${rows.length} rows, ${rows.filter(r => r.issue).length} need a person`]); }
    }, checked === 0 ? 150 : 330);
    return () => window.clearTimeout(t);
  }, [phase, checked, rows]);

  const open = rows.filter(r => r.issue).length;
  const cases = useMemo(() => [...rows].sort((a, b) => b.days - a.days), [rows]);
  const owed = rows.filter(r => !done.includes(r.key)).reduce((s, r) => s + (Number(r.amount) || 0), 0);
  const note = (t: string) => setLog(l => [t, ...l].slice(0, 3));

  const fix = (r: Row) => {
    const issue = r.issue!;
    setRows(rs => issue.apply === "remove" ? rs.filter(x => x.key !== r.key) : rs.map(x => x.key === r.key ? { ...x, ...(issue.apply as Partial<Row>), issue: undefined, bad: undefined } : x));
    note(issue.log);
    next.current?.focus({ preventScroll: true });
  };
  const load = () => { setPhase("work"); note(`Imported ${rows.length} members`); };
  const follow = (r: Row) => { setDone(d => [...d, r.key]); note(`Followed up with ${r.id}`); next.current?.focus({ preventScroll: true }); };
  const reset = () => { setPhase("file"); setRows(FILE); setChecked(0); setDone([]); setLog([]); };

  const status = phase === "file" ? "members-july.csv, 5 rows" : phase === "checking" ? `Checking row ${Math.min(checked + 1, rows.length)} of ${rows.length}` : phase === "review" ? (open ? `${open} ${open === 1 ? "row needs" : "rows need"} you` : "All rows are clean") : done.length === rows.length ? "Everyone has been followed up" : `${rows.length - done.length} to follow up, ${money(owed)} owed`;

  return (
    <div className="rd" data-phase={phase} role="group" aria-label="Import demo with made-up members">
      <div className="rd-bar"><FileSpreadsheet size={16} aria-hidden="true" /><strong role="status">{status}</strong><span>Demo data</span></div>
      <ul className="rd-rows">
        {(phase === "work" ? cases : rows).map(r => {
          const seen = phase === "review" || phase === "work" || (phase === "checking" && FILE.findIndex(f => f.key === r.key) < checked);
          const isDone = done.includes(r.key);
          return (
            <li key={r.key} className="rd-row" data-state={isDone ? "done" : seen ? (r.issue ? "bad" : "ok") : "raw"}>
              <div><strong>{r.name}</strong><small>{r.id} · <span data-bad={seen && r.bad === "club"}>{r.club}</span></small></div>
              <span className="rd-days" data-late={phase === "work" && r.days >= 75 && !isDone}>{r.days} days late</span>
              <span className="rd-amount" data-bad={seen && r.bad === "amount"}>${r.amount}</span>
              <div className="rd-act">
                {phase === "work" ? (isDone ? <em><Check size={15} aria-hidden="true" /> Followed up</em> : <button type="button" onClick={() => follow(r)} aria-label={`Follow up with ${r.name}`}>Follow up</button>)
                  : seen ? (r.issue ? <><small>{r.issue.what}</small>{phase === "review" && <button type="button" onClick={() => fix(r)}>{r.issue.fix}</button>}</> : <em><Check size={15} aria-hidden="true" /> OK</em>) : <i>Not checked</i>}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="rd-foot">
        <button ref={next} type="button" className={phase === "work" ? "btn btn-ghost" : "btn btn-light"} aria-disabled={phase === "checking" || (phase === "review" && open > 0)}
          onClick={() => { if (phase === "file") setPhase("checking"); else if (phase === "review" && !open) load(); else if (phase === "work") reset(); }}>
          {phase === "file" ? "Check this file" : phase === "checking" ? "Checking…" : phase === "review" ? (open ? "Fix the rows first" : `Import ${rows.length} members`) : <><RotateCcw size={15} aria-hidden="true" /> Start again</>}
        </button>
        <ol aria-label="Activity log">{log.length ? log.map((l, i) => <li key={`${l}-${log.length - i}`}>{l}</li>) : <li>Try it. This is a small version of an import in Revive, with made-up members.</li>}</ol>
      </div>
    </div>
  );
}
