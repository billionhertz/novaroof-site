import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { OpenItem } from "@/components/content/open-item";
import { RoofAssessmentForm } from "@/components/forms/roof-assessment-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY } from "@/lib/data/company";

const title = "Roof Assessment | Novaroof Commercial Solutions, Harrisonburg VA";
const description =
  "We walk your commercial roof, then sit down with the person who signs and lay out repair, restore, or replace. Serving property managers and building owners along Virginia's I-81 corridor.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${COMPANY.url}/roof-assessment` },
  openGraph: {
    title,
    description,
    url: `${COMPANY.url}/roof-assessment`,
    images: [{ url: COMPANY.image }],
  },
};

const faqs = [
  {
    question: "What happens on a Roof Assessment?",
    answer:
      "We walk the roof, document what we find with photos, and sit down the same visit with the person who can decide. You leave with a report and a clear recommendation.",
  },
  {
    question: "Is the assessment free?",
    answer:
      "The on-roof visit is included when we can book a sit-down with the decision-maker. If that person can't be there, we'll wait and book when they can, or we'll suggest a different first step. We don't do a free look with no one in the room to decide.",
  },
  {
    question: "Who needs to be at the sit-down?",
    answer:
      "The person who can say yes or no: the owner, a property manager with authority, or, for a church, the facilities chair plus a trustee. If you're gathering information for someone else, start the form anyway and tell us who signs. We'll help you get that person in the room.",
  },
  {
    question: "What kinds of roofs do you work on?",
    answer:
      "Flat and low-slope commercial roofs, including metal, EPDM, TPO, PVC, built-up, and spray foam. That matches the systems on our project pages and the live services list.",
  },
  {
    question: "Where do you work?",
    answer:
      "We're based in Harrisonburg (30 Baxter Dr, Ste 150). The core area for these visits is the I-81 corridor from Winchester to Roanoke. If you're outside that and not sure, put the city on the form and we'll tell you honestly.",
  },
  {
    question: "Do you always recommend restoration?",
    answer:
      "No. Some roofs should be repaired in one area, like the Waterman Drive leak. Some should be restored. Some should be replaced. The point of the sit-down is to say which, and why.",
  },
];

const projects = [
  {
    href: "/projects/construction-materials-harrisonburg",
    title: "Construction Materials — 380 Waterman Drive, Harrisonburg (2026)",
    image: "/projects/construction-materials-harrisonburg/03-during.webp",
    alt: "White coated repair area beside a raised section with rusted flashing at Construction Materials, Waterman Drive, Harrisonburg",
    body: "The owner had already paid several other local companies to fix a leak on this metal roof. It kept coming back. Water on a metal roof can enter at a seam, fastener, lap, or flashing and travel along the panels, so the drip on the ceiling is often not under the opening. We traced the leak to its real source, sealed that area, and coated that section — not the whole roof.",
    point: "We find the actual entry, and we don't sell a full roof to chase one leak.",
  },
  {
    href: "/projects/lynn-haven-baptist-church",
    title: "Lynn Haven Baptist Church — 1501 E Washington Ave, Vinton (2025)",
    image: "/projects/lynn-haven-baptist-church/01-after.webp",
    alt: "Aerial view of the church's main metal roof with its coated finish at Lynn Haven Baptist Church, Vinton",
    body: "The church had a metal roof with rust, leaking screws, and a long history of patch repairs. Exposed-fastener metal roofs are held down by thousands of screws, each with a rubber washer; those washers dry out and the screws back out. We cleaned the roof, applied a rust-inhibiting primer, sealed every screw, fastener, and seam, and coated the roof. The metal stayed. We later came back and repaired the gutter system.",
    point: "Restoration is a real alternative to new metal, and a committee can see the work.",
  },
  {
    href: "/projects/strickland-manufacturing-oilville",
    title: "Strickland Manufacturing — 1070 Merchants Lane, Oilville, about 10,000 sq ft (2026)",
    image: "/projects/strickland-manufacturing-oilville/09-after.webp",
    alt: "Aerial view of the Strickland Manufacturing building with the coated roof sections at Strickland Manufacturing, Oilville, VA",
    body: "The metal roof had already been coated once. Problems from that first job — including flashing that had rusted out along the wall — had to be fixed before another coating would hold. A coating is only as good as the prep and the details under it. We corrected those issues, treated the rust, removed the rusted flashing and cleaned that area out, then applied a full base coat and top coat.",
    point: "We will not coat over a bad detail, including someone else's coating.",
  },
];

const audience = [
  "Property managers and facilities leads who need a report they can take to an owner.",
  "Owners of commercial buildings, roughly 8,000 to 30,000 square feet.",
  "Churches and other buildings where a committee needs a now / soon / later picture before a vote.",
  "Buildings on or near the I-81 corridor between Winchester and Roanoke.",
];

export default function RoofAssessmentPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Roof Assessment", url: "/roof-assessment" },
        ]}
      />
      <FAQJsonLd faqs={faqs} />

      <section className="relative bg-[#1F2937] py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1F2937] via-[#374151] to-[#1F2937] opacity-90" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
          <div>
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              We&apos;ll walk the roof, then sit down with whoever signs.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-200">
              After we walk the roof, we sit down with the owner, the property manager who has authority, or the church facilities chair and a trustee. You leave with a clear picture: what to do now, what can wait, and whether restoration is even on the table.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-300">
              Novaroof Commercial Solutions is a commercial roofing company in Harrisonburg. Our crews repair, restore, and maintain flat and low-slope roofs along the I-81 corridor, from Winchester to Roanoke.
            </p>
            <div className="mt-8">
              <Button asChild className="bg-[#7ED321] text-[#1F2937] hover:bg-[#6BC11A]">
                <a href="#request">
                  Request a Roof Assessment
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <p className="mt-3 max-w-xl text-sm text-gray-300">
                The on-roof visit is included when we can sit down afterward with the person who signs.
              </p>
              <p className="mt-2 text-sm text-gray-300">
                Prefer to talk?{" "}
                <a href={`tel:${COMPANY.phone}`} className="font-medium text-white underline decoration-[#7ED321] underline-offset-4">
                  {COMPANY.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
          <Link href="/projects/construction-materials-harrisonburg" className="group block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/projects/construction-materials-harrisonburg/03-during.webp"
                alt="White coated repair area beside a raised section with rusted flashing at Construction Materials, Waterman Drive, Harrisonburg"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                priority
              />
            </div>
            <p className="mt-3 text-sm text-gray-300">
              Construction Materials, Waterman Drive, Harrisonburg. One section coated after we found the leak.{" "}
              <span className="text-[#7ED321]">See the project</span>
            </p>
          </Link>
        </div>
      </section>

      <div className="border-b border-gray-200 bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-[#7ED321]">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="font-medium text-[#1F2937]">Roof Assessment</span>
          </nav>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">What the visit is</h2>
          <ol className="mt-8 space-y-6">
            <li>
              <h3 className="font-semibold text-[#1F2937]">1. You tell us about the building.</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                The form takes a few minutes. We use it to see whether a visit is the right next step.
              </p>
            </li>
            <li>
              <h3 className="font-semibold text-[#1F2937]">2. Our crew walks the roof with William.</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                We look at the seams, fasteners, flashings, drains, and the spots that have already been patched.
              </p>
              <OpenItem>
                [WILLIAM: confirm that you are on every assessment visit, or say &quot;William or a crew lead.&quot;]
              </OpenItem>
            </li>
            <li>
              <h3 className="font-semibold text-[#1F2937]">3. We sit down with the decision-maker the same visit.</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                Repair, restore, or replace — and what can wait. You get a photo report you can keep, share with an owner, or take to a committee vote.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Who this is for</h2>
          <ul className="mt-8 space-y-3">
            {audience.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7ED321]" />
                <span className="text-[#1F2937]">{item}</span>
              </li>
            ))}
          </ul>
          <OpenItem>
            [WILLIAM: confirm this size range as a screening guide, not a hard cutoff.]
          </OpenItem>
          <p className="mt-6 leading-relaxed text-gray-600">
            Single-family homes, and roofs clearly outside the area we serve, are not a fit. We&apos;ll say so and, when we can, point you somewhere else.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Work you can look up</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.href} className="overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={project.image} alt={project.alt} fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-[#1F2937]">
                    <Link href={project.href} className="hover:text-[#7ED321]">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{project.body}</p>
                  <p className="mt-3 text-sm font-medium text-[#1F2937]">{project.point}</p>
                  <Link href={project.href} className="mt-4 inline-flex items-center text-sm font-medium text-[#1F2937] underline decoration-[#7ED321] underline-offset-4">
                    Project page
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">What you leave with</h2>
          <ul className="mt-8 space-y-3">
            {[
              "A photo report of what we found.",
              "A plain recommendation: repair, restore, replace, or wait — split into now, soon, and later when that helps a manager or a committee.",
              "A sit-down with the person who signs, so the report does not die in an inbox.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7ED321]" />
                <span className="text-[#1F2937]">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-gray-600">
            If a Care Plan is the better next step than a project, we will say that.{" "}
            <Link href="/services/roof-care-plan" className="font-medium text-[#1F2937] underline decoration-[#7ED321] underline-offset-4">
              See the Roof Care Plan
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="request" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Request a Roof Assessment</h2>
          <p className="mt-3 text-gray-600">
            If the building is a fit and the decision-maker can sit down, we&apos;ll reach out within one business hour to book the visit.
          </p>
          <p className="mt-2 text-sm font-medium text-[#1F2937]">
            The on-roof assessment is offered only with a booked sit-down that includes the decision-maker — the owner, a property manager with authority to decide, or a church facilities chair plus a trustee. We do not go up for a free look and leave a quote on the table.
          </p>
          <Card className="mt-8">
            <CardContent className="p-6 md:p-8">
              <Suspense fallback={<p className="text-sm text-gray-600">Loading the form…</p>}>
                <RoofAssessmentForm />
              </Suspense>
            </CardContent>
          </Card>
          <OpenItem>
            [WILLIAM: confirm the decline line. Suggested: outside Virginia, or well outside the I-81 corridor and the areas we already serve. Do not auto-decline Richmond / Hampton Roads / Northern Virginia solely because they are not on I-81 — the live project pages include work there.]
          </OpenItem>
          <OpenItem>
            [WILLIAM: confirm that a PM or facilities lead with a smaller single roof still qualifies.]
          </OpenItem>
          <OpenItem>
            [WILLIAM: confirm whether churches under 8,000 sq ft still get a visit. Recommendation: yes, if a facilities chair and trustee can sit down.]
          </OpenItem>
          <OpenItem>
            [WILLIAM / Estimating: confirm how an active-leak call is billed when there is no Care Plan.]
          </OpenItem>
          <OpenItem>[PIPELINE: confirm email, inbox, or CRM]</OpenItem>
          <OpenItem>
            [WILLIAM: confirm Conklin, Mule-Hide, and Polyglass certifications and how they should be listed]
          </OpenItem>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-lg bg-white px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-[#1F2937] hover:text-[#7ED321] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-[#7ED321] transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-600">
            <Phone className="mr-2 inline h-4 w-4 text-[#7ED321]" />
            <a href={`tel:${COMPANY.phone}`} className="font-medium text-[#1F2937]">
              {COMPANY.phoneDisplay}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
