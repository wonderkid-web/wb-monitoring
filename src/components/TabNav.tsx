"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type Tab = { href: string; label: string };

export function TabNav({ basePath, tabs }: { basePath: string; tabs: Tab[] }) {
  const pathname = usePathname();
  const sp = useSearchParams();
  const shared = sp.toString();
  return (
    <div className="flex gap-1 overflow-x-auto rounded-xl border border-zinc-200 bg-white p-1">
      {tabs.map(t => {
        const full = `${basePath}/${t.href}${shared ? `?${shared}` : ""}`;
        const active = pathname?.startsWith(`${basePath}/${t.href}`);
        return (
          <Link
            key={t.href}
            href={full}
            className={[
              "rounded-lg px-3 py-2 text-sm",
              active ? "bg-zinc-900 text-white" : "hover:bg-zinc-100"
            ].join(" ")}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
