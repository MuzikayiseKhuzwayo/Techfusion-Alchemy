// components/magic/security-section.tsx
"use client";

import React from "react";
import { AnimatedSection } from "./animated-section";
import {
  ShieldCheck,
  Lock,
  RefreshCw,
  FileCheck,
  Server,
  Scale,
  Building2,
  FileText,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const SecuritySection = () => {
  const legalFrameworks = [
    {
      tabId: "popia",
      statute: "POPIA (Act 4 of 2013)",
      title: "Zero AI Model Training & Strict Ephemeral Processing",
      description: "We never train public or third-party AI models on your proprietary business records. Compliant with all 8 lawful conditions and Section 72 cross-border data transfer safeguards.",
      badge: "Data Privacy",
      icon: <Lock className="w-5 h-5 text-zinc-200" />
    },
    {
      tabId: "ecta",
      statute: "ECTA (Act 25 of 2002) s43",
      title: "Statutory Disclosures & Electronic Contracting",
      description: "Complete formal company registration disclosures (Techfusion Automata Pty Ltd, Reg: 2026/399837/07) and legally binding Section 13 digital SOW execution.",
      badge: "ECTA & Companies Act",
      icon: <Building2 className="w-5 h-5 text-zinc-200" />
    },
    {
      tabId: "terms",
      statute: "CPA (Act 68 of 2008)",
      title: "14-Day Delivery Warranty & Fair Contracting",
      description: "Implied warranty of service quality under CPA Section 54/56, backed by our 14-day defect remediation warranty and plain-language Section 49 notices.",
      badge: "Consumer Protection",
      icon: <Scale className="w-5 h-5 text-zinc-200" />
    },
    {
      tabId: "cybersecurity",
      statute: "Cybercrimes Act (Act 19 of 2020)",
      title: "Encrypted Credential Vaults & DLQ Failovers",
      description: "All client API tokens and webhooks managed strictly in hardware-encrypted secret vaults (Supabase Vault / AWS KMS). Dead-letter queues protect against silent API crashes.",
      badge: "Cybersecurity & DLQ",
      icon: <Server className="w-5 h-5 text-zinc-200" />
    },
  ];

  return (
    <AnimatedSection className="py-20 sm:py-28 bg-black relative overflow-hidden" id="security">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15] text-white text-balance">
            Built for Zero Liability, Full Statutory Compliance
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-4 leading-relaxed font-normal text-pretty">
            The biggest hesitation when hiring an automation specialist is risk: data leaks, model hallucinations, and silent pipeline failures. Techfusion Automata operates under strict South African statutes with formal legal governance.
          </p>
        </div>

        {/* 4 Statutory Framework Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {legalFrameworks.map((fw) => (
            <Link
              key={fw.tabId}
              href={`/legal#${fw.tabId}`}
              className="group p-6 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 hover:border-zinc-600 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white">
                    {fw.icon}
                  </div>
                  <span className="text-[11px] font-mono text-zinc-300 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
                    {fw.statute}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-zinc-200 transition-colors">
                  {fw.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                  {fw.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
                <span>{fw.badge}</span>
                <span className="inline-flex items-center gap-1">
                  Read Statutory Notice <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Corporate Transparency & Subtab Hub Entry */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1">
              Registered Operating Business
            </div>
            <div className="text-white font-semibold text-base sm:text-lg">
              Techfusion Automata (Pty) Ltd <span className="text-zinc-500 text-sm font-normal">• Reg: 2026/399837/07</span>
            </div>
            <div className="text-xs text-zinc-400 mt-1 max-w-xl font-sans leading-relaxed">
              <strong className="text-zinc-200">Techfusion Automata</strong> is a South African AI and workflow automation engineering company under <a href="https://techfusion-ventures.xyz" target="_blank" rel="noopener noreferrer" className="text-white underline">Techfusion Ventures</a>, deploying production-grade infrastructure globally.
            </div>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto shrink-0">
            <Button asChild className="w-full lg:w-auto h-auto whitespace-normal text-center bg-white hover:bg-zinc-200 text-black rounded-full text-xs font-semibold px-6 py-4 shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all">
              <Link href="/legal">
                Open Full Legal &amp; Regulatory Hub →
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};
