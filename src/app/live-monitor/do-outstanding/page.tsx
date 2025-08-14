"use client";

import { DOOutstandingTable } from "@/components/DOOutstandingTable";
import { DO_GROUPS } from "@/lib/do-mock";
import { useSearchParams } from "next/navigation";

export default function DOOutstandingPage() {
  // contoh: kalau kelak mau filter per date/sbu, ambil dari query:
  const sp = useSearchParams();
  const date = sp.get("date") ?? "2025-08-08";
  const sbu  = sp.get("sbu") ?? "ISA_REF";

  // mock ini belum difilter date/sbu biar simple; nanti tinggal filter di sini
  return <DOOutstandingTable groups={DO_GROUPS} />;
}
