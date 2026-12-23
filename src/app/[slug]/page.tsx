import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getAllSlugs, getProposal } from "@/lib/proposals";
import { SpotlightShell } from "@/components/spotlight-shell";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proposal = getProposal(slug);
  if (!proposal) return { title: "Proposal · Mithryl Labs" };
  return {
    title: `${proposal.title} · Mithryl Labs`,
    description: `Consulting proposal prepared for ${proposal.client.preparedFor}`,
    robots: { index: false, follow: false },
  };
}

function formatCurrency(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

/* Numbered editorial section: mono label, big heading, hairline on top. */
function Section({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-rule pt-12 sm:pt-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground-dim">
        {number} / {label}
      </p>
      <h2 className="mt-4 max-w-[24ch] text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/* Double-bezel tile, matching the main site's card language. */
function Tile({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <SpotlightShell
      className={`rounded-[1.75rem] border border-rule bg-white/[0.04] p-1.5 ${className}`}
    >
      <div className="flex h-full flex-col rounded-[calc(1.75rem-0.375rem)] bg-background-secondary/70 p-6 shadow-[inset_0_1px_1px_oklch(1_0_0/0.08)] sm:p-7">
        {children}
      </div>
    </SpotlightShell>
  );
}

export default async function ProposalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proposal = getProposal(slug);
  if (!proposal) notFound();

  const { sections, pricing, intake } = proposal;

  return (
    <main className="relative z-10 min-h-screen">
      <header className="px-5 pb-4 pt-10 sm:px-10">
        <div className="mx-auto max-w-[880px]">
          <span className="inline-block mb-5 text-sm font-semibold uppercase tracking-[0.25em]">Mithryl Labs</span>
        </div>
      </header>

      <div className="px-5 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-[880px]">
          {/* Hero */}
          <div className="pb-14 sm:pb-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              <span aria-hidden="true">&#9670;</span> {proposal.hero.eyebrow}
            </p>
            <h1 className="text-metal mt-6 max-w-[18ch] text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.025em]">
              {proposal.title}
            </h1>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {[
                ["Prepared for", proposal.client.preparedFor],
                ["Prepared by", proposal.preparedBy.company],
                ["Date", proposal.preparedDate],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground-dim">
                    {label}
                  </p>
                  <p className="mt-1 text-sm text-foreground">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-14 sm:space-y-20">
            <Section number="01" label="The situation" title="Where things stand today.">
              <div className="max-w-[62ch] space-y-4">
                {sections.situation.map((para, i) => (
                  <p key={i} className="text-base leading-relaxed text-foreground/80 sm:text-lg">
                    {para}
                  </p>
                ))}
              </div>
            </Section>

            <Section number="02" label="The problems" title="What is breaking.">
              <div className="grid gap-4 sm:grid-cols-2">
                {sections.problems.map((card, i) => (
                  <Tile key={card.title}>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {card.body}
                    </p>
                  </Tile>
                ))}
              </div>
            </Section>

            <Section number="03" label="The solution" title="One system, one place a job lives.">
              <div className="max-w-[62ch] space-y-4">
                {sections.solutionNarrative.map((para, i) => (
                  <p key={i} className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                    {para}
                  </p>
                ))}
              </div>
            </Section>

            <Section number="04" label="Deliverables" title="What ships.">
              <div className="border-t border-rule">
                {sections.deliverables.map((card) => (
                  <div
                    key={card.title}
                    className="grid gap-x-8 gap-y-1 border-b border-rule py-6 sm:grid-cols-[16rem_1fr] sm:py-7"
                  >
                    <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                      {card.title}
                    </h3>
                    <p className="max-w-[52ch] text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
              {sections.deliverablesTagline && (
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground-dim">
                  {sections.deliverablesTagline}
                </p>
              )}
            </Section>

            {sections.scope && sections.scope.length > 0 && (
              <Section number="05" label="Boundaries" title="Where the lines are.">
                <Tile>
                  <ul className="space-y-4">
                    {sections.scope.map((item, i) => (
                      <li key={i} className="flex gap-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
                        <span aria-hidden="true" className="mt-1 shrink-0 text-accent">
                          &#9670;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Tile>
              </Section>
            )}

            <Section number="06" label="The partner" title="Why Mithryl Labs.">
              <div className="grid gap-4 sm:grid-cols-3">
                {sections.whyMithryl.map((card) => (
                  <Tile key={card.title}>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {card.body}
                    </p>
                  </Tile>
                ))}
              </div>
            </Section>

            <Section number="07" label="Investment" title="One number, in writing.">
              <SpotlightShell className="rounded-[2rem] border border-accent/30 bg-accent/[0.06] p-1.5">
                <div className="rounded-[calc(2rem-0.375rem)] bg-background-secondary/80 p-7 shadow-[inset_0_1px_1px_oklch(1_0_0/0.08)] sm:p-10">
                  <p className="text-metal text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.02em]">
                    {formatCurrency(pricing.total)}
                  </p>
                  <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-foreground-muted sm:text-base">
                    {pricing.flatFeeBlurb}
                  </p>
                  {pricing.anchor && (
                    <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-foreground/85 sm:text-base">
                      {pricing.anchor}
                    </p>
                  )}

                  <div className="mt-8 grid gap-8 border-t border-rule pt-7 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground-dim">
                        Payment schedule
                      </p>
                      <div className="mt-4 space-y-3">
                        {pricing.schedule.map((line) => (
                          <div key={line.label} className="flex items-baseline justify-between gap-6">
                            <span className="text-sm text-foreground-muted">{line.label}</span>
                            <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                              {formatCurrency(line.amount)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    {pricing.maintenance && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground-dim">
                          Ongoing
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                          {pricing.maintenance}
                        </p>
                      </div>
                    )}
                  </div>

                  {pricing.guarantee && (
                    <div className="mt-7 rounded-2xl border border-accent/30 bg-accent/[0.06] px-6 py-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        The guarantee
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
                        {pricing.guarantee}
                      </p>
                    </div>
                  )}
                </div>
              </SpotlightShell>
            </Section>

            <Section number="08" label="Logistics" title="Timeline and what's needed.">
              <p className="max-w-[58ch] text-base leading-relaxed text-foreground/85 sm:text-lg">
                {sections.timeline}
              </p>
              <div className="mt-8 grid gap-x-12 gap-y-4 sm:grid-cols-2">
                {sections.requirements.map((req, i) => (
                  <div key={i} className="flex gap-4 border-t border-rule pt-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground/80">{req}</span>
                  </div>
                ))}
              </div>
              {sections.futurePhases.length > 0 && (
                <div className="mt-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground-dim">
                    Where this can go next
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {sections.futurePhases.map((phase) => (
                      <span
                        key={phase}
                        className="rounded-full border border-rule bg-white/[0.03] px-4 py-2 text-xs tracking-wide text-foreground-muted"
                      >
                        {phase}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Section>
          </div>

          {/* Accept */}
          <div className="mt-16 sm:mt-24">
            <SpotlightShell className="rounded-[2rem] border border-rule bg-white/[0.04] p-1.5">
              <div className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-background-secondary/80 px-7 py-12 text-center shadow-[inset_0_1px_1px_oklch(1_0_0/0.08)] sm:px-10 sm:py-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 h-56 w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.42_0.11_294/0.45),transparent_70%)]"
                />
                <h2 className="mx-auto max-w-[20ch] text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                  Try the handoff.
                </h2>
                <p className="mx-auto mt-4 max-w-[48ch] text-sm leading-relaxed text-foreground-muted sm:text-base">
                  Explore a fictional onboarding form. No email is sent or agreement created.
                </p>
                {intake && (
                  <div className="mt-8">
                    <Link
                      href={`/${proposal.slug}/onboard`}
                      className="group inline-flex items-center gap-3 rounded-full bg-foreground py-3 pl-7 pr-3 text-sm font-medium uppercase tracking-[0.12em] text-background transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px active:scale-[0.98]"
                    >
                      Preview onboarding
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:scale-105"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            </SpotlightShell>
          </div>
        </div>
      </div>

      <footer className="border-t border-rule px-5 py-8 text-center sm:px-10">
        <div className="mx-auto max-w-[640px]">
          <p className="text-sm text-foreground-dim mb-4">Fictional demonstration. All figures are illustrative.</p>
          <p className="text-xs text-foreground-dim">&copy; 2026 Mithryl Labs</p>
        </div>
      </footer>
    </main>
  );
}
