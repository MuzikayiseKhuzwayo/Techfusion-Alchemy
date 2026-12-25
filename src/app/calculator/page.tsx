"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Calculator,
  Clock,
  ShieldCheck,
  TrendingUp,
  Copy,
  Check,
  BookOpen,
  Code2,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  Mail,
  CheckCircle2,
  Award,
  Printer,
  ArrowRight,
} from "lucide-react";
import { AnimatedSection } from "@/components/magic/animated-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  calculateAutomationRoi,
  convertMonetaryInputs,
  formatCurrencyValue,
  CURRENCIES,
  type AutomationCalcInput,
  type CurrencyCode,
  type ScenarioMode,
} from "@/lib/roi-calculator";
import { getCalendlyUrl } from "@/lib/site-config";
import { AlchemyCallout } from "@/components/research/AlchemyCallout";
import { trackEvent } from "@/lib/analytics";

interface PresetScenario {
  id: string;
  label: string;
  badge: string;
  /** Baseline values defined in USD; converted automatically when switching currency */
  valuesUsd: AutomationCalcInput;
  benchmark: {
    summary: string;
    attribution: string;
  };
  blueprintSteps: string[];
}

const PRESETS: PresetScenario[] = [
  {
    id: "b2b-sales",
    label: "High-Ticket B2B / Real Estate",
    badge: "Fast Lead Follow-Up",
    valuesUsd: {
      monthlyLeads: 55,
      avgDealValue: 2400,
      currentCloseRatePct: 6,
      currentResponseMinutes: 180,
      weeklyManualHours: 8,
      hourlyLoadedCost: 35,
      monthlyWebhookVolume: 2500,
      currentSilentFailurePct: 2.5,
      pilotInvestment: 3000,
    },
    benchmark: {
      summary:
        "Delivered 7 interconnected production automation & data subsystems for Dubstrata with 100% practical completion, a 5.0/5.0 rating, and 99.5%+ managed uptime, plus automated email-to-QuickBooks invoicing for Levatus i Norden AB.",
      attribution: "Verified production handovers & signed client reference (4 Nov 2026)",
    },
    blueprintSteps: [
      "Inbound enquiry (Web form, WhatsApp, or Email) captured with instant CRM deduplication",
      "Automated <60s personalised reply + calendar booking link sent to qualified prospects",
      "Failed CRM/API syncs queued and replayed automatically with ops alert on persistent errors",
      "Weekly executive digest showing response times, booked calls, and recovered leads",
    ],
  },
  {
    id: "vision-oms",
    label: "Enterprise Logistics & Vision OMS",
    badge: "PO & Invoice PDF Entry",
    valuesUsd: {
      monthlyLeads: 25,
      avgDealValue: 4500,
      currentCloseRatePct: 10,
      currentResponseMinutes: 90,
      weeklyManualHours: 16,
      hourlyLoadedCost: 38,
      monthlyWebhookVolume: 8000,
      currentSilentFailurePct: 3.0,
      pilotInvestment: 4500,
    },
    benchmark: {
      summary:
        "Replaced spreadsheet-driven purchase order intake for Henry Cumines Pty Ltd (Ulysses Group), cutting supplier reconciliation from up to 3 business days down to minutes.",
      attribution: "Signed Reference: Dave Leng, UCS Global (3 Nov 2026)",
    },
    blueprintSteps: [
      "Supplier PDFs and email attachments ingested automatically from shared ops inbox",
      "Structured line-item extraction validated against your live SKU & pricing catalogue",
      "Exceptions flagged for 1-click human review; clean orders drafted directly in ERP/OMS",
      "Automatic retry queue ensures zero dropped orders during ERP or API timeouts",
    ],
  },
  {
    id: "saas-onboarding",
    label: "Agency / SaaS Onboarding",
    badge: "Intake & CRM Sync",
    valuesUsd: {
      monthlyLeads: 90,
      avgDealValue: 1600,
      currentCloseRatePct: 7,
      currentResponseMinutes: 120,
      weeklyManualHours: 10,
      hourlyLoadedCost: 40,
      monthlyWebhookVolume: 4500,
      currentSilentFailurePct: 2.2,
      pilotInvestment: 3000,
    },
    benchmark: {
      summary:
        "Engineered automated Drive-to-e-signature client onboarding and multi-platform CRM/analytics sync for Digital Authority Partners (PerformanceX), eliminating manual intake transcription.",
      attribution: "Reference: Michael Reddy, Partner & Executive, Digital Authority Partners",
    },
    blueprintSteps: [
      "Signed proposal triggers automatic workspace, folder, and billing setup in under 60 seconds",
      "Client intake forms parsed and synced cleanly to CRM, project tracker, and reporting views",
      "Automated follow-up nudges for missing onboarding assets without account manager chasing",
      "Built-in error recovery prevents half-provisioned accounts when third-party APIs hiccup",
    ],
  },
];

const SCENARIO_OPTIONS: Array<{ id: ScenarioMode; label: string; hint: string }> = [
  { id: "conservative", label: "Conservative", hint: "Default — grounded baseline" },
  { id: "realistic", label: "Realistic", hint: "Typical 90-day steady state" },
  { id: "aggressive", label: "Aggressive", hint: "High-volume, full adoption" },
];

const CURRENCY_ORDER: CurrencyCode[] = ["USD", "ZAR", "GBP", "EUR"];

const CALCULATOR_EMBED_SNIPPET = `<iframe src="https://techfusion-automata.xyz/calculator" width="100%" height="820" style="border:1px solid #27272a;border-radius:16px;background:#000000;" loading="lazy" title="Techfusion Automata B2B Automation ROI Calculator"></iframe>
<p style="font-size:12px;color:#71717a;margin-top:6px;font-family:system-ui,sans-serif;">
  Interactive ROI Calculator by <a href="https://techfusion-automata.xyz/calculator" target="_blank" rel="noopener" style="color:#ffffff;text-decoration:underline;">Techfusion Automata</a> (<a href="https://techfusion-automata.xyz/research" target="_blank" rel="noopener" style="color:#ffffff;text-decoration:underline;">Verified Delivery Evidence</a>)
</p>`;

function formatDurationHint(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return "Instant";
  if (minutes < 60) return `${Math.round(minutes)} min`;
  const hours = minutes / 60;
  if (hours < 24) return `${hours % 1 === 0 ? hours.toFixed(0) : hours.toFixed(1)} hrs`;
  const days = hours / 24;
  return `${days % 1 === 0 ? days.toFixed(0) : days.toFixed(1)} days`;
}

function formatDaysLabel(days: number): string {
  return days === 1 ? "~1 day" : `~${days} days`;
}

export default function CalculatorPage() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [scenario, setScenario] = useState<ScenarioMode>("conservative");
  const [activePresetId, setActivePresetId] = useState<string>(PRESETS[0].id);
  const [inputs, setInputs] = useState<AutomationCalcInput>(PRESETS[0].valuesUsd);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Mid-funnel lead capture state
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadCompany, setLeadCompany] = useState("");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);

  // Discreet publisher embed drawer (only shown when linked from footer ?embed=1)
  const [showEmbedSection, setShowEmbedSection] = useState(false);
  const [embedCopied, setEmbedCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("embed") === "1" || window.location.hash === "#embed") {
      setShowEmbedSection(true);
    }
  }, []);

  const result = useMemo(() => calculateAutomationRoi(inputs, scenario), [inputs, scenario]);

  const activePreset = useMemo(
    () => PRESETS.find((p) => p.id === activePresetId) ?? PRESETS[0],
    [activePresetId]
  );

  const fmt = (val: number) => formatCurrencyValue(val, currency);

  const handleFieldChange = (field: keyof AutomationCalcInput, rawValue: string) => {
    const parsed = rawValue === "" ? 0 : Number(rawValue);
    setInputs((prev) => ({
      ...prev,
      [field]: Number.isFinite(parsed) ? parsed : 0,
    }));
  };

  const applyPreset = (preset: PresetScenario) => {
    setActivePresetId(preset.id);
    setInputs(convertMonetaryInputs(preset.valuesUsd, "USD", currency));
    trackEvent("calculator_preset_selected", { preset_id: preset.id, currency });
  };

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    if (nextCurrency === currency) return;
    setInputs((prev) => convertMonetaryInputs(prev, currency, nextCurrency));
    setCurrency(nextCurrency);
    trackEvent("calculator_currency_changed", { currency: nextCurrency });
  };

  const handleScenarioChange = (nextScenario: ScenarioMode) => {
    setScenario(nextScenario);
    trackEvent("calculator_scenario_changed", { scenario: nextScenario });
  };

  const summaryPlainText = useMemo(() => {
    return [
      `Techfusion Automata — 12-Month Automation Impact Estimate (${activePreset.label} | ${scenario.toUpperCase()} | ${currency})`,
      `Inputs: ${result.sanitizedInput.monthlyLeads} leads/mo, ${fmt(result.sanitizedInput.avgDealValue)} avg deal, ${formatDurationHint(result.sanitizedInput.currentResponseMinutes)} reply time, ${result.sanitizedInput.weeklyManualHours} hrs/wk manual admin @ ${fmt(result.sanitizedInput.hourlyLoadedCost)}/hr, ${fmt(result.sanitizedInput.pilotInvestment)} 5-day pilot.`,
      `Hard Cost Reduction: ${fmt(result.hardAnnualSavings)}/yr (${result.annualHoursSaved.toLocaleString()} admin hrs reclaimed + ${result.annualRecoverableIncidents.toLocaleString()} prevented sync/order errors).`,
      `Estimated Revenue Upside: +${fmt(result.annualRevenueUpside)}/yr (+${result.qualifiedLiftPct}% conversion lift from faster follow-up).`,
      `Combined 12-Month Estimate: ${fmt(result.totalAnnualBenefit)}/yr (${result.annualRoiMultiple}x ROI, ${formatDaysLabel(result.pilotPaybackDays)} payback).`,
    ].join("\n");
  }, [activePreset.label, scenario, currency, result]);

  const prefilledCalendlyHref = useMemo(() => {
    const scopeSummary = `${activePreset.label} (${currency}, ${scenario}) | ${result.sanitizedInput.monthlyLeads} leads/mo, ${fmt(result.sanitizedInput.avgDealValue)} deal, ${result.sanitizedInput.weeklyManualHours} manual hrs/wk | Est. ${fmt(result.hardAnnualSavings)}/yr hard savings + ${fmt(result.annualRevenueUpside)}/yr upside`;
    return getCalendlyUrl("calculator_results_cta", {
      a1: scopeSummary.slice(0, 240),
    });
  }, [activePreset.label, currency, scenario, result]);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError(null);
    setLeadSubmitting(true);

    try {
      const response = await fetch("/api/calculator-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: leadEmail,
          name: leadName || undefined,
          company: leadCompany || undefined,
          presetLabel: activePreset.label,
          currency,
          scenario,
          summaryText: summaryPlainText,
          pilotInvestmentFormatted: fmt(result.sanitizedInput.pilotInvestment),
          totalAnnualBenefitFormatted: fmt(result.totalAnnualBenefit),
          hardAnnualSavingsFormatted: fmt(result.hardAnnualSavings),
          annualRevenueUpsideFormatted: fmt(result.annualRevenueUpside),
          annualRoiMultiple: result.annualRoiMultiple,
          pilotPaybackDays: result.pilotPaybackDays,
        }),
      });

      const payload = await response.json();
      if (!response.ok || payload.status !== "success") {
        setLeadError(payload.message || "Please check your email address and try again.");
        return;
      }

      setLeadSubmitted(true);
      trackEvent("calculator_blueprint_requested", {
        preset_id: activePreset.id,
        currency,
        scenario,
        annual_roi_multiple: result.annualRoiMultiple,
      });
    } catch {
      setLeadError("Network error while saving your breakdown. Please try again.");
    } finally {
      setLeadSubmitting(false);
    }
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(summaryPlainText);
    setSummaryCopied(true);
    setTimeout(() => setSummaryCopied(false), 2500);
  };

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(CALCULATOR_EMBED_SNIPPET);
    setEmbedCopied(true);
    trackEvent("calculator_embed_copied", { page: "/calculator" });
    setTimeout(() => setEmbedCopied(false), 2500);
  };

  return (
    <div className="bg-black text-zinc-200 min-h-screen pt-28 pb-24 overflow-x-hidden">
      <AnimatedSection className="py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-300 text-xs font-mono mb-5">
              <Calculator className="w-3.5 h-3.5 text-white shrink-0" />
              <span className="whitespace-nowrap">Interactive ROI Estimator • Zero Login</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.15] text-white mb-4 text-balance">
              See What Slow Lead Follow-Ups, Manual Data Entry &amp; Silent Tech Failures Cost Your Business
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans text-pretty">
              Plug in five numbers you already know to estimate direct admin cost savings and conservative revenue upside before scoping a 5-day pilot sprint. Backed by{" "}
              <Link href="/research" className="text-white underline underline-offset-4 hover:text-zinc-300">
                verified client delivery evidence
              </Link>
              .
            </p>
          </div>

          {/* Deterministic ROI Formula & CFO-Conservative Baseline */}
          <section
            aria-labelledby="roi-formula-heading"
            className="max-w-4xl mx-auto mb-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="roi-formula-heading"
                className="text-xs font-mono uppercase tracking-wider text-emerald-400"
              >
                Deterministic Workflow ROI Formula
              </h2>
              <span className="text-[11px] font-mono text-zinc-400">
                CFO-Conservative Baseline Default
              </span>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-black px-4 py-3 overflow-x-auto">
              <code className="font-mono text-xs sm:text-sm text-emerald-300 whitespace-nowrap">
                ROI (%) = ((Annual Labour Saved + Rework Error Avoidance + Speed-to-Lead Uplift) - First-Year Investment) / First-Year Investment * 100
              </code>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              <strong className="text-white">CFO-Conservative Baseline:</strong> Our default{" "}
              <span className="text-zinc-100 font-medium">Conservative</span> profile separates
              hard operational savings (manual labour reclaimed + rework error avoidance) from
              variable speed-to-lead revenue upside so finance teams can underwrite payback on hard
              costs alone—anchored by our signed{" "}
              <strong className="text-white">Henry Cumines Pty Ltd / UCS Global</strong> reference
              (Dave Leng, 3 Nov 2026), where Vision OMS automation compressed supplier purchase
              order reconciliation from up to{" "}
              <span className="text-white font-medium">3 business days down to minutes</span>.
            </p>
          </section>

          {/* Preset Selector Bar */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10" role="group" aria-label="Industry workflow presets">
            {PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => applyPreset(preset)}
                  className={`inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full border text-xs font-mono transition-colors ${
                    isSelected
                      ? "bg-white text-black border-white font-semibold"
                      : "bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  <span>{preset.label}</span>
                  <span
                    className={`whitespace-nowrap text-[11px] px-2 py-0.5 rounded-full ${
                      isSelected ? "bg-black/15 text-black" : "bg-zinc-900 text-zinc-400"
                    }`}
                  >
                    {preset.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Main Calculator Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: 5 Simple Business Inputs + Currency Switcher + Advanced Toggle */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                <div>
                  <span className="text-xs font-mono text-zinc-400 block">
                    Step 1 — Your Numbers
                  </span>
                  <h2 className="text-lg font-semibold text-white">
                    Current Operational Baseline
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => applyPreset(activePreset)}
                  className="text-xs font-mono text-zinc-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  title="Reset inputs to selected preset"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>

              {/* Currency Switcher */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-zinc-400 block">Currency</span>
                <div
                  className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-black border border-zinc-800"
                  role="group"
                  aria-label="Select currency"
                >
                  {CURRENCY_ORDER.map((code) => {
                    const active = currency === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleCurrencyChange(code)}
                        className={`py-1.5 px-2 rounded-lg text-xs font-mono transition-colors ${
                          active
                            ? "bg-white text-black font-semibold"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {CURRENCIES[code].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5 Core Plain-English Inputs */}
              <div className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label htmlFor="monthlyLeads" className="font-medium text-zinc-200 block text-sm">
                    Monthly leads or enquiries
                  </label>
                  <Input
                    id="monthlyLeads"
                    type="number"
                    min={0}
                    max={1000000}
                    value={inputs.monthlyLeads}
                    onChange={(e) => handleFieldChange("monthlyLeads", e.target.value)}
                    className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="avgDealValue" className="font-medium text-zinc-200 block text-sm">
                    Average deal or invoice value ({CURRENCIES[currency].symbol})
                  </label>
                  <Input
                    id="avgDealValue"
                    type="number"
                    min={0}
                    max={200000000}
                    step={currency === "ZAR" ? 500 : 100}
                    value={inputs.avgDealValue}
                    onChange={(e) => handleFieldChange("avgDealValue", e.target.value)}
                    className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="currentResponseMinutes"
                      className="font-medium text-zinc-200 block text-sm"
                    >
                      How long it takes your team to reply (minutes)
                    </label>
                    <span className="font-mono text-zinc-400 tabular-nums shrink-0">
                      {formatDurationHint(inputs.currentResponseMinutes)}
                    </span>
                  </div>
                  <Input
                    id="currentResponseMinutes"
                    type="number"
                    min={0.5}
                    max={100000}
                    value={inputs.currentResponseMinutes}
                    onChange={(e) => handleFieldChange("currentResponseMinutes", e.target.value)}
                    className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="weeklyManualHours"
                    className="font-medium text-zinc-200 block text-sm"
                  >
                    Hours/week spent copying PDFs, emails, or CRM updates
                  </label>
                  <Input
                    id="weeklyManualHours"
                    type="number"
                    min={0}
                    max={10000}
                    value={inputs.weeklyManualHours}
                    onChange={(e) => handleFieldChange("weeklyManualHours", e.target.value)}
                    className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="hourlyLoadedCost"
                    className="font-medium text-zinc-200 block text-sm"
                  >
                    Average hourly staff cost ({CURRENCIES[currency].symbol}/hr)
                  </label>
                  <Input
                    id="hourlyLoadedCost"
                    type="number"
                    min={0}
                    max={100000}
                    step={currency === "ZAR" ? 25 : 5}
                    value={inputs.hourlyLoadedCost}
                    onChange={(e) => handleFieldChange("hourlyLoadedCost", e.target.value)}
                    className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                  />
                </div>
              </div>

              {/* Collapsible Advanced Automation / Sync Settings */}
              <div className="pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  aria-expanded={showAdvanced}
                  aria-controls="advanced-calculator-settings"
                  onClick={() => setShowAdvanced((prev) => !prev)}
                  className="w-full flex items-center justify-between text-xs font-mono text-zinc-300 hover:text-white py-1.5 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
                    Advanced Automation &amp; Sync Settings
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-400 transition-transform ${
                      showAdvanced ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showAdvanced && (
                  <div
                    id="advanced-calculator-settings"
                    className="mt-4 pt-4 border-t border-zinc-900 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"
                  >
                    <div className="space-y-1.5">
                      <label htmlFor="currentCloseRatePct" className="text-zinc-300 block">
                        Current lead-to-close rate (%)
                      </label>
                      <Input
                        id="currentCloseRatePct"
                        type="number"
                        step="0.5"
                        min={0}
                        max={100}
                        value={inputs.currentCloseRatePct}
                        onChange={(e) => handleFieldChange("currentCloseRatePct", e.target.value)}
                        className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="pilotInvestment" className="text-zinc-300 block">
                        5-Day Pilot Sprint budget ({CURRENCIES[currency].symbol})
                      </label>
                      <Input
                        id="pilotInvestment"
                        type="number"
                        min={100}
                        max={10000000}
                        step={currency === "ZAR" ? 1000 : 250}
                        value={inputs.pilotInvestment}
                        onChange={(e) => handleFieldChange("pilotInvestment", e.target.value)}
                        className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="monthlyWebhookVolume" className="text-zinc-300 block">
                        Monthly automated syncs / webhooks
                      </label>
                      <Input
                        id="monthlyWebhookVolume"
                        type="number"
                        min={0}
                        max={100000000}
                        value={inputs.monthlyWebhookVolume}
                        onChange={(e) => handleFieldChange("monthlyWebhookVolume", e.target.value)}
                        className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="currentSilentFailurePct" className="text-zinc-300 block">
                        Estimated silent sync drop rate (%)
                      </label>
                      <Input
                        id="currentSilentFailurePct"
                        type="number"
                        step="0.1"
                        min={0}
                        max={100}
                        value={inputs.currentSilentFailurePct}
                        onChange={(e) =>
                          handleFieldChange("currentSilentFailurePct", e.target.value)
                        }
                        className="bg-zinc-900 border-zinc-800 text-white font-mono tabular-nums"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: 12-Month Financial Impact Estimate */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-zinc-700 bg-zinc-950 space-y-6">
              {/* Header + Optimism Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <span className="text-xs font-mono text-zinc-400 block">
                    Step 2 — Grounded Estimate
                  </span>
                  <h2 className="text-lg sm:text-xl font-semibold text-white">
                    12-Month Financial Impact Estimate
                  </h2>
                </div>
                <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-300 tabular-nums whitespace-nowrap shrink-0 self-start sm:self-auto">
                  Payback: {formatDaysLabel(result.pilotPaybackDays)} ({result.annualRoiMultiple}x ROI)
                </span>
              </div>

              {/* Conservative | Realistic | Aggressive Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-mono text-zinc-400">Assumption profile:</span>
                <div
                  className="inline-grid grid-cols-3 gap-1 p-1 rounded-xl bg-black border border-zinc-800"
                  role="group"
                  aria-label="Select projection optimism"
                >
                  {SCENARIO_OPTIONS.map((opt) => {
                    const active = scenario === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleScenarioChange(opt.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                          active
                            ? "bg-white text-black font-semibold"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hero KPI Summary */}
              <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-zinc-400">
                    Combined 12-Month Impact (Hard Savings + Revenue Upside)
                  </div>
                  <div className="text-3xl sm:text-4xl font-semibold text-white font-mono tabular-nums mt-1">
                    {fmt(result.totalAnnualBenefit)}
                    <span className="text-sm font-normal text-zinc-400"> / year</span>
                  </div>
                  <div className="text-xs text-zinc-400 mt-1 tabular-nums">
                    Against {fmt(result.sanitizedInput.pilotInvestment)} 5-Day Pilot Sprint
                  </div>
                </div>
                <div className="text-left sm:text-right font-mono tabular-nums">
                  <div className="text-xs text-zinc-400">Estimated Monthly Impact</div>
                  <div className="text-lg font-semibold text-emerald-400">
                    +{fmt(result.totalMonthlyBenefit)}/mo
                  </div>
                </div>
              </div>

              {/* Tier 1: Hard Cost Reduction (Shown First) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-400 font-semibold">
                    A. Hard Cost Reduction (Direct Operational Savings)
                  </span>
                  <span className="text-white font-semibold tabular-nums">
                    {fmt(result.hardAnnualSavings)}/yr
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-semibold text-white text-sm flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Manual Data Entry &amp; Admin Reclaimed</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Reclaims{" "}
                      <strong className="text-zinc-200 tabular-nums">
                        {result.annualHoursSaved.toLocaleString()} staff hours/year
                      </strong>{" "}
                      ({result.automationEfficiencyPct}% of weekly PDF, email, and CRM keying).
                    </p>
                  </div>
                  <div className="font-mono font-semibold text-white text-sm tabular-nums shrink-0">
                    +{fmt(result.annualLaborSaved)}/yr
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-semibold text-white text-sm flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Prevented Lost Leads &amp; Sync Errors (Automated Recovery)</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Automatically catches and replays failed CRM/order syncs so enquiries don&apos;t silently disappear—avoiding{" "}
                      <strong className="text-zinc-200 tabular-nums">
                        ~{result.annualRecoverableIncidents.toLocaleString()} manual rework incidents/yr
                      </strong>
                      .
                    </p>
                  </div>
                  <div className="font-mono font-semibold text-white text-sm tabular-nums shrink-0">
                    +{fmt(result.annualSyncRecoverySavings)}/yr
                  </div>
                </div>
              </div>

              {/* Tier 2: Estimated Revenue Upside (Clearly Separated) */}
              <div className="space-y-3 pt-2 border-t border-zinc-900">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-300 font-semibold">
                    B. Estimated Revenue Upside (Variable Growth Projection)
                  </span>
                  <span className="text-white font-semibold tabular-nums">
                    +{fmt(result.annualRevenueUpside)}/yr
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/80 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-semibold text-white text-sm flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-zinc-300 shrink-0" />
                      <span>Faster Lead Follow-Up Upside</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Replying in under 60 seconds vs.{" "}
                      {formatDurationHint(result.sanitizedInput.currentResponseMinutes)} models a{" "}
                      <strong className="text-zinc-200 tabular-nums">
                        +{result.qualifiedLiftPct}%
                      </strong>{" "}
                      net conversion lift ({result.sanitizedInput.currentCloseRatePct}% →{" "}
                      <strong className="text-zinc-200 tabular-nums">
                        {result.projectedCloseRatePct}%
                      </strong>
                      ). Hard savings alone cover the pilot in{" "}
                      <span className="text-zinc-200 tabular-nums">
                        {formatDaysLabel(result.hardSavingsPaybackDays)}
                      </span>
                      .
                    </p>
                  </div>
                  <div className="font-mono font-semibold text-white text-sm tabular-nums shrink-0">
                    +{fmt(result.annualRevenueUpside)}/yr
                  </div>
                </div>
              </div>

              {/* Inline Verified Proof Box (Tailored to Selected Preset) */}
              <div className="p-4 rounded-xl bg-black border border-zinc-800 flex items-start gap-3">
                <Award className="w-4 h-4 text-zinc-300 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="text-zinc-300">
                    <strong className="text-white">Real-world benchmark:</strong>{" "}
                    {activePreset.benchmark.summary}
                  </p>
                  <p className="text-zinc-400 font-mono mt-1">
                    {activePreset.benchmark.attribution} •{" "}
                    <Link href="/research" className="text-zinc-200 underline hover:text-white">
                      Read full evidence
                    </Link>
                  </p>
                </div>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="pt-4 border-t border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  asChild
                  size="lg"
                  className="w-full min-w-0 bg-white hover:bg-zinc-200 text-black font-semibold rounded-full text-xs sm:text-sm py-5 px-4 whitespace-normal text-center h-auto"
                >
                  <Link href={prefilledCalendlyHref} target="_blank" rel="noopener noreferrer">
                    <span>Book 30-Min Scoping Call</span>
                    <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  aria-expanded={showEmailForm}
                  aria-controls="email-blueprint-panel"
                  onClick={() => setShowEmailForm((prev) => !prev)}
                  className="w-full min-w-0 border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 rounded-full text-xs sm:text-sm py-5 px-4 whitespace-normal text-center h-auto"
                >
                  <Mail className="w-4 h-4 mr-1.5 shrink-0" />
                  <span>Email Breakdown + Blueprint</span>
                </Button>
              </div>

              {/* Mid-Funnel Low-Friction Lead Capture Panel */}
              {showEmailForm && (
                <div
                  id="email-blueprint-panel"
                  className="p-5 rounded-xl bg-black border border-zinc-700 space-y-4"
                >
                  {!leadSubmitted ? (
                    <form onSubmit={handleLeadSubmit} className="space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          Get Your 1-Page ROI Summary + Sample {activePreset.label} Blueprint
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1">
                          Not ready for a call yet? Drop your work email and we&apos;ll send your exact numbers and a sample workflow diagram you can share with your ops lead or CFO.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="sm:col-span-2 space-y-1">
                          <label htmlFor="leadEmail" className="text-zinc-300 font-medium block">
                            Work email <span className="text-zinc-500">(required)</span>
                          </label>
                          <Input
                            id="leadEmail"
                            type="email"
                            required
                            placeholder="you@company.com"
                            value={leadEmail}
                            onChange={(e) => setLeadEmail(e.target.value)}
                            className="bg-zinc-950 border-zinc-800 text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="leadName" className="text-zinc-300 font-medium block">
                            Your name <span className="text-zinc-500">(optional)</span>
                          </label>
                          <Input
                            id="leadName"
                            type="text"
                            placeholder="e.g. Sarah"
                            value={leadName}
                            onChange={(e) => setLeadName(e.target.value)}
                            className="bg-zinc-950 border-zinc-800 text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="leadCompany" className="text-zinc-300 font-medium block">
                            Company <span className="text-zinc-500">(optional)</span>
                          </label>
                          <Input
                            id="leadCompany"
                            type="text"
                            placeholder="e.g. Apex Logistics"
                            value={leadCompany}
                            onChange={(e) => setLeadCompany(e.target.value)}
                            className="bg-zinc-950 border-zinc-800 text-white"
                          />
                        </div>
                      </div>

                      {leadError && (
                        <p className="text-xs text-red-400" role="alert">
                          {leadError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[11px] text-zinc-400">
                          POPIA compliant • Zero spam • Unsubscribe anytime
                        </span>
                        <Button
                          type="submit"
                          disabled={leadSubmitting}
                          className="bg-white hover:bg-zinc-200 text-black font-semibold rounded-full text-xs px-5"
                        >
                          {leadSubmitting ? "Preparing Blueprint..." : "Send My Breakdown + Blueprint"}
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <h3 className="text-sm font-semibold text-white">
                            Saved — Your {activePreset.label} Summary &amp; Sample Blueprint
                          </h3>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            We&apos;ve logged your breakdown for <strong className="text-zinc-200">{leadEmail}</strong>. You can also copy or print your 1-page summary right now:
                          </p>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 space-y-2">
                        <div className="text-[11px] font-mono text-zinc-400 uppercase">
                          Sample 4-Step Architecture — {activePreset.label}
                        </div>
                        <ol className="space-y-1.5 text-xs text-zinc-300 list-decimal list-inside">
                          {activePreset.blueprintSteps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-white transition-colors"
                        >
                          {summaryCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Copied CFO Summary</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy CFO Summary</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-white transition-colors"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print / Save PDF</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Subtle Methodology Link */}
              <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                <span>Calendly pre-fills your numbers so you don&apos;t have to repeat them.</span>
                <Link
                  href="/research"
                  className="inline-flex items-center gap-1 text-zinc-200 hover:text-white underline underline-offset-4 shrink-0 ml-3"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Methodology
                </Link>
              </div>
            </div>
          </div>

          {/* Discreet Publisher Embed Drawer (Only visible when opened from Footer "Embed Calculator") */}
          {showEmbedSection && (
            <div
              id="embed"
              className="mt-12 p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono text-zinc-400 block">
                    Publisher &amp; Resource Embed
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-1">
                    Embed This Calculator on Your Site
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmbed}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-white transition-colors"
                >
                  {embedCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied Embed Snippet</span>
                    </>
                  ) : (
                    <>
                      <Code2 className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Copy HTML Embed Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-[11px] font-mono text-zinc-300 overflow-x-auto whitespace-pre-wrap bg-black p-3.5 rounded-xl border border-zinc-800">
                {CALCULATOR_EMBED_SNIPPET}
              </pre>
            </div>
          )}

          <div className="mt-12">
            <AlchemyCallout
              campaign="roi_calculator"
              medium="calculator"
              heading="Want Both Faster Inbound Conversion and Self-Serve Outbound Lead Flow?"
              body="Use the Architecture Session above for custom done-for-you speed-to-lead and CRM automation. If you want a self-serve multichannel outbound engine that protects your email and social sender health automatically, explore Alchemy by Techfusion Automata."
              ctaLabel="Explore Alchemy"
            />
          </div>

          {/* Calculator FAQ (Matches FAQPage JSON-LD in layout.tsx) */}
          <section
            aria-labelledby="calculator-faq-heading"
            className="mt-14 pt-10 border-t border-zinc-800 space-y-5"
          >
            <h2
              id="calculator-faq-heading"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-white"
            >
              Calculator Methodology &amp; Frequently Asked Questions
            </h2>
            <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
                <dt className="text-sm font-semibold text-white">
                  Are the outputs from the Techfusion Automata ROI Calculator guaranteed?
                </dt>
                <dd className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  No. The calculator is an illustrative deterministic scenario-modelling tool based on your own operational inputs and conservative/base/upside assumptions. Actual commercial outcomes depend on your sales process, CRM hygiene, and implementation scope.
                </dd>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
                <dt className="text-sm font-semibold text-white">
                  Which currencies does the B2B Automation ROI Calculator support?
                </dt>
                <dd className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  The calculator supports live switching across USD, ZAR, GBP, and EUR, automatically converting baseline pilot assumptions and displaying monthly savings, annualised net ROI, and payback period.
                </dd>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
                <dt className="text-sm font-semibold text-white">
                  What baseline pilot investment does the calculator assume?
                </dt>
                <dd className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  The interactive model defaults to USD 2,500–3,500 (or USD 4,500 for multi-stage Vision OMS presets) as an illustrative pilot baseline. Exact engagement pricing is confirmed via a written Statement of Work after a free 30-minute Architecture Session.
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </AnimatedSection>
    </div>
  );
}
