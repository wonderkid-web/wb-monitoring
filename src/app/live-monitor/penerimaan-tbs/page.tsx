"use client";

import { PenerimaanTBSTable } from "@/components/PenerimaanTBSTable";
import { TB_ROWS } from "@/lib/do-mock";
import { useSearchParams } from "next/navigation";

export default function PenerimaanTBSPage() {
  const sp = useSearchParams();
  const date = sp.get("date") ?? "2025-08-08";
  const sbu  = sp.get("sbu") ?? "ISA_REF";

  const rows = TB_ROWS.filter(r => r.date === date && (!sbu || r.sbu === sbu));
  return <PenerimaanTBSTable rows={rows} />;
}
