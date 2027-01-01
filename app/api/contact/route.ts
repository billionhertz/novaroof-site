import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  escapeHtml,
  routeAssessment,
  shouldSendLeadEmail,
} from "@/lib/roof-assessment";

const RECIPIENT_EMAIL = "william@novaroof.com";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    throw new Error("Missing API key");
  }
  return new Resend(key);
}

const ASSESSMENT_FIELDS = [
  "buildingType",
  "roofSize",
  "role",
  "roleOther",
  "name",
  "email",
  "phone",
  "company",
  "cityState",
  "street",
  "situation",
  "situationNote",
  "roofType",
  "roofAge",
  "timeline",
  "decisionMaker",
  "signer",
] as const;

const CARE_PLAN_FIELDS = [
  "name",
  "email",
  "phone",
  "role",
  "roleOther",
  "cityState",
  "roofSize",
  "tier",
] as const;

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function easternTimestamp() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    dateStyle: "full",
    timeStyle: "long",
  }).format(new Date());
}

async function handleRoofLead(
  formType: "roof-assessment" | "care-plan",
  formData: Record<string, unknown>,
) {
  if (text(formData.nr_hp)) {
    return NextResponse.json({
      success: true,
      delivered: false,
      discarded: true,
      bucket: "not_a_fit",
    });
  }

  const timestamp = easternTimestamp();
  const source = text(formData.source) || (formType === "care-plan" ? "Roof Care Plan form" : "Roof Assessment form");

  if (formType === "roof-assessment") {
    const required = ["buildingType", "roofSize", "role", "name", "email", "phone", "cityState", "situation", "timeline", "decisionMaker"];
    const missing = required.filter((field) => !text(formData[field]));
    if (text(formData.role) === "Other" && !text(formData.roleOther)) missing.push("roleOther");
    if (missing.length > 0) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const routing = routeAssessment({
      buildingType: text(formData.buildingType),
      roofSize: text(formData.roofSize),
      role: text(formData.role),
      cityState: text(formData.cityState),
      situation: text(formData.situation),
      timeline: text(formData.timeline),
      decisionMaker: text(formData.decisionMaker),
    });

    const record: Record<string, string> = {
      source,
      bucket: routing.bucket,
      reasons: routing.reasons.join(", "),
      pageUrl: text(formData.pageUrl),
      referrer: text(formData.referrer),
      timestamp,
    };
    for (const field of ASSESSMENT_FIELDS) record[field] = text(formData[field]);
    const utm = formData.utm;
    if (utm && typeof utm === "object") {
      for (const [key, value] of Object.entries(utm)) {
        record[`utm_${key}`] = text(value);
      }
    }

    const delivered = await notifyLead(`Roof Assessment form: ${routing.bucket} — ${record.name}`, record);
    if (delivered === "failed") {
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }
    return NextResponse.json({ success: true, delivered: delivered === "sent", bucket: routing.bucket });
  }

  const required = ["name", "email", "phone", "role", "cityState", "roofSize", "tier"];
  const missing = required.filter((field) => !text(formData[field]));
  if (text(formData.role) === "Other" && !text(formData.roleOther)) missing.push("roleOther");
  if (missing.length > 0) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const record: Record<string, string> = {
    source,
    pageUrl: text(formData.pageUrl),
    referrer: text(formData.referrer),
    timestamp,
  };
  for (const field of CARE_PLAN_FIELDS) record[field] = text(formData[field]);
  const utm = formData.utm;
  if (utm && typeof utm === "object") {
    for (const [key, value] of Object.entries(utm)) {
      record[`utm_${key}`] = text(value);
    }
  }

  const delivered = await notifyLead(`Roof Care Plan form: ${record.tier} — ${record.name}`, record);
  if (delivered === "failed") {
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
  return NextResponse.json({ success: true, delivered: delivered === "sent" });
}

async function notifyLead(subject: string, record: Record<string, string>) {
  if (!shouldSendLeadEmail(process.env)) {
    console.info("Roof lead accepted without email", {
      source: record.source,
      bucket: record.bucket || record.tier || "",
      vercelEnv: process.env.VERCEL_ENV || "unset",
    });
    return "skipped" as const;
  }

  const rows = Object.entries(record)
    .map(([key, value]) => `<p><strong>${escapeHtml(key)}:</strong> ${escapeHtml(value || "—")}</p>`)
    .join("");

  const { error } = await getResend().emails.send({
    from: "NovaRoof Website <noreply@novaroof.com>",
    to: RECIPIENT_EMAIL,
    replyTo: record.email,
    subject,
    html: `<h2>${escapeHtml(subject)}</h2>${rows}<hr><p><em>No auto-reply was sent to the visitor.</em></p>`,
  });

  if (error) {
    console.error("Resend error:", error);
    return "failed" as const;
  }
  return "sent" as const;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formType, ...formData } = body;

    if (formType === "roof-assessment" || formType === "care-plan") {
      return handleRoofLead(formType, formData);
    }

    let subject: string;
    let htmlContent: string;

    if (formType === "quote") {
      // Quote form submission
      const services = formData.services
        ?.map((s: string) => {
          const labels: Record<string, string> = {
            maintenance: "Roof Maintenance",
            repair: "Roof Repair",
            replacement: "Roof Replacement",
            restoration: "Roof Restoration/Coating",
            inspection: "Roof Inspection",
            consulting: "Roof Consulting",
          };
          return labels[s] || s;
        })
        .join(", ");

      subject = `New Quote Request from ${formData.name}`;
      htmlContent = `
        <h2>New Quote Request</h2>
        
        <h3>Contact Information</h3>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Company:</strong> ${formData.company || "N/A"}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Phone:</strong> ${formData.phone}</p>
        
        <h3>Property Information</h3>
        <p><strong>Address:</strong> ${formData.address}</p>
        <p><strong>City:</strong> ${formData.city}, ${formData.state} ${formData.zip}</p>
        <p><strong>Building Type:</strong> ${formData.buildingType || "N/A"}</p>
        <p><strong>Roof Size:</strong> ${formData.roofSize || "N/A"}</p>
        
        <h3>Roof Details</h3>
        <p><strong>Current Roof Type:</strong> ${formData.currentRoofType || "N/A"}</p>
        <p><strong>Roof Age:</strong> ${formData.roofAge || "N/A"}</p>
        <p><strong>Services Interested In:</strong> ${services || "N/A"}</p>
        
        <h3>Current Issues</h3>
        <p>${formData.issues || "None specified"}</p>
        
        <hr>
        <p><em>Submitted from NovaRoof website</em></p>
      `;
    } else {
      // Contact form submission
      subject = `New Contact Form Message from ${formData.name}`;
      htmlContent = `
        <h2>New Contact Form Submission</h2>
        
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Phone:</strong> ${formData.phone}</p>
        
        <h3>Message</h3>
        <p>${formData.message || "No message provided"}</p>
        
        <hr>
        <p><em>Submitted from NovaRoof website</em></p>
      `;
    }

    const { error } = await getResend().emails.send({
      from: "NovaRoof Website <noreply@novaroof.com>",
      to: RECIPIENT_EMAIL,
      replyTo: formData.email,
      subject,
      html: htmlContent,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
