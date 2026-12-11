"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navItems, profile } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky inset-x-0 top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-shell items-center justify-between px-5 sm:px-8"
        aria-label="Primary navigation"
      >
        <Link href="#top" className="focus-ring flex items-center gap-2.5 rounded-sm">
          <span className="flex size-7 items-center justify-center rounded-sm border border-ink/20 bg-ink font-mono text-[11px] font-medium text-paper">
            AS
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-ink sm:block">
            {profile.name}
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-sm px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="inline-flex">
            <a href={profile.resumePdf} download>
              <Download className="size-3.5" />
              <span className="hidden sm:inline">Résumé</span>
              <span className="sr-only sm:hidden">Download résumé</span>
            </a>
          </Button>
          <button
            className="focus-ring rounded-sm p-2 text-ink md:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-ink/10 bg-paper px-5 py-2 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-sm px-3 py-3 text-sm text-ink hover:bg-ink/[0.05]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
