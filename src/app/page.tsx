import { Button } from "@/components/ui/button";

const statuses = [
  { label: "Circled", dot: "bg-ok" },
  { label: "Pick a take", dot: "bg-pick" },
  { label: "Making takes", dot: "bg-busy" },
  { label: "Needs a take", dot: "border-[1.5px] border-dashed border-need" },
] as const;

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1320px] flex-1 px-5 py-10">
      <section className="max-w-[62ch]">
        <h1 className="mb-1.5 text-[30px] leading-tight font-semibold tracking-[-0.01em]">
          Script to circled takes.
        </h1>
        <p className="text-muted-foreground mb-8">
          Phase 0 placeholder. Shots, review and cut arrive in the next phases.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-[340px_minmax(0,1fr)]">
        <article className="bg-paper text-ink font-script rounded-[2px] px-[22px] pt-[26px] pb-[30px] text-[13px] leading-[1.55]">
          <h2 className="mb-[18px] text-center font-bold">LAST ORDER</h2>
          <p className="mt-4 mb-1.5 font-bold">INT. DINER – NIGHT</p>
          <p>Rain streaks the window. MAYA sits alone in a booth.</p>
        </article>

        <div className="flex flex-col gap-4">
          <div className="border-line bg-card grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3.5 rounded-lg border px-3.5 py-3">
            <span className="font-script pt-0.5 text-[15px] font-bold">1A</span>
            <div>
              <p>Wide on the diner, rain on the glass.</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="border-line text-soft rounded-full border px-2.5 text-[12.5px]">
                  WS
                </span>
                <span className="border-line text-soft rounded-full border border-dashed px-2.5 text-[12.5px]">
                  Maya
                </span>
              </div>
            </div>
          </div>

          <ul className="flex flex-wrap gap-4">
            {statuses.map((s) => (
              <li
                key={s.label}
                className="text-muted-foreground inline-flex items-center gap-1.5 text-[12.5px]"
              >
                <span className={`size-2 rounded-full ${s.dot}`} aria-hidden />
                {s.label}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2">
            <Button>Circle take 2</Button>
            <Button variant="secondary">Another take · 60 cr</Button>
            <span className="text-muted-foreground ml-2 text-sm">
              <kbd>C</kbd> circle · <kbd>G</kbd> another take
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
