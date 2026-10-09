import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { PrintButton } from "@/components/print-button";
import { ResumeDocument } from "@/components/resume-document";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Aviral Shukla — full stack developer. Experience, projects, skills and education, in a print-friendly layout.",
  robots: { index: true, follow: true },
};

export default function ResumePage() {
  return (
    <>
      <header className="no-print border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-shell items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="focus-ring inline-flex items-center gap-2 rounded-sm text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to portfolio
          </Link>

          <div className="flex items-center gap-2">
            <PrintButton />
            <a
              href={profile.resumePdf}
              download
              className="focus-ring inline-flex h-8 items-center gap-2 rounded-sm bg-ink px-3 text-xs font-medium text-paper transition-colors hover:bg-accent"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-document px-5 py-8 sm:px-8 sm:py-12 print:max-w-none print:p-0">
        <ResumeDocument />

        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-faint">
          <span>Same content as the PDF · Ctrl/Cmd + P for a clean copy</span>
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring rounded-sm hover:text-accent"
          >
            {profile.email}
          </a>
        </div>
      </main>
    </>
  );
}
