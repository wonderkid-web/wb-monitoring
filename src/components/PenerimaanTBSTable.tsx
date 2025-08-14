"use client";
import React from "react";
import type { TBRow } from "@/lib/do-mock";
import { num } from "@/lib/do-mock";
import { CheckCircle2, Hourglass } from "lucide-react";

export function PenerimaanTBSTable({ rows }: { rows: TBRow[] }) {
  // 9 kolom: [icon, no, in, out, ket, bruto, tara, pot., neto]
  const [widths, setWidths] = React.useState<number[]>([
    36, 180, 70, 70, 360, 110, 110, 110, 110,
  ]);

  const startResize = (idx: number, startX: number) => {
    const start = widths.slice();
    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - startX;
      const next = start.slice();
      next[idx] = Math.max(48, start[idx] + dx);
      setWidths(next);
      document.body.style.cursor = "col-resize";
      document.body.classList.add("select-none");
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.removeProperty("cursor");
      document.body.classList.remove("select-none");
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  const Th = ({
    i, children, align = "left",
  }: { i: number; children?: React.ReactNode; align?: "left"|"right"|"center" }) => (
    <th className="relative border border-zinc-300 bg-zinc-100">
      <div
        className={[
          "px-2 py-2",
          align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left",
        ].join(" ")}
      >
        {children}
      </div>
      {/* handle drag */}
      <div
        onMouseDown={(e) => startResize(i, e.clientX)}
        className="absolute right-0 top-0 h-full w-2 cursor-col-resize"
        title="Resize column"
      />
    </th>
  );

  return (
    <div className="overflow-auto">
      <table className="w-full border-collapse table-fixed text-xs bg-white border border-zinc-300">
        {/* colgroup = sumber kebenaran lebar kolom */}
        <colgroup>
          {widths.map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>

        <thead className="sticky top-0 z-10">
          <tr>
            <Th i={0} />
            <Th i={1}>No. Ticket</Th>
            <Th i={2}>In</Th>
            <Th i={3}>Out</Th>
            <Th i={4}>Keterangan</Th>
            <Th i={5} align="right">Bruto</Th>
            <Th i={6} align="right">Tara</Th>
            <Th i={7} align="right">Potongan</Th>
            <Th i={8} align="right">Neto</Th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="odd:bg-white even:bg-zinc-50">
              <td className="border border-zinc-300 px-2 py-2 align-middle">
                {r.status === "done" ? (
                  <CheckCircle2 className="text-emerald-600" size={16} />
                ) : (
                  <Hourglass className="text-amber-600" size={16} />
                )}
              </td>
              <td className="border border-zinc-300 px-2 py-2 font-medium truncate">{r.ticket}</td>
              <td className="border border-zinc-300 px-2 tabular-nums">{r.in}</td>
              <td className="border border-zinc-300 px-2 tabular-nums">{r.out ?? "-"}</td>
              <td className="border border-zinc-300 px-2 truncate" title={r.keterangan}>{r.keterangan}</td>
              <td className="border border-zinc-300 px-2 text-right tabular-nums">{num(r.bruto ?? 0)}</td>
              <td className="border border-zinc-300 px-2 text-right tabular-nums">{num(r.tara ?? 0)}</td>
              <td className="border border-zinc-300 px-2 text-right tabular-nums">{num(r.potongan ?? 0)}</td>
              <td className="border border-zinc-300 px-2 text-right tabular-nums font-semibold">{num(r.neto ?? 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
