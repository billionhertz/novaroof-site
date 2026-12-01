/**
 * Roof Assessment routing. The offer changes. Every submission is still a lead.
 * Geographic decline is intentionally narrow: only a place that is clearly
 * outside Virginia. Richmond, Hampton Roads, and Northern Virginia are not
 * declined. Cities with no state stay unconfirmed rather than declined.
 */

export const BUILDING_TYPES = [
  "Warehouse / industrial",
  "Office",
  "Retail",
  "Church or house of worship",
  "School or institution",
  "Multifamily",
  "Other commercial",
  "Single-family home",
] as const;

export const ROOF_SIZES = [
  "Not sure",
  "Under 5,000 sq ft",
  "5,000–7,999 sq ft",
  "8,000–14,999 sq ft",
  "15,000–30,000 sq ft",
  "Over 30,000 sq ft",
  "Multiple buildings (portfolio)",
] as const;

export const ROLES = ["Owner", "Property manager", "Facilities", "Other"] as const;

export const SITUATIONS = [
  "Active leak",
  "Recurring leak after earlier repairs",
  "Rust, worn coating, or aging roof",
  "We've been told we need a replacement",
  "Planning / want a condition report",
  "Storm damage",
  "Other",
] as const;

export const ROOF_TYPES = [
  "Metal",
  "EPDM",
  "TPO",
  "PVC",
  "Spray foam",
  "Built-up or modified bitumen",
  "Not sure",
] as const;

export const ROOF_AGES = [
  "Under 10 years",
  "10–20 years",
  "More than 20 years",
  "Not sure",
] as const;

export const TIMELINES = [
  "No rush, we're planning",
  "This budget year",
  "We need a recommendation for a meeting or vote",
  "We have an active leak and need to talk soon",
] as const;

export const DECISION_MAKERS = [
  "Yes — I am the decision-maker and can sit down",
  "Yes — I can bring the person who signs",
  "Not yet — I need to check",
  "No — I am only gathering information",
] as const;

export const CARE_PLAN_TIERS = ["Watch", "Protect", "Restore-Ready"] as const;

export const PRICE_LINE = "from $750 a year, priced by roof size";

export type Bucket = "qualified" | "hold" | "not_a_fit";

export interface AssessmentInput {
  buildingType: string;
  roofSize: string;
  role: string;
  cityState: string;
  situation: string;
  timeline: string;
  decisionMaker: string;
}

export interface RoutingResult {
  bucket: Bucket;
  reasons: string[];
}

const QUALIFIED_SIZES = new Set<string>([
  "8,000–14,999 sq ft",
  "15,000–30,000 sq ft",
  "Over 30,000 sq ft",
  "Multiple buildings (portfolio)",
]);

const UNDER_SIZES = new Set<string>(["Under 5,000 sq ft", "5,000–7,999 sq ft"]);

const DM_YES = new Set<string>([
  "Yes — I am the decision-maker and can sit down",
  "Yes — I can bring the person who signs",
]);

const DM_HOLD = new Set<string>([
  "Not yet — I need to check",
  "No — I am only gathering information",
]);

const OTHER_STATES: { name: string; abbr: string }[] = [
  { name: "alabama", abbr: "al" },
  { name: "alaska", abbr: "ak" },
  { name: "arizona", abbr: "az" },
  { name: "arkansas", abbr: "ar" },
  { name: "california", abbr: "ca" },
  { name: "colorado", abbr: "co" },
  { name: "connecticut", abbr: "ct" },
  { name: "delaware", abbr: "de" },
  { name: "florida", abbr: "fl" },
  { name: "georgia", abbr: "ga" },
  { name: "hawaii", abbr: "hi" },
  { name: "idaho", abbr: "id" },
  { name: "illinois", abbr: "il" },
  { name: "indiana", abbr: "in" },
  { name: "iowa", abbr: "ia" },
  { name: "kansas", abbr: "ks" },
  { name: "kentucky", abbr: "ky" },
  { name: "louisiana", abbr: "la" },
  { name: "maine", abbr: "me" },
  { name: "maryland", abbr: "md" },
  { name: "massachusetts", abbr: "ma" },
  { name: "michigan", abbr: "mi" },
  { name: "minnesota", abbr: "mn" },
  { name: "mississippi", abbr: "ms" },
  { name: "missouri", abbr: "mo" },
  { name: "montana", abbr: "mt" },
  { name: "nebraska", abbr: "ne" },
  { name: "nevada", abbr: "nv" },
  { name: "new hampshire", abbr: "nh" },
  { name: "new jersey", abbr: "nj" },
  { name: "new mexico", abbr: "nm" },
  { name: "new york", abbr: "ny" },
  { name: "north carolina", abbr: "nc" },
  { name: "north dakota", abbr: "nd" },
  { name: "ohio", abbr: "oh" },
  { name: "oklahoma", abbr: "ok" },
  { name: "oregon", abbr: "or" },
  { name: "pennsylvania", abbr: "pa" },
  { name: "rhode island", abbr: "ri" },
  { name: "south carolina", abbr: "sc" },
  { name: "south dakota", abbr: "sd" },
  { name: "tennessee", abbr: "tn" },
  { name: "texas", abbr: "tx" },
  { name: "utah", abbr: "ut" },
  { name: "vermont", abbr: "vt" },
  { name: "washington", abbr: "wa" },
  { name: "west virginia", abbr: "wv" },
  { name: "wisconsin", abbr: "wi" },
  { name: "wyoming", abbr: "wy" },
  { name: "district of columbia", abbr: "dc" },
];

const STATE_ABBRS = new Set(OTHER_STATES.map((state) => state.abbr));

export function territoryOf(raw: string): "fit" | "out_of_area" | "unconfirmed" {
  const text = raw
    .toLowerCase()
    .replace(/\./g, " ")
    .replace(/,/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return "unconfirmed";
  if (/\bwest virginia\b/.test(text)) return "out_of_area";
  if (/\bdistrict of columbia\b/.test(text) || /\bwashington dc\b/.test(text)) {
    return "out_of_area";
  }
  if (/\bvirginia\b/.test(text)) return "fit";

  for (const state of OTHER_STATES) {
    if (state.name === "west virginia") continue;
    if (new RegExp(`\\b${state.name}\\b`).test(text)) return "out_of_area";
  }

  const last = text.split(" ").at(-1) ?? "";
  if (last === "va") return "fit";
  if (last === "wv" || last === "dc") return "out_of_area";
  if (STATE_ABBRS.has(last)) return "out_of_area";
  return "unconfirmed";
}

export function signerFieldVisible(decisionMaker: string): boolean {
  return (
    decisionMaker === "Yes — I can bring the person who signs" ||
    DM_HOLD.has(decisionMaker)
  );
}

export function sitDownWith(decisionMaker: string, signer: string): string {
  if (decisionMaker === "Yes — I am the decision-maker and can sit down") {
    return "you";
  }
  const named = signer.trim();
  if (named) return named;
  return "the decision-maker you named";
}

/**
 * Preview, local, and any non-production deploy never send.
 * Production uses the existing Resend contact path unless this is explicitly off.
 */
export function shouldSendLeadEmail(env: NodeJS.ProcessEnv): boolean {
  if (env.ROOF_LEAD_EMAIL_ENABLED === "false") return false;
  if (env.VERCEL_ENV !== "production") return false;
  return Boolean(env.RESEND_API_KEY);
}

export function routeAssessment(input: AssessmentInput): RoutingResult {
  const reasons: string[] = [];
  if (input.situation === "Active leak") reasons.push("active_leak");

  const residential = input.buildingType === "Single-family home";
  const territory = territoryOf(input.cityState);
  if (residential) reasons.push("residential");
  if (territory === "out_of_area") reasons.push("out_of_area");
  if (residential || territory === "out_of_area") {
    return { bucket: "not_a_fit", reasons };
  }

  const dmYes = DM_YES.has(input.decisionMaker);
  const sizeOk = QUALIFIED_SIZES.has(input.roofSize);
  const under = UNDER_SIZES.has(input.roofSize);
  const pm = input.role === "Property manager" || input.role === "Facilities";
  const church = input.buildingType === "Church or house of worship";
  const ownerOrOther = input.role === "Owner" || input.role === "Other";

  if (dmYes && sizeOk) {
    reasons.push("qualified_size");
    if (pm) reasons.push("qualified_pm_portfolio");
    if (church) reasons.push("qualified_church");
    return { bucket: "qualified", reasons };
  }

  if (dmYes && pm) {
    reasons.push("qualified_pm_portfolio");
    return { bucket: "qualified", reasons };
  }

  if (dmYes && church) {
    reasons.push("qualified_church");
    return { bucket: "qualified", reasons };
  }

  if (DM_HOLD.has(input.decisionMaker)) reasons.push("no_decision_maker");
  if (under && ownerOrOther && !church) reasons.push("below_size");
  if (!sizeOk && !under && !pm && !church) reasons.push("size_unconfirmed");

  const planning =
    input.timeline === "No rush, we're planning" &&
    input.situation === "Planning / want a condition report";
  const borderline = !sizeOk && !pm && !church;
  if (planning && borderline) reasons.push("planning_no_rush");

  if (!reasons.some((reason) => reason !== "active_leak")) {
    reasons.push("needs_review");
  }

  return { bucket: "hold", reasons };
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
