"use client";
import React from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import type { DOGroup } from "@/lib/do-mock";
import { num } from "@/lib/do-mock";

export function DOOutstandingTable({ groups }: { groups: DOGroup[] }) {
  // 17 kolom total
  const [widths, setWidths] = React.useState<number[]>([
    36, 180, 90, 90, 110, 200, 90, 110, 130, 70, 90, 90, 90, 90, 90, 90, 200,
  ]);
  const [open, setOpen] = React.useState<Record<string, boolean>>(
    () => Object.fromEntries(groups.map((g) => [g.id, true]))
  );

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
      <div
        onMouseDown={(e) => startResize(i, e.clientX)}
        className="absolute right-0 top-0 h-full w-2 cursor-col-resize"
        title="Resize column"
      />
    </th>
  );

  const Cell = ({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) => (
    <td className={`border border-zinc-300 px-2 py-1 align-middle ${className}`}>{children}</td>
  );
  const Num = ({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) => (
    <td className={`border border-zinc-300 px-2 py-1 text-right tabular-nums align-middle ${className}`}>
      {typeof children === "number" ? num(children) : children}
    </td>
  );

  return (
    <div className="h-full overflow-auto">
      <table className="w-full border-collapse table-fixed text-xs bg-white border border-zinc-300">
        {/* colgroup = sumber kebenaran lebar */}
        <colgroup>
          {widths.map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>

        <thead className="sticky top-0 z-10">
          <tr>
         <Th i={0}></Th>
            <Th i={1}>DO Number</Th>
            <Th i={2}>Contract Number</Th>
            <Th i={3}>Contract Reference</Th>
            <Th i={4}>DO Date</Th>
            <Th i={5}>Customer</Th>
            <Th i={6} align="right">Qty</Th>
            <Th i={7} align="right">Qty Shipped</Th>
            <Th i={8} align="right">Qty Outstanding</Th>
            <Th i={9} align="center">Closed</Th>
            <Th i={10} align="right">Extra Shipment</Th>
            <Th i={11} align="right">Qty Received</Th>
            <Th i={12} align="right">Quantity By Trip</Th>
            <Th i={13} align="right">Shipper</Th>
            <Th i={14} align="right">Delivery Via</Th>
            <Th i={15} align="right">Delivery To</Th>
            <Th i={16}>Remarks</Th>
          </tr>
        </thead>

        <tbody>
          {groups.map((group) => {
            const isOpen = open[group.id];
            return (
              <React.Fragment key={group.id}>
                {/* Group header row (single cell, full width) */}
                <tr className="bg-zinc-50">
                  <td colSpan={17} className="border border-zinc-300 px-2 py-1 font-semibold">
                    <button
                      onClick={() => setOpen((o) => ({ ...o, [group.id]: !o[group.id] }))}
                      className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded hover:bg-zinc-200/60"
                      aria-label={isOpen ? "Collapse" : "Expand"}
                    >
                      {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    {group.name}
                    <span className="ml-2 font-normal text-zinc-500">
                      (Outstanding DO: {num(group.outstandingTotal)} kg)
                    </span>
                  </td>
                </tr>

                {/* Group rows */}
                {isOpen &&
                  group.rows.map((r) => (
                    <tr key={r.id} className="odd:bg-white even:bg-zinc-50">
                      <Cell />
                      <Cell>{r.doNumber}</Cell>
                      <Cell>{r.container1 ?? ""}</Cell>
                      <Cell>{r.container2 ?? ""}</Cell>
                      <Cell>{r.doDate}</Cell>
                      <Cell className="truncate" title={r.customer}>{r.customer}</Cell>
                      <Num>{r.qty}</Num>
                      <Num>{r.qtyShipped}</Num>
                      <Num className="font-semibold">{r.qtyOutstanding}</Num>
                      <Cell className="text-center">
                        <input type="checkbox" checked={r.closed} readOnly className="accent-zinc-700" />
                      </Cell>
                      <Num>{r.extra1 ?? 0}</Num>
                      <Num>{r.extra2 ?? 0}</Num>
                      <Num>{r.extra3 ?? 0}</Num>
                      <Num>{r.shipper ?? 0}</Num>
                      <Num>{r.deliv1 ?? 0}</Num>
                      <Num>{r.deliv2 ?? 0}</Num>
                      <Cell className="truncate" title={r.remarks ?? ""}>{r.remarks ?? ""}</Cell>
                    </tr>
                  ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
