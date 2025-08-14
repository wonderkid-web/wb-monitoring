"use client";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { TB_ROWS } from "@/lib/do-mock";

function Stat({ label, value, small }: { label: string; value: string; small?: string }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-black text-yellow-400 p-3">
      <div className="text-xs/4 text-yellow-500">{label}</div>
      <div className="text-3xl font-semibold tracking-tight text-yellow-300">{value}</div>
      {small && <div className="mt-1 text-xs text-zinc-500">{small}</div>}
    </div>
  );
}

export function RightPanel() {
  const sp = useSearchParams();
  const date = sp.get("date") ?? "2025-08-08";
  const sbu  = sp.get("sbu") ?? "ISA_REF";

  const rows = useMemo(() => TB_ROWS.filter(r => r.date === date && (!sbu || r.sbu === sbu)), [date, sbu]);
  const totalNeto = rows.reduce((a, r) => a + (r.neto ?? 0), 0);

  return (
    <div className="flex flex-col gap-3">
      <Stat label="TBS Inti" value="0 kg" />
      <Stat label="TBS Luar" value="0 kg" />
      <Stat label="Total TBS" value={new Intl.NumberFormat("id-ID").format(totalNeto) + " kg"} />
      <Stat label="Terima Lain2" value={String(rows.length)} small={(totalNeto/1000).toFixed(3) + " ton"} />
      <Stat label="CPO" value="0 kg" />
      <Stat label="Kernel" value="0 kg" />
    </div>
  );
}
