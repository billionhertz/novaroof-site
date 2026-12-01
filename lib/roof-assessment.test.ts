import {
  routeAssessment,
  shouldSendLeadEmail,
  sitDownWith,
  territoryOf,
  type AssessmentInput,
} from "./roof-assessment.ts";

let failed = 0;

function assert(condition: boolean, message: string) {
  if (!condition) {
    failed += 1;
    console.error(`FAIL ${message}`);
  }
}

function lead(overrides: Partial<AssessmentInput> = {}): AssessmentInput {
  return {
    buildingType: "Warehouse / industrial",
    roofSize: "15,000–30,000 sq ft",
    role: "Owner",
    cityState: "Harrisonburg, VA",
    situation: "Recurring leak after earlier repairs",
    timeline: "This budget year",
    decisionMaker: "Yes — I am the decision-maker and can sit down",
    ...overrides,
  };
}

const harrisonburg = routeAssessment(lead());
assert(harrisonburg.bucket === "qualified", "Harrisonburg owner, 15k, decision-maker is qualified");
assert(harrisonburg.reasons.includes("qualified_size"), "qualified_size reason");

const richmond = routeAssessment(lead({ cityState: "Richmond, VA" }));
assert(richmond.bucket === "qualified", "Richmond is not auto-declined");

const hampton = routeAssessment(lead({ cityState: "Hampton, VA", buildingType: "Retail" }));
assert(hampton.bucket === "qualified", "Hampton Roads is not auto-declined");

const woodbridge = routeAssessment(
  lead({ cityState: "Woodbridge VA", role: "Property manager", roofSize: "Multiple buildings (portfolio)" }),
);
assert(woodbridge.bucket === "qualified", "Northern Virginia portfolio is qualified");

const roanokeCityOnly = routeAssessment(lead({ cityState: "Roanoke" }));
assert(roanokeCityOnly.bucket === "qualified", "A city with no state is not auto-declined");
assert(territoryOf("Roanoke") === "unconfirmed", "Roanoke alone is unconfirmed, not out of area");
assert(territoryOf("Virginia Beach") === "fit", "Virginia Beach matches Virginia");
assert(territoryOf("West Virginia") === "out_of_area", "West Virginia is not Virginia");
assert(territoryOf("Charleston, WV") === "out_of_area", "WV abbreviation is out of area");

const residential = routeAssessment(
  lead({ buildingType: "Single-family home", situation: "Active leak" }),
);
assert(residential.bucket === "not_a_fit", "Single-family is not a fit");
assert(residential.reasons.includes("residential"), "residential reason");
assert(residential.reasons.includes("active_leak"), "active leak is noted and does not qualify a house");

const atlanta = routeAssessment(lead({ cityState: "Atlanta, GA" }));
assert(atlanta.bucket === "not_a_fit", "Atlanta is not a fit");
assert(atlanta.reasons.includes("out_of_area"), "out_of_area reason");

const carolina = routeAssessment(lead({ cityState: "Charlotte, North Carolina" }));
assert(carolina.bucket === "not_a_fit", "North Carolina is outside Virginia");

const smallOwner = routeAssessment(
  lead({ roofSize: "5,000–7,999 sq ft", role: "Owner" }),
);
assert(smallOwner.bucket === "hold", "Owner under 8,000 is hold");
assert(smallOwner.reasons.includes("below_size"), "below_size reason");

const smallPm = routeAssessment(
  lead({ roofSize: "Under 5,000 sq ft", role: "Property manager" }),
);
assert(smallPm.bucket === "qualified", "PM with a smaller roof still qualifies");
assert(smallPm.reasons.includes("qualified_pm_portfolio"), "qualified_pm_portfolio reason");

const smallFacilitiesNoDm = routeAssessment(
  lead({
    roofSize: "Under 5,000 sq ft",
    role: "Facilities",
    decisionMaker: "Not yet — I need to check",
  }),
);
assert(smallFacilitiesNoDm.bucket === "hold", "Facilities without a sit-down is hold");
assert(smallFacilitiesNoDm.reasons.includes("no_decision_maker"), "no_decision_maker reason");

const smallChurch = routeAssessment(
  lead({
    buildingType: "Church or house of worship",
    roofSize: "Under 5,000 sq ft",
    role: "Other",
    decisionMaker: "Yes — I can bring the person who signs",
  }),
);
assert(smallChurch.bucket === "qualified", "Church under 8,000 with a sit-down is qualified");
assert(smallChurch.reasons.includes("qualified_church"), "qualified_church reason");

const churchWaiting = routeAssessment(
  lead({
    buildingType: "Church or house of worship",
    roofSize: "Not sure",
    decisionMaker: "No — I am only gathering information",
  }),
);
assert(churchWaiting.bucket === "hold", "Church without a sit-down is hold");

const planningLarge = routeAssessment(
  lead({
    situation: "Planning / want a condition report",
    timeline: "No rush, we're planning",
  }),
);
assert(planningLarge.bucket === "qualified", "A clear 15k roof stays qualified while planning");

const planningUnsure = routeAssessment(
  lead({
    roofSize: "Not sure",
    role: "Owner",
    situation: "Planning / want a condition report",
    timeline: "No rush, we're planning",
  }),
);
assert(planningUnsure.bucket === "hold", "Unsure size plus no-rush planning is hold");
assert(planningUnsure.reasons.includes("size_unconfirmed"), "size_unconfirmed reason");
assert(planningUnsure.reasons.includes("planning_no_rush"), "planning_no_rush reason");

const leakLarge = routeAssessment(lead({ situation: "Active leak" }));
assert(leakLarge.bucket === "qualified", "Active leak does not change a qualified route");
assert(leakLarge.reasons.includes("active_leak"), "active_leak is recorded on qualified leads");

assert(sitDownWith("Yes — I am the decision-maker and can sit down", "") === "you", "sit-down phrase is you");
assert(
  sitDownWith("Yes — I can bring the person who signs", "Ada Cole, trustee") === "Ada Cole, trustee",
  "sit-down phrase uses the named person",
);
assert(
  sitDownWith("Not yet — I need to check", "  ") === "the decision-maker you named",
  "sit-down phrase falls back when no name is given",
);

assert(
  shouldSendLeadEmail({ VERCEL_ENV: "preview", RESEND_API_KEY: "key", ROOF_LEAD_EMAIL_ENABLED: "true" }) === false,
  "preview never sends",
);
assert(shouldSendLeadEmail({ VERCEL_ENV: "production", RESEND_API_KEY: "key" }) === true, "production with a key sends");
assert(
  shouldSendLeadEmail({ VERCEL_ENV: "production", RESEND_API_KEY: "key", ROOF_LEAD_EMAIL_ENABLED: "false" }) === false,
  "explicit off switch never sends",
);
assert(shouldSendLeadEmail({ VERCEL_ENV: "production" }) === false, "production without a key does not send");
assert(shouldSendLeadEmail({}) === false, "local dev does not send");

if (failed > 0) {
  console.error(`${failed} assertion(s) failed`);
  process.exit(1);
}

console.log("roof assessment routing checks passed");
