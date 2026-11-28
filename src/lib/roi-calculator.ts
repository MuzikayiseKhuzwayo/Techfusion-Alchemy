// src/lib/roi-calculator.ts

export type ScenarioMode = "conservative" | "realistic" | "aggressive";
export type CurrencyCode = "USD" | "ZAR" | "GBP" | "EUR";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  /** Conversion factor from 1 USD */
  rateFromUsd: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", label: "USD ($)", locale: "en-US", rateFromUsd: 1 },
  ZAR: { code: "ZAR", symbol: "R", label: "ZAR (R)", locale: "en-ZA", rateFromUsd: 18.5 },
  GBP: { code: "GBP", symbol: "£", label: "GBP (£)", locale: "en-GB", rateFromUsd: 0.79 },
  EUR: { code: "EUR", symbol: "€", label: "EUR (€)", locale: "de-DE", rateFromUsd: 0.92 },
};

export interface AutomationCalcInput {
  monthlyLeads: number;
  /** Monetary values are stored in the currently selected currency */
  avgDealValue: number;
  currentCloseRatePct: number;
  currentResponseMinutes: number;
  weeklyManualHours: number;
  hourlyLoadedCost: number;
  monthlyWebhookVolume: number;
  currentSilentFailurePct: number;
  pilotInvestment: number;
}

export interface AutomationCalcResult {
  sanitizedInput: AutomationCalcInput;
  scenario: ScenarioMode;
  /** Relative lift applied to close rate (e.g. 1.12 = +12%) */
  speedToLeadLiftMultiplier: number;
  /** Plain-English percentage improvement in qualified conversations / close rate */
  qualifiedLiftPct: number;
  projectedCloseRatePct: number;
  currentMonthlyRevenue: number;
  projectedMonthlyRevenue: number;
  monthlyRevenueUpside: number;
  annualRevenueUpside: number;
  automationEfficiencyPct: number;
  annualHoursSaved: number;
  annualLaborSaved: number;
  annualPreventedFailedRuns: number;
  annualRecoverableIncidents: number;
  annualSyncRecoverySavings: number;
  /** Direct operational cost savings (labor + prevented sync rework) */
  hardAnnualSavings: number;
  hardMonthlySavings: number;
  /** Combined 12-month estimate (hard savings + conservative revenue upside) */
  totalAnnualBenefit: number;
  totalMonthlyBenefit: number;
  pilotPaybackDays: number;
  hardSavingsPaybackDays: number;
  annualRoiMultiple: number;
}

const SCENARIO_PARAMS: Record<
  ScenarioMode,
  {
    maxRelativeCloseLift: number;
    laborAutomationRate: number;
    incidentImpactFactor: number;
    recoveryRate: number;
  }
> = {
  conservative: {
    maxRelativeCloseLift: 0.12,
    laborAutomationRate: 0.55,
    incidentImpactFactor: 0.08,
    recoveryRate: 0.95,
  },
  realistic: {
    maxRelativeCloseLift: 0.22,
    laborAutomationRate: 0.70,
    incidentImpactFactor: 0.12,
    recoveryRate: 0.98,
  },
  aggressive: {
    maxRelativeCloseLift: 0.35,
    laborAutomationRate: 0.85,
    incidentImpactFactor: 0.18,
    recoveryRate: 0.995,
  },
};

function clampFinite(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num) || Number.isNaN(num)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, num));
}

export function formatCurrencyValue(value: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const rounded = Math.round(value);
  if (currency === "ZAR") {
    return `R ${rounded.toLocaleString("en-ZA")}`;
  }
  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency: cfg.code,
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function convertMonetaryInputs(
  inputs: AutomationCalcInput,
  from: CurrencyCode,
  to: CurrencyCode
): AutomationCalcInput {
  if (from === to) return inputs;
  const ratio = CURRENCIES[to].rateFromUsd / CURRENCIES[from].rateFromUsd;
  const roundClean = (val: number, step: number) =>
    Math.max(0, Math.round((val * ratio) / step) * step);

  const dealStep = to === "ZAR" ? 500 : 50;
  const hourlyStep = to === "ZAR" ? 25 : 5;
  const pilotStep = to === "ZAR" ? 1000 : 100;

  return {
    ...inputs,
    avgDealValue: roundClean(inputs.avgDealValue, dealStep),
    hourlyLoadedCost: Math.max(1, roundClean(inputs.hourlyLoadedCost, hourlyStep)),
    pilotInvestment: Math.max(100, roundClean(inputs.pilotInvestment, pilotStep)),
  };
}

/**
 * Grounded B2B Automation & Operational ROI Estimator.
 * Separates hard cost reduction (manual admin hours + sync error recovery) from
 * conservative speed-to-lead revenue upside, parameterized by scenario optimism.
 */
export function calculateAutomationRoi(
  raw: Partial<AutomationCalcInput>,
  scenario: ScenarioMode = "conservative"
): AutomationCalcResult {
  const params = SCENARIO_PARAMS[scenario] ?? SCENARIO_PARAMS.conservative;

  const sanitizedInput: AutomationCalcInput = {
    monthlyLeads: Math.round(clampFinite(raw.monthlyLeads, 0, 1_000_000, 55)),
    avgDealValue: clampFinite(raw.avgDealValue, 0, 200_000_000, 2400),
    currentCloseRatePct: clampFinite(raw.currentCloseRatePct, 0, 100, 6),
    currentResponseMinutes: clampFinite(raw.currentResponseMinutes, 0.5, 100_000, 180),
    weeklyManualHours: clampFinite(raw.weeklyManualHours, 0, 10_000, 8),
    hourlyLoadedCost: clampFinite(raw.hourlyLoadedCost, 0, 100_000, 35),
    monthlyWebhookVolume: Math.round(clampFinite(raw.monthlyWebhookVolume, 0, 100_000_000, 2500)),
    currentSilentFailurePct: clampFinite(raw.currentSilentFailurePct, 0, 100, 2.5),
    pilotInvestment: clampFinite(raw.pilotInvestment, 100, 10_000_000, 3000),
  };

  // Response-time sensitivity curve (0.05 to 1.0): slower current replies have more room to improve
  let responseSensitivity = 1.0;
  if (sanitizedInput.currentResponseMinutes <= 1) {
    responseSensitivity = 0.05;
  } else if (sanitizedInput.currentResponseMinutes <= 5) {
    responseSensitivity = 0.2;
  } else if (sanitizedInput.currentResponseMinutes <= 30) {
    responseSensitivity = 0.45;
  } else if (sanitizedInput.currentResponseMinutes <= 120) {
    responseSensitivity = 0.7;
  } else {
    responseSensitivity = 1.0;
  }

  const relativeLift = params.maxRelativeCloseLift * responseSensitivity;
  const speedToLeadLiftMultiplier = Number((1 + relativeLift).toFixed(3));
  const qualifiedLiftPct = Number((relativeLift * 100).toFixed(1));

  const rawProjectedCloseRate = sanitizedInput.currentCloseRatePct * speedToLeadLiftMultiplier;
  const maxAllowedCloseRate = Math.max(sanitizedInput.currentCloseRatePct, 50);
  const projectedCloseRatePct = Number(
    Math.min(maxAllowedCloseRate, rawProjectedCloseRate).toFixed(2)
  );

  const currentMonthlyRevenue = Math.round(
    sanitizedInput.monthlyLeads *
      (sanitizedInput.currentCloseRatePct / 100) *
      sanitizedInput.avgDealValue
  );

  const projectedMonthlyRevenue = Math.round(
    sanitizedInput.monthlyLeads *
      (projectedCloseRatePct / 100) *
      sanitizedInput.avgDealValue
  );

  const monthlyRevenueUpside = Math.max(0, projectedMonthlyRevenue - currentMonthlyRevenue);
  const annualRevenueUpside = monthlyRevenueUpside * 12;

  // Hard Cost Reduction 1: Manual data entry / admin time reclaimed
  const automationEfficiencyPct = Math.round(params.laborAutomationRate * 100);
  const annualHoursSaved = Math.round(
    sanitizedInput.weeklyManualHours * 52 * params.laborAutomationRate
  );
  const annualLaborSaved = Math.round(annualHoursSaved * sanitizedInput.hourlyLoadedCost);

  // Hard Cost Reduction 2: Prevented lost leads & sync errors (automated recovery)
  // Only a subset of dropped syncs require manual ops reconciliation (~8-18% depending on scenario)
  const annualPreventedFailedRuns = Math.round(
    sanitizedInput.monthlyWebhookVolume *
      12 *
      (sanitizedInput.currentSilentFailurePct / 100) *
      params.recoveryRate
  );
  const annualRecoverableIncidents = Math.round(
    annualPreventedFailedRuns * params.incidentImpactFactor
  );
  // Each manual reconciliation incident takes ~20 minutes of staff time
  const reconciliationCostPerIncident = sanitizedInput.hourlyLoadedCost * (20 / 60);
  const annualSyncRecoverySavings = Math.round(
    annualRecoverableIncidents * reconciliationCostPerIncident
  );

  const hardAnnualSavings = annualLaborSaved + annualSyncRecoverySavings;
  const hardMonthlySavings = Math.round(hardAnnualSavings / 12);

  const totalAnnualBenefit = hardAnnualSavings + annualRevenueUpside;
  const totalMonthlyBenefit = Math.round(totalAnnualBenefit / 12);

  const dailyTotalBenefit = totalAnnualBenefit / 365;
  const pilotPaybackDays =
    dailyTotalBenefit > 0
      ? Math.max(1, Math.min(365, Math.round(sanitizedInput.pilotInvestment / dailyTotalBenefit)))
      : 365;

  const dailyHardSavings = hardAnnualSavings / 365;
  const hardSavingsPaybackDays =
    dailyHardSavings > 0
      ? Math.max(1, Math.min(365, Math.round(sanitizedInput.pilotInvestment / dailyHardSavings)))
      : 365;

  const annualRoiMultiple = Number(
    (totalAnnualBenefit / Math.max(1, sanitizedInput.pilotInvestment)).toFixed(1)
  );

  return {
    sanitizedInput,
    scenario,
    speedToLeadLiftMultiplier,
    qualifiedLiftPct,
    projectedCloseRatePct,
    currentMonthlyRevenue,
    projectedMonthlyRevenue,
    monthlyRevenueUpside,
    annualRevenueUpside,
    automationEfficiencyPct,
    annualHoursSaved,
    annualLaborSaved,
    annualPreventedFailedRuns,
    annualRecoverableIncidents,
    annualSyncRecoverySavings,
    hardAnnualSavings,
    hardMonthlySavings,
    totalAnnualBenefit,
    totalMonthlyBenefit,
    pilotPaybackDays,
    hardSavingsPaybackDays,
    annualRoiMultiple,
  };
}
