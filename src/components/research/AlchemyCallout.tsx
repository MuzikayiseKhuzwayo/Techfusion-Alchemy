import { ArrowUpRight, Zap } from "lucide-react";
import { getAlchemyUrl } from "@/lib/site-config";

interface AlchemyCalloutProps {
  campaign: string;
  medium?: string;
  heading?: string;
  body?: string;
  ctaLabel?: string;
}

export function AlchemyCallout({
  campaign,
  medium = "research",
  heading = "Want to Generate Outbound Leads & Automate Follow-Up Yourself?",
  body = "Techfusion Automata builds custom done-for-you inbound speed-to-lead and CRM infrastructure. If you want a self-serve multichannel outreach engine that protects its own email and social sender health automatically, explore Alchemy by Techfusion Automata.",
  ctaLabel = "Explore Alchemy",
}: AlchemyCalloutProps) {
  const href = getAlchemyUrl(campaign, medium);

  return (
    <aside
      aria-label="Alchemy by Techfusion Automata"
      className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
    >
      <div className="space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
          <Zap className="w-3.5 h-3.5 text-zinc-200 shrink-0" aria-hidden="true" />
          <span>Self-Serve Product · Alchemy by Techfusion Automata</span>
        </div>
        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
          {heading}
        </h3>
        <p className="text-sm text-zinc-300 leading-relaxed">{body}</p>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="h-10 px-5 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <span>{ctaLabel}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </aside>
  );
}
