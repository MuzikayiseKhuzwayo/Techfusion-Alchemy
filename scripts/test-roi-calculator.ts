// scripts/test-roi-calculator.ts
import assert from 'node:assert/strict';
import { calculateAutomationRoi, convertMonetaryInputs } from '../src/lib/roi-calculator';

function assertAllFinite(res: ReturnType<typeof calculateAutomationRoi>, label: string) {
  for (const [k, v] of Object.entries(res)) {
    if (typeof v === 'number') {
      assert.equal(Number.isFinite(v), true, `[${label}] Field ${k} was not finite: ${v}`);
      assert.equal(Number.isNaN(v), false, `[${label}] Field ${k} was NaN`);
      assert.equal(v >= 0, true, `[${label}] Field ${k} was negative: ${v}`);
    }
  }
}

// 1. Conservative Default Baseline (must be believable: 4x-9x ROI, 30-65 day payback)
const conservative = calculateAutomationRoi(
  {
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
  'conservative'
);
assertAllFinite(conservative, 'conservative-baseline');
assert.equal(conservative.speedToLeadLiftMultiplier, 1.12);
assert.equal(conservative.projectedCloseRatePct, 6.72);
assert.ok(
  conservative.annualRoiMultiple >= 4 && conservative.annualRoiMultiple <= 9,
  `Expected grounded 4x-9x ROI, got ${conservative.annualRoiMultiple}x`
);
assert.ok(
  conservative.pilotPaybackDays >= 30 && conservative.pilotPaybackDays <= 65,
  `Expected grounded 30-65 day payback, got ${conservative.pilotPaybackDays} days`
);
assert.equal(
  conservative.hardAnnualSavings + conservative.annualRevenueUpside,
  conservative.totalAnnualBenefit
);

// 2. Scenario ordering: conservative < realistic < aggressive
const realistic = calculateAutomationRoi(conservative.sanitizedInput, 'realistic');
const aggressive = calculateAutomationRoi(conservative.sanitizedInput, 'aggressive');
assertAllFinite(realistic, 'realistic-baseline');
assertAllFinite(aggressive, 'aggressive-baseline');
assert.ok(realistic.totalAnnualBenefit > conservative.totalAnnualBenefit);
assert.ok(aggressive.totalAnnualBenefit > realistic.totalAnnualBenefit);

// 3. Currency conversion preserves ROI multiple approximately
const zarInputs = convertMonetaryInputs(conservative.sanitizedInput, 'USD', 'ZAR');
const zarResult = calculateAutomationRoi(zarInputs, 'conservative');
assertAllFinite(zarResult, 'zar-conversion');
assert.ok(
  Math.abs(zarResult.annualRoiMultiple - conservative.annualRoiMultiple) < 0.8,
  `Expected ZAR ROI (${zarResult.annualRoiMultiple}x) close to USD ROI (${conservative.annualRoiMultiple}x)`
);

// 4. Unusual Edge Case: All Zeroes
const allZero = calculateAutomationRoi({
  monthlyLeads: 0,
  avgDealValue: 0,
  currentCloseRatePct: 0,
  currentResponseMinutes: 0,
  weeklyManualHours: 0,
  hourlyLoadedCost: 0,
  monthlyWebhookVolume: 0,
  currentSilentFailurePct: 0,
  pilotInvestment: 0,
});
assertAllFinite(allZero, 'all-zero');
assert.equal(allZero.totalAnnualBenefit, 0);
assert.equal(allZero.pilotPaybackDays, 365);

// 5. Unusual Edge Case: Negative numbers, NaN, and Infinity
const negativeAndInvalid = calculateAutomationRoi({
  monthlyLeads: -500,
  avgDealValue: Number.NaN,
  currentCloseRatePct: -20,
  currentResponseMinutes: Number.NEGATIVE_INFINITY,
  weeklyManualHours: -40,
  hourlyLoadedCost: Number.POSITIVE_INFINITY,
  monthlyWebhookVolume: -1000,
  currentSilentFailurePct: 999,
  pilotInvestment: -3000,
});
assertAllFinite(negativeAndInvalid, 'negative-and-invalid');
assert.equal(negativeAndInvalid.sanitizedInput.currentSilentFailurePct, 100);
assert.equal(negativeAndInvalid.sanitizedInput.pilotInvestment, 100);

// 6. Unusual Edge Case: 100% Close Rate (must not exceed 100%)
const maxCloseRate = calculateAutomationRoi({
  monthlyLeads: 100,
  avgDealValue: 5000,
  currentCloseRatePct: 100,
  currentResponseMinutes: 500,
  weeklyManualHours: 10,
  hourlyLoadedCost: 50,
  monthlyWebhookVolume: 1000,
  currentSilentFailurePct: 2,
  pilotInvestment: 2500,
});
assertAllFinite(maxCloseRate, 'max-close-rate');
assert.equal(maxCloseRate.projectedCloseRatePct, 100);
assert.equal(maxCloseRate.monthlyRevenueUpside, 0);

console.log(
  `✓ All ROI calculator tests passed (Conservative baseline: ${conservative.annualRoiMultiple}x ROI, ~${conservative.pilotPaybackDays} days payback).`
);
