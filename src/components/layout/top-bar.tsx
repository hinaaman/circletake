import Image from "next/image";
import Link from "next/link";
import { PoweredByRunway } from "./powered-by-runway";

/**
 * App top bar (docs/ui-mock.html `.top`). Step nav and the circled/credits meter
 * are added in Phase 3; slots are left in place so the layout doesn't shift.
 */
export function TopBar({ projectTitle }: { projectTitle?: string }) {
  return (
    <header className="bg-background border-line sticky top-0 z-10 flex flex-wrap items-center gap-5 border-b px-5 py-2.5 max-[760px]:gap-2.5 max-[760px]:px-3.5">
      <Link href="/" className="flex items-center gap-2.5" aria-label="CircleTake home">
        {/* symbol is 364×274; rendered ≥24px tall per brand rules */}
        <Image src="/brand/circletake-symbol-on-dark.svg" alt="" width={37} height={28} priority />
        <span className="text-[17px] font-semibold">CircleTake</span>
      </Link>
      {projectTitle ? <span className="text-muted-foreground -ml-2.5">{projectTitle}</span> : null}

      <nav aria-label="Steps" className="mx-auto" />

      <PoweredByRunway />
    </header>
  );
}
