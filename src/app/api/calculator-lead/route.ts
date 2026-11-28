import { NextResponse } from "next/server";
import { z } from "zod";
import { appendLeadToSheet } from "@/lib/lead-storage";

const CalculatorLeadSchema = z.object({
  email: z.string().trim().email("Please enter a valid work email address."),
  name: z.string().trim().max(120).optional(),
  company: z.string().trim().max(120).optional(),
  presetLabel: z.string().trim().max(120),
  currency: z.enum(["USD", "ZAR", "GBP", "EUR"]),
  scenario: z.enum(["conservative", "realistic", "aggressive"]),
  summaryText: z.string().trim().max(1500),
  pilotInvestmentFormatted: z.string().trim().max(60),
  totalAnnualBenefitFormatted: z.string().trim().max(60),
  hardAnnualSavingsFormatted: z.string().trim().max(60),
  annualRevenueUpsideFormatted: z.string().trim().max(60),
  annualRoiMultiple: z.number().finite(),
  pilotPaybackDays: z.number().finite(),
});

const BLUEPRINT_WEBHOOK_URL =
  process.env.CALCULATOR_LEAD_WEBHOOK_URL ||
  "https://n8n.techfusion-ventures.xyz/webhook/c95c3466-2ad1-4226-83f6-dc8a1848cd98";

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CalculatorLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          status: "error",
          message: parsed.error.issues[0]?.message || "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const sheetTask = withTimeout(
      appendLeadToSheet({
        name: data.name || "Calculator Visitor",
        companyName: data.company || "Not provided",
        primaryGoal: `ROI Breakdown + Blueprint (${data.presetLabel})`,
        biggestChallenge: data.summaryText,
        estimatedLosses: `${data.totalAnnualBenefitFormatted}/yr (${data.hardAnnualSavingsFormatted} hard savings + ${data.annualRevenueUpsideFormatted} upside, ${data.annualRoiMultiple}x ROI, ~${data.pilotPaybackDays}d payback)`,
        estimatedBudget: `${data.pilotInvestmentFormatted} (${data.currency} / ${data.scenario})`,
        contactEmail: data.email,
        source: "ROI Calculator Lead Magnet",
      }),
      2500,
      { success: false, error: "Sheet append timed out" }
    );

    const webhookTask = fetch(BLUEPRINT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "roi_calculator_blueprint",
        ...data,
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(2500),
    }).catch((webhookError) => {
      console.warn("Calculator blueprint webhook dispatch skipped/failed:", webhookError);
      return null;
    });

    const [sheetSettled] = await Promise.allSettled([sheetTask, webhookTask]);
    const storedInSheet =
      sheetSettled.status === "fulfilled" ? sheetSettled.value.success : false;

    if (sheetSettled.status === "fulfilled" && !sheetSettled.value.success) {
      console.warn("Calculator lead sheet append failed:", sheetSettled.value.error);
    }

    return NextResponse.json({
      status: "success",
      storedInSheet,
      message: "Your custom ROI breakdown and sample architecture blueprint are ready.",
    });
  } catch (error) {
    console.error("Calculator lead API error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "We could not process your request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
