// src/lib/do-mock.ts

/* ===== Formatter util ===== */
export function num(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

/* ===== Outstanding DO ===== */
export type DORow = {
  id: string;
  doNumber: string;
  container1?: string;
  container2?: string;
  doDate: string;      // display string, e.g. "02 Jul 2021"
  customer: string;
  qty: number;
  qtyShipped: number;
  qtyOutstanding: number;
  closed: boolean;
  extra1?: number;
  extra2?: number;
  extra3?: number;
  shipper?: number;
  deliv1?: number;
  deliv2?: number;
  remarks?: string;
};

export type DOGroup = {
  id: string;
  name: string;            // e.g. "Product: CPO"
  outstandingTotal: number;
  rows: DORow[];
};

export const DO_GROUPS: DOGroup[] = [
  {
    id: "prod-2931",
    name: "Product: 2931",
    outstandingTotal: 1,
    rows: [
      {
        id: "2931-1",
        doNumber: "—",
        doDate: "19 Aug 2022",
        customer: "TEST",
        qty: 1,
        qtyShipped: 0,
        qtyOutstanding: 1,
        closed: false,
        remarks: "",
      },
    ],
  },
  {
    id: "prod-cpo",
    name: "Product: CPO",
    outstandingTotal: 1_086_950,
    rows: [
      {
        id: "cpo-210702",
        doNumber: "210702/ISAR/…",
        container1: "001/CTR/…",
        container2: "002/CTR/…",
        doDate: "02 Jul 2021",
        customer: "PT. INT…",
        qty: 3_000_000,
        qtyShipped: 1_913_050,
        qtyOutstanding: 1_086_950,
        closed: false,
        extra1: 0,
        extra2: 0,
        extra3: 0,
        shipper: 0,
        deliv1: 0,
        deliv2: 0,
        remarks: "Untuk ko…",
      },
      {
        id: "cpo-240901",
        doNumber: "240901/ISAR/…",
        doDate: "01 Sep 2024",
        customer: "PT. SETIA MAKMUR",
        qty: 1_000_000,
        qtyShipped: 600_000,
        qtyOutstanding: 400_000,
        closed: false,
      },
    ],
  },
  {
    id: "prod-pfad",
    name: "Product: PFAD",
    outstandingTotal: 2_740_677,
    rows: [
      {
        id: "pfad-004",
        doNumber: "004/CTR/ISAR…",
        doDate: "01 Aug 2024",
        customer: "MAHKO…",
        qty: 500_000,
        qtyShipped: 497_503,
        qtyOutstanding: 2_497,
        closed: false,
      },
      {
        id: "pfad-005",
        doNumber: "005/CTR/ISAR…",
        doDate: "12 Sep 2024",
        customer: "CV. ANDALAS",
        qty: 3_000_000,
        qtyShipped: 262_820,
        qtyOutstanding: 2_737_180,
        closed: false,
      },
    ],
  },
  {
    id: "prod-rbdpo",
    name: "Product: RBD Palm Oil",
    outstandingTotal: 181_290,
    rows: [
      {
        id: "rbd-231217",
        doNumber: "231217/…",
        doDate: "27 Nov 2023",
        customer: "AGRIO…",
        qty: 1_500_000,
        qtyShipped: 1_318_710,
        qtyOutstanding: 181_290,
        closed: false,
      },
    ],
  },
];

/* ===== Penerimaan TBS ===== */
export type TBRow = {
  id: string;
  status: "done" | "pending" | "mail";
  ticket: string;
  in: string;     // "HH.mm"
  out?: string;
  keterangan: string;
  bruto?: number; tara?: number; potongan?: number; neto?: number;
  date: string;   // "YYYY-MM-DD"
  sbu: "ISA_REF" | "BM_8804_UU" | "BM_9204_UO" | "PUBLIC";
};

const day = (n: number) => `2025-08-${String(n).padStart(2, "0")}`;

// Default filter kita pakai 2025-08-08 & SBU "ISA_REF", jadi sediakan data itu juga:
export const TB_ROWS: TBRow[] = [
  { id:"1", status:"pending", ticket:"PLL.IN.2508-01", in:"17.27", keterangan:"PT.TANIMAS EDIBLE OIL/BM 9904 UO", bruto:41_880, neto:41_880, date:day(8), sbu:"ISA_REF" },
  { id:"2", status:"done",    ticket:"PLL.IN.2508-02", in:"17.23", keterangan:"PT.TANIMAS EDIBLE OIL/BK 8803 CL", bruto:39_470, neto:39_470, date:day(8), sbu:"ISA_REF" },
  { id:"3", status:"pending", ticket:"PLL.IN.2508-03", in:"10.32", out:"16.49", keterangan:"Public/BK 8164 EU", bruto:30_870, tara:10_760, neto:20_110, date:day(8), sbu:"PUBLIC" },
  { id:"4", status:"done",    ticket:"CPO.R.2508-01",  in:"17.45", out:"-",     keterangan:"PT. YORGO ANUGERAH NUSANTARA/BM 8804 UU", bruto:41_800, neto:41_800, date:day(8), sbu:"BM_8804_UU" },
  { id:"5", status:"done",    ticket:"CPO.R.2508-02",  in:"17.42",              keterangan:"PT. YORGO ANUGERAH NUSANTARA/BM 9204 UO", bruto:39_920, neto:39_920, date:day(7), sbu:"BM_9204_UO" },
  { id:"6", status:"pending", ticket:"PLL.IN.2508-04", in:"10.29", out:"14.21", keterangan:"Public/BK 8563 FJ", bruto:23_800, tara:10_630, neto:13_170, date:day(7), sbu:"PUBLIC" },
  { id:"7", status:"pending", ticket:"PLL.IN.2508-05", in:"10.10", out:"14.18", keterangan:"Public/BK 8307 GX", bruto:22_430, tara:9_220,  neto:13_210, date:day(8), sbu:"PUBLIC" },
  { id:"8", status:"done",    ticket:"PLL.IN.2508-06", in:"08.15", out:"09.02", keterangan:"PT. SAWIT JAYA/ISA REF", bruto:45_120, tara:12_000, neto:33_120, date:day(8), sbu:"ISA_REF" },
  { id:"9", status:"pending", ticket:"PLL.IN.2508-07", in:"11.05",              keterangan:"PT. TANIMAS/ISA REF", bruto:28_560, neto:28_560, date:day(9), sbu:"ISA_REF" },
  { id:"10",status:"done",    ticket:"PLL.IN.2508-08", in:"12.40", out:"13.10", keterangan:"PT. SAMUDRA/ISA REF", bruto:32_000, tara:8_000,  neto:24_000, date:day(8), sbu:"ISA_REF" },
];

