import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle } from "lucide-react";
import { BreadcrumbJsonLd, FAQJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { OpenItem } from "@/components/content/open-item";
import { CarePlanForm } from "@/components/forms/care-plan-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY } from "@/lib/data/company";
import { PRICE_LINE } from "@/lib/roof-assessment";

const title = "Roof Care Plan | Novaroof Commercial Solutions";
const description =
  "Scheduled inspections, a photo report, and a clear budget outlook for commercial roofs along Virginia's I-81 corridor. Three plans: Watch, Protect, and Restore-Ready.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${COMPANY.url}/services/roof-care-plan` },
  openGraph: {
    title,
    description,
    url: `${COMPANY.url}/services/roof-care-plan`,
    images: [{ url: COMPANY.image }],
  },
};

const shared = [
  "Two inspections a year.",
  "Drains and debris cleared on those visits.",
  "A photo report, with a 5-year budget outlook (Restore-Ready upgrades this).",
  "An inspection log for the building file.",
];

const tiers = [
  {
    id: "watch",
    name: "Watch",
    recommended: false,
    summary: "For owners and managers who want the roof checked and documented, and will handle repairs separately.",
    items: [
      "Two inspections a year",
      "Drains and debris cleared",
      "Photo report with a 5-year budget outlook",
      "Inspection log",
      "No repairs included",
    ],
    cta: "Ask about Watch",
  },
  {
    id: "protect",
    name: "Protect",
    recommended: true,
    summary:
      "The standard plan. Adds a response when the weather hits, and a small repair allowance so minor work doesn't wait on a separate approval every time.",
    items: [
      "Everything in Watch",
      "A storm check",
      "Up to $500 a year in minor repairs",
      "Leak response within 2 business days",
      "Warranty file keeping",
    ],
    cta: "Ask about Protect",
  },
  {
    id: "restore-ready",
    name: "Restore-Ready",
    recommended: false,
    summary: "For roofs being managed toward a restoration, or for owners who want William in the yearly conversation.",
    items: [
      "Everything in Protect, with the differences below",
      "Storm checks as needed",
      "Up to $1,000 a year in repairs",
      "Next-business-day leak response",
      "A 10-year restore-versus-replace budget (this replaces the 5-year outlook)",
      "A yearly sit-down with William",
      "The last 12 months of plan fees credited toward a restoration",
    ],
    cta: "Ask about Restore-Ready",
  },
];

const comparison: { label: string; cells: [string, string, string] }[] = [
  { label: "Inspections", cells: ["Two a year", "Two a year", "Two a year"] },
  { label: "Drains and debris", cells: ["Cleared on each visit", "Cleared on each visit", "Cleared on each visit"] },
  {
    label: "Photo report",
    cells: [
      "Yes, with a 5-year budget outlook",
      "Yes, with a 5-year budget outlook",
      "Yes, with a 10-year restore-vs-replace budget",
    ],
  },
  { label: "Inspection log", cells: ["Yes", "Yes", "Yes"] },
  { label: "Storm check", cells: ["—", "Yes", "As needed"] },
  { label: "Minor repairs", cells: ["None", "Up to $500 a year", "Up to $1,000 a year"] },
  { label: "Leak response", cells: ["—", "Within 2 business days", "Next business day"] },
  { label: "Warranty file keeping", cells: ["—", "Yes", "Yes"] },
  { label: "Yearly sit-down with William", cells: ["—", "—", "Yes"] },
  { label: "Plan fees credited toward restoration", cells: ["—", "—", "Last 12 months"] },
  { label: "Price", cells: [PRICE_LINE, PRICE_LINE, PRICE_LINE] },
];

const faqs = [
  {
    question: "How is this different from the maintenance program already on your site?",
    answer:
      "The page at /services/preventative-maintenance describes a single program. This page is the Roof Care Plan, with three tiers and a clear list of what is and isn't included.",
  },
  {
    question: "Do I have to be a current customer?",
    answer:
      "[WILLIAM: confirm. Working answer: no. Past customers and property managers who have not hired us for a project can still ask about a plan.]",
  },
  {
    question: "What if I only want the inspections, not the repairs?",
    answer: "That's Watch.",
  },
  {
    question: "What if we need a restoration later?",
    answer:
      "Restore-Ready is built for that. The last 12 months of plan fees are credited toward the restoration. The other tiers still give you the reports you'd use to plan one.",
  },
  {
    question: "Is there a contract term?",
    answer: "[Estimating: term, renewal, and cancellation — leave blank until confirmed. Do not invent a 12-month term.]",
  },
  {
    question: "Who walks the roof?",
    answer:
      "I walk every Care Plan inspection myself. Our crews do the repair and restoration work. NRCA recommends inspecting commercial roofs at least twice a year and after severe weather.",
  },
];

export default function RoofCarePlanPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: "Roof Care Plan", url: "/services/roof-care-plan" },
        ]}
      />
      <ServiceJsonLd name="Roof Care Plan" description={description} url={`${COMPANY.url}/services/roof-care-plan`} />
      <FAQJsonLd faqs={faqs.filter((faq) => !faq.answer.startsWith("["))} />

      <section className="relative bg-[#1F2937] py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1F2937] via-[#374151] to-[#1F2937] opacity-90" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            A Roof Care Plan for the roofs you already have.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-200">
            Two inspections a year, a photo report you can keep, and a written look at what the roof is likely to need. I walk every Care Plan inspection myself. Our crews handle the repair and restoration work. You get a record, not a surprise invoice you weren&apos;t expecting.
          </p>
          <p className="mt-4 text-base text-[#7ED321]">{PRICE_LINE}</p>
        </div>
      </section>

      <div className="border-b border-gray-200 bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-[#7ED321]">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/services" className="text-gray-600 hover:text-[#7ED321]">
              Services
            </Link>
            <span className="text-gray-400">/</span>
            <span className="font-medium text-[#1F2937]">Roof Care Plan</span>
          </nav>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg leading-relaxed text-gray-600">
            Property managers with more than one building, facilities leads, and owners who want the roof checked on a schedule. If a restoration is in the building&apos;s future, the plan is how we keep the roof ready for it.
          </p>
          <p className="mt-4 leading-relaxed text-[#1F2937]">
            I walk every Care Plan inspection myself. NRCA recommends inspecting commercial roofs at least twice a year and after severe weather.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">What&apos;s on every plan</h2>
          <ul className="mt-8 space-y-3">
            {shared.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7ED321]" />
                <span className="text-[#1F2937]">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-gray-600">
            Repairs are not on every plan. Watch has none. Protect and Restore-Ready include a yearly repair allowance, spelled out below.
          </p>
          <OpenItem>
            [WILLIAM / Estimating: confirm inspection timing. The live maintenance page says spring and fall. If that&apos;s still the rule, we can say &quot;typically spring and fall&quot; without turning it into a seasonal fear hook.]
          </OpenItem>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-[#1F2937] sm:text-3xl">Three tiers</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
            Protect is the plan we start from. Every plan is {PRICE_LINE}. The tier changes what is included.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {tiers.map((tier) => (
              <Card
                key={tier.id}
                className={tier.recommended ? "border-2 border-[#7ED321] shadow-md" : "border border-gray-200"}
              >
                <CardContent className="flex h-full flex-col p-6">
                  {tier.recommended ? (
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#1F2937]">Recommended</p>
                  ) : (
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                      {tier.id === "watch" ? "Lighter option" : "Toward a restoration"}
                    </p>
                  )}
                  <h3 className="mt-2 text-2xl font-bold text-[#1F2937]">{tier.name}</h3>
                  <p className="mt-2 text-sm font-medium text-[#1F2937]">{PRICE_LINE}</p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{tier.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7ED321]" />
                        <span className="text-[#1F2937]">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-6 bg-[#7ED321] text-[#1F2937] hover:bg-[#6BC11A]">
                    <a href={`?tier=${tier.id === "restore-ready" ? "Restore-Ready" : tier.name}#ask`}>{tier.cta}</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Compare the plans</h2>
          <div className="mt-8 overflow-x-auto rounded-xl bg-white">
            <table className="min-w-[760px] w-full border-collapse text-left text-sm">
              <caption className="sr-only">Watch, Protect, and Restore-Ready compared. Every plan is {PRICE_LINE}.</caption>
              <thead>
                <tr className="border-b border-gray-200">
                  <th scope="col" className="p-4 font-semibold text-[#1F2937]" />
                  <th scope="col" className="p-4 font-semibold text-[#1F2937]">Watch</th>
                  <th scope="col" className="bg-[#7ED321]/10 p-4 font-semibold text-[#1F2937]">
                    Protect (default)
                  </th>
                  <th scope="col" className="p-4 font-semibold text-[#1F2937]">Restore-Ready</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <th scope="row" className="p-4 font-medium text-[#1F2937]">
                      {row.label}
                    </th>
                    <td className="p-4 text-gray-600">{row.cells[0]}</td>
                    <td className="bg-[#7ED321]/10 p-4 text-[#1F2937]">{row.cells[1]}</td>
                    <td className="p-4 text-gray-600">{row.cells[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">How the plan works</h2>
          <ol className="mt-8 space-y-6">
            <li>
              <h3 className="font-semibold text-[#1F2937]">1. We look at the roof and pick a tier.</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                If you already had a Roof Assessment, we use that report. If not, we start there, with the same sit-down rule.{" "}
                <Link href="/roof-assessment" className="font-medium text-[#1F2937] underline decoration-[#7ED321] underline-offset-4">
                  Request a Roof Assessment
                </Link>
                .
              </p>
            </li>
            <li>
              <h3 className="font-semibold text-[#1F2937]">2. I come twice a year.</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                Drains and debris get cleared. I photograph what I find and write it down. When the plan includes repairs, our crew does that work.
              </p>
            </li>
            <li>
              <h3 className="font-semibold text-[#1F2937]">3. You get the report.</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                What should be done now, what can wait, and — on Restore-Ready — how repair, restore, and replace compare over a longer budget window.
              </p>
            </li>
            <li>
              <h3 className="font-semibold text-[#1F2937]">4. Repairs, if they&apos;re on your tier, get handled up to the yearly allowance.</h3>
              <p className="mt-2 leading-relaxed text-gray-600">Work above that is quoted before we do it.</p>
              <OpenItem>[Estimating: confirm this is the rule.]</OpenItem>
            </li>
          </ol>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Why a written record matters</h2>
          <p className="mt-4 max-w-3xl text-gray-600">
            These jobs were not Care Plan customers. They show why a photo log and a proper prep job matter.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <Card className="overflow-hidden bg-white">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/projects/construction-materials-harrisonburg/02-during.webp"
                  alt="Drone view of the sealed and coated section next to the parking lot at Construction Materials, Waterman Drive"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-[#1F2937]">
                  <Link href="/projects/construction-materials-harrisonburg" className="hover:text-[#7ED321]">
                    Waterman Drive
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  A leak other companies had already &quot;fixed&quot; kept coming back because the entry wasn&apos;t at the drip. A photo log is how a manager sees that kind of thing early.
                </p>
              </CardContent>
            </Card>
            <Card className="overflow-hidden bg-white">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/projects/strickland-manufacturing-oilville/01-before.webp"
                  alt="Rusted flashing and debris along the roof-to-wall transition before cleanup at Strickland Manufacturing, Oilville"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-[#1F2937]">
                  <Link href="/projects/strickland-manufacturing-oilville" className="hover:text-[#7ED321]">
                    Strickland Manufacturing
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  A previous coating had left rusted flashing in place. The next coating would have failed for the same reason if that detail hadn&apos;t been opened up and cleaned out.
                </p>
              </CardContent>
            </Card>
          </div>
          <OpenItem>[WILLIAM: a real, redacted inspection report PDF or page embed]</OpenItem>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-lg bg-[#F5F5F5] px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-[#1F2937] hover:text-[#7ED321] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-[#7ED321]" aria-hidden>
                    +
                  </span>
                </summary>
                <div className="mt-3 leading-relaxed text-gray-600">
                  {faq.question.startsWith("How is this different") ? (
                    <p>
                      The page at{" "}
                      <Link href="/services/preventative-maintenance" className="font-medium text-[#1F2937] underline decoration-[#7ED321] underline-offset-4">
                        Preventative Maintenance
                      </Link>{" "}
                      describes a single program. This page is the Roof Care Plan, with three tiers and a clear list of what is and isn&apos;t included.
                    </p>
                  ) : (
                    <p>{faq.answer}</p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="ask" className="scroll-mt-24 bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Ask about a Roof Care Plan.</h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            Tell us the building and which tier you&apos;re looking at. Plans start {PRICE_LINE}. We&apos;ll follow up within one business hour.
          </p>
          <Card className="mt-8 bg-white">
            <CardContent className="p-6 md:p-8">
              <Suspense fallback={<p className="text-sm text-gray-600">Loading the form…</p>}>
                <CarePlanForm />
              </Suspense>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
