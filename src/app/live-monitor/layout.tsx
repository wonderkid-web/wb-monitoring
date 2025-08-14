import { FooterBar } from "@/components/FooterBar";
import { RightPanel } from "@/components/RightPanel";
import { TabNav } from "@/components/TabNav";


export default function LiveMonitorLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid min-h-screen w-[1280px] grid-rows-[auto_1fr_auto] gap-3 p-3">
      {/* Tab strip */}
      <TabNav
        basePath="/live-monitor"
        tabs={[
          { href: "penerimaan-tbs", label: "Penerimaan TBS" },
          { href: "penerimaan-tbss", label: "Pengiriman Produk" },
          { href: "do-outstanding", label: "Outstanding DO" },
          { href: "pivot-tbs-intern", label: "Pivot TBS Intern" },
        ]}
      />

      {/* Main: table (left) + right widgets */}
      <div className="grid min-h-[560px] grid-cols-[1fr_280px] gap-3">
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          {children}
        </div>
        <RightPanel />
      </div>

      {/* Footer filters */}
      <FooterBar />
    </div>
  );
}
