import { notFound } from "next/navigation";
import { getProposal } from "@/lib/proposals";
import IntakeForm from "@/components/IntakeForm";

export default async function OnboardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proposal = getProposal(slug);
  if (!proposal || !proposal.intake) notFound();

  return (
    <main className="relative z-10 min-h-screen">
      <header className="px-5 sm:px-10 pt-8 pb-4">
        <div className="max-w-[740px] mx-auto">
          <span className="inline-block mb-5 text-sm font-semibold uppercase tracking-[0.25em]">Mithryl Labs</span>
        </div>
      </header>

      <div className="px-5 sm:px-10 py-12 sm:py-16">
        <div className="max-w-[740px] mx-auto">
          <div className="mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground-dim mb-4">
              Getting started
            </p>
            <h1 className="text-[clamp(1.875rem,4vw+0.5rem,3rem)] font-semibold leading-[1.1] tracking-tight mb-4">
              {proposal.intake.title}
            </h1>
            <p className="text-foreground-muted leading-relaxed">{proposal.intake.intro}</p>
          </div>

          <div className="h-px bg-rule mb-12" />

          <IntakeForm intake={proposal.intake} />
        </div>
      </div>

      <footer className="border-t border-rule py-8 px-5 sm:px-10 text-center">
        <p className="text-xs text-foreground-dim">&copy; 2026 Mithryl Labs</p>
      </footer>
    </main>
  );
}
