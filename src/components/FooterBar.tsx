"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { CalendarDays, ChevronLeft, ChevronRight, RefreshCw, X } from "lucide-react";

const SBU_OPTIONS = [
  { label: "ISA REF", value: "ISA_REF" },
  { label: "BM 8804 UU", value: "BM_8804_UU" },
  { label: "BM 9204 UO", value: "BM_9204_UO" },
  { label: "Public", value: "PUBLIC" },
];

export function FooterBar() {
  const r = useRouter();
  const sp = useSearchParams();
  const date = sp.get("date") ?? "2025-08-08";
  const sbu  = sp.get("sbu") ?? "ISA_REF";

  function setParam(key: string, val: string) {
    const url = new URL(window.location.href);
    url.searchParams.set(key, val);
    r.push(url.toString());
  }

  function shiftDate(delta: number) {
    const d = new Date(date);
    d.setDate(d.getDate() + delta);
    setParam("date", d.toISOString().slice(0,10));
  }

  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm">
      <div className="flex items-center gap-2">
        <button className="rounded-md border px-2 py-1" onClick={() => shiftDate(-1)}><ChevronLeft size={16}/></button>
        <div className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5">
          <CalendarDays size={16}/>
          <input type="date" value={date} onChange={(e)=>setParam("date", e.currentTarget.value)} className="bg-transparent outline-none"/>
        </div>
        <button className="rounded-md border px-2 py-1" onClick={() => shiftDate(1)}><ChevronRight size={16}/></button>

        <select value={sbu} onChange={(e)=>setParam("sbu", e.currentTarget.value)} className="ml-3 rounded-md border px-3 py-1.5">
          {SBU_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <button className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5"><RefreshCw size={16}/> Refresh</button>
        <button className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5"><X size={16}/> Close</button>
      </div>
    </div>
  );
}
