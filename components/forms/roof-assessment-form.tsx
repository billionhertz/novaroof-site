"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY } from "@/lib/data/company";
import {
  BUILDING_TYPES,
  DECISION_MAKERS,
  ROLES,
  ROOF_AGES,
  ROOF_SIZES,
  ROOF_TYPES,
  SITUATIONS,
  TIMELINES,
  signerFieldVisible,
  sitDownWith,
  type Bucket,
} from "@/lib/roof-assessment";
import { Field, Honeypot, fieldClass, readAttribution } from "@/components/forms/lead-fields";

interface FormState {
  buildingType: string;
  roofSize: string;
  role: string;
  roleOther: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  cityState: string;
  street: string;
  situation: string;
  situationNote: string;
  roofType: string;
  roofAge: string;
  timeline: string;
  decisionMaker: string;
  signer: string;
  nr_hp: string;
}

const empty: FormState = {
  buildingType: "",
  roofSize: "",
  role: "",
  roleOther: "",
  name: "",
  email: "",
  phone: "",
  company: "",
  cityState: "",
  street: "",
  situation: "",
  situationNote: "",
  roofType: "",
  roofAge: "",
  timeline: "",
  decisionMaker: "",
  signer: "",
  nr_hp: "",
};

function emailOk(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function phoneOk(value: string) {
  return value.replace(/\D/g, "").length >= 7;
}

export function RoofAssessmentForm() {
  const searchParams = useSearchParams();
  const source = searchParams.get("source") || "Roof Assessment form";
  const [step, setStep] = useState<1 | 2>(1);
  const [data, setData] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [result, setResult] = useState<{ bucket: Bucket } | null>(null);

  const showSigner = signerFieldVisible(data.decisionMaker);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setData((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function validateStep1() {
    const next: Record<string, string> = {};
    if (!data.buildingType) next.buildingType = "Choose a building type.";
    if (!data.roofSize) next.roofSize = "Choose an approximate size.";
    if (!data.role) next.role = "Choose your role.";
    if (data.role === "Other" && !data.roleOther.trim()) {
      next.roleOther = "Tell us the role in a few words.";
    }
    if (!data.name.trim()) next.name = "Enter your name.";
    if (!emailOk(data.email)) next.email = "Enter a valid email.";
    if (!phoneOk(data.phone)) next.phone = "Enter a phone number.";
    if (!data.cityState.trim()) next.cityState = "Enter the property city and state.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function validateStep2() {
    const next: Record<string, string> = {};
    if (!data.situation) next.situation = "Choose what is going on.";
    if (!data.timeline) next.timeline = "Choose a timeline.";
    if (!data.decisionMaker) next.decisionMaker = "Choose an answer.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit() {
    if (!validateStep2()) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "roof-assessment",
          nr_hp: data.nr_hp,
          source,
          ...readAttribution(),
          buildingType: data.buildingType,
          roofSize: data.roofSize,
          role: data.role,
          roleOther: data.role === "Other" ? data.roleOther.trim() : "",
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          company: data.company.trim(),
          cityState: data.cityState.trim(),
          street: data.street.trim(),
          situation: data.situation,
          situationNote: data.situationNote.trim(),
          roofType: data.roofType,
          roofAge: data.roofAge,
          timeline: data.timeline,
          decisionMaker: data.decisionMaker,
          signer: showSigner ? data.signer.trim() : "",
        }),
      });
      const body = (await response.json().catch(() => null)) as { bucket?: Bucket } | null;
      if (!response.ok || !body?.bucket) {
        throw new Error("Request failed");
      }
      setResult({ bucket: body.bucket });
    } catch {
      setSubmitError(`We couldn't send that. Call us at ${COMPANY.phoneDisplay} and we'll take it from here.`);
    } finally {
      setSubmitting(false);
    }
  }

  const who = useMemo(
    () => sitDownWith(data.decisionMaker, data.signer),
    [data.decisionMaker, data.signer],
  );

  if (result) {
    return <ThankYou bucket={result.bucket} name={data.name.trim()} who={who} />;
  }

  return (
    <form
      className="relative space-y-6"
      data-testid="assessment-form"
      data-step={step}
      onSubmit={(event) => {
        event.preventDefault();
        if (step === 1) {
          if (validateStep1()) setStep(2);
          return;
        }
        void submit();
      }}
      noValidate
    >
      <Honeypot value={data.nr_hp} onChange={(value) => set("nr_hp", value)} />
      <p className="text-sm font-medium text-[#6B7280]">Step {step} of 2</p>

      {step === 1 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="buildingType" label="Building type" required error={errors.buildingType}>
            <select
              id="buildingType"
              className={fieldClass}
              value={data.buildingType}
              aria-invalid={Boolean(errors.buildingType)}
              onChange={(event) => set("buildingType", event.target.value)}
            >
              <option value="">Select</option>
              {BUILDING_TYPES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field id="roofSize" label="Approximate roof size" required error={errors.roofSize}>
            <select
              id="roofSize"
              className={fieldClass}
              value={data.roofSize}
              aria-invalid={Boolean(errors.roofSize)}
              onChange={(event) => set("roofSize", event.target.value)}
            >
              <option value="">Select</option>
              {ROOF_SIZES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field id="role" label="Your role" required error={errors.role}>
            <select
              id="role"
              className={fieldClass}
              value={data.role}
              aria-invalid={Boolean(errors.role)}
              onChange={(event) => set("role", event.target.value)}
            >
              <option value="">Select</option>
              {ROLES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          {data.role === "Other" ? (
            <Field id="roleOther" label="Role" required error={errors.roleOther}>
              <Input
                id="roleOther"
                value={data.roleOther}
                aria-invalid={Boolean(errors.roleOther)}
                onChange={(event) => set("roleOther", event.target.value)}
              />
            </Field>
          ) : null}
          <Field id="name" label="Name" required error={errors.name}>
            <Input
              id="name"
              value={data.name}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              onChange={(event) => set("name", event.target.value)}
            />
          </Field>
          <Field id="email" label="Email" required error={errors.email}>
            <Input
              id="email"
              type="email"
              value={data.email}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              onChange={(event) => set("email", event.target.value)}
            />
          </Field>
          <Field id="phone" label="Phone" required error={errors.phone}>
            <Input
              id="phone"
              type="tel"
              value={data.phone}
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              onChange={(event) => set("phone", event.target.value)}
            />
          </Field>
          <Field id="company" label="Company or property name">
            <Input
              id="company"
              value={data.company}
              autoComplete="organization"
              onChange={(event) => set("company", event.target.value)}
            />
          </Field>
          <Field id="cityState" label="Property city and state" required error={errors.cityState}>
            <Input
              id="cityState"
              value={data.cityState}
              autoComplete="address-level2"
              aria-invalid={Boolean(errors.cityState)}
              onChange={(event) => set("cityState", event.target.value)}
            />
          </Field>
          <Field id="street" label="Street address, if you have it">
            <Input
              id="street"
              value={data.street}
              autoComplete="street-address"
              onChange={(event) => set("street", event.target.value)}
            />
          </Field>
        </div>
      ) : (
        <div className="grid gap-4">
          <Field id="situation" label="What's going on" required error={errors.situation}>
            <select
              id="situation"
              className={fieldClass}
              value={data.situation}
              aria-invalid={Boolean(errors.situation)}
              onChange={(event) => set("situation", event.target.value)}
            >
              <option value="">Select</option>
              {SITUATIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field id="situationNote" label="Optional note">
            <Textarea
              id="situationNote"
              value={data.situationNote}
              onChange={(event) => set("situationNote", event.target.value)}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="roofType" label="Roof type">
              <select
                id="roofType"
                className={fieldClass}
                value={data.roofType}
                onChange={(event) => set("roofType", event.target.value)}
              >
                <option value="">Select</option>
                {ROOF_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="roofAge" label="Roof age">
              <select
                id="roofAge"
                className={fieldClass}
                value={data.roofAge}
                onChange={(event) => set("roofAge", event.target.value)}
              >
                <option value="">Select</option>
                {ROOF_AGES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field id="timeline" label="Timeline" required error={errors.timeline}>
            <select
              id="timeline"
              className={fieldClass}
              value={data.timeline}
              aria-invalid={Boolean(errors.timeline)}
              onChange={(event) => set("timeline", event.target.value)}
            >
              <option value="">Select</option>
              {TIMELINES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="decisionMaker"
            label="Can the decision-maker sit down after we walk the roof?"
            required
            error={errors.decisionMaker}
          >
            <select
              id="decisionMaker"
              className={fieldClass}
              value={data.decisionMaker}
              aria-invalid={Boolean(errors.decisionMaker)}
              onChange={(event) => set("decisionMaker", event.target.value)}
            >
              <option value="">Select</option>
              {DECISION_MAKERS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <p className="text-sm leading-relaxed text-[#6B7280]">
            We hold the on-roof visit when we can sit down afterward with the person who can decide — the owner, a property manager with authority, or a church facilities chair and a trustee.
          </p>
          {showSigner ? (
            <Field id="signer" label="If someone else signs, their name and role">
              <Input id="signer" value={data.signer} onChange={(event) => set("signer", event.target.value)} />
            </Field>
          ) : null}
        </div>
      )}

      {submitError ? (
        <p className="text-sm text-destructive" role="alert">
          {submitError}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step === 2 ? (
          <Button
            type="button"
            variant="outline"
            className="border-[#1F2937] text-[#1F2937]"
            onClick={() => {
              setSubmitError("");
              setStep(1);
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        ) : (
          <p className="text-sm text-[#6B7280]">One more short step — then we&apos;ll tell you what happens next.</p>
        )}
        <Button type="submit" className="bg-[#7ED321] text-[#1F2937] hover:bg-[#6BC11A]" disabled={submitting}>
          {step === 1 ? "Next" : submitting ? "Sending…" : "Request the assessment"}
          {step === 1 ? <ArrowRight className="h-4 w-4" /> : null}
        </Button>
      </div>
    </form>
  );
}

function ThankYou({ bucket, name, who }: { bucket: Bucket; name: string; who: string }) {
  return (
    <div className="py-6" data-testid="thank-you" data-bucket={bucket}>
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#7ED321]/15">
        <CheckCircle className="h-7 w-7 text-[#7ED321]" />
      </div>
      {bucket === "qualified" ? (
        <div className="space-y-3 text-[#1F2937]">
          <p className="text-xl font-semibold">Thanks, {name}. We got your request.</p>
          <p className="leading-relaxed text-[#374151]">
            If this building is a fit, we&apos;ll be in touch within one business hour to book the roof walk and the sit-down with {who}.
          </p>
          <p className="leading-relaxed text-[#374151]">
            The visit happens when that person can be there. If anything changes, call us at{" "}
            <a href={`tel:${COMPANY.phone}`} className="font-medium text-[#1F2937] underline decoration-[#7ED321] underline-offset-4">
              {COMPANY.phoneDisplay}
            </a>
            .
          </p>
        </div>
      ) : null}
      {bucket === "hold" ? (
        <div className="space-y-3 text-[#1F2937]">
          <p className="text-xl font-semibold">Thanks, {name}. We got your request.</p>
          <p className="leading-relaxed text-[#374151]">
            We&apos;ll be in touch within one business hour. If an on-roof visit isn&apos;t the right first step, we&apos;ll tell you what is — and we won&apos;t ask you to host a visit until the person who signs can sit down.
          </p>
        </div>
      ) : null}
      {bucket === "not_a_fit" ? (
        <div className="space-y-3 text-[#1F2937]">
          <p className="text-xl font-semibold">Thanks, {name}. We got your request.</p>
          <p className="leading-relaxed text-[#374151]">
            This looks like it may be outside the work we take on. We&apos;ll reply and say so plainly, and we won&apos;t schedule a visit you don&apos;t need.
          </p>
        </div>
      ) : null}
    </div>
  );
}
