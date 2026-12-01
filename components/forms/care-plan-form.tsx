"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COMPANY } from "@/lib/data/company";
import { CARE_PLAN_TIERS, PRICE_LINE, ROLES, ROOF_SIZES } from "@/lib/roof-assessment";
import { Field, Honeypot, fieldClass, readAttribution } from "@/components/forms/lead-fields";

function emailOk(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function phoneOk(value: string) {
  return value.replace(/\D/g, "").length >= 7;
}

function tierFromQuery(value: string | null) {
  const match = CARE_PLAN_TIERS.find((item) => item.toLowerCase() === value?.toLowerCase());
  return match ?? "Protect";
}

export function CarePlanForm() {
  const searchParams = useSearchParams();
  const [tier, setTier] = useState(() => tierFromQuery(searchParams.get("tier")));
  const [role, setRole] = useState("");
  const [roleOther, setRoleOther] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [roofSize, setRoofSize] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Enter your name.";
    if (!role) next.role = "Choose your role.";
    if (role === "Other" && !roleOther.trim()) next.roleOther = "Tell us the role in a few words.";
    if (!cityState.trim()) next.cityState = "Enter the property city and state.";
    if (!roofSize) next.roofSize = "Choose an approximate size.";
    if (!tier) next.tier = "Choose a tier.";
    if (!emailOk(email)) next.email = "Enter a valid email.";
    if (!phoneOk(phone)) next.phone = "Enter a phone number.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "care-plan",
          nr_hp: honeypot,
          source: `care-plan-${tier.toLowerCase().replace(/\s+/g, "-")}`,
          tier,
          name: name.trim(),
          role,
          roleOther: role === "Other" ? roleOther.trim() : "",
          cityState: cityState.trim(),
          roofSize,
          email: email.trim(),
          phone: phone.trim(),
          ...readAttribution(),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setDone(true);
    } catch {
      setSubmitError(`We couldn't send that. Call us at ${COMPANY.phoneDisplay} and we'll take it from here.`);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div data-testid="care-plan-thanks" className="py-4">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#7ED321]/15">
          <CheckCircle className="h-7 w-7 text-[#7ED321]" />
        </div>
        <p className="text-xl font-semibold text-[#1F2937]">Thanks, {name.trim()}. We got your request.</p>
        <p className="mt-3 leading-relaxed text-[#374151]">
          We&apos;ll be in touch within one business hour about {tier}. Plans start {PRICE_LINE}.
        </p>
        <p className="mt-3 leading-relaxed text-[#374151]">
          If you want to talk first, call{" "}
          <a href={`tel:${COMPANY.phone}`} className="font-medium underline decoration-[#7ED321] underline-offset-4">
            {COMPANY.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="relative space-y-4" data-testid="care-plan-form" onSubmit={submit} noValidate>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="care-name" label="Name" required error={errors.name}>
          <Input id="care-name" value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
        </Field>
        <Field id="care-role" label="Your role" required error={errors.role}>
          <select id="care-role" className={fieldClass} value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="">Select</option>
            {ROLES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        {role === "Other" ? (
          <Field id="care-role-other" label="Role" required error={errors.roleOther}>
            <Input id="care-role-other" value={roleOther} onChange={(event) => setRoleOther(event.target.value)} />
          </Field>
        ) : null}
        <Field id="care-city" label="Property city and state" required error={errors.cityState}>
          <Input id="care-city" value={cityState} onChange={(event) => setCityState(event.target.value)} />
        </Field>
        <Field id="care-size" label="Approximate roof size" required error={errors.roofSize}>
          <select id="care-size" className={fieldClass} value={roofSize} onChange={(event) => setRoofSize(event.target.value)}>
            <option value="">Select</option>
            {ROOF_SIZES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field id="care-tier" label="Tier" required error={errors.tier}>
          <select id="care-tier" className={fieldClass} value={tier} onChange={(event) => setTier(event.target.value)}>
            {CARE_PLAN_TIERS.map((option) => (
              <option key={option} value={option}>
                {option}
                {option === "Protect" ? " (recommended)" : ""}
              </option>
            ))}
          </select>
        </Field>
        <Field id="care-email" label="Email" required error={errors.email}>
          <Input id="care-email" type="email" value={email} autoComplete="email" onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <Field id="care-phone" label="Phone" required error={errors.phone}>
          <Input id="care-phone" type="tel" value={phone} autoComplete="tel" onChange={(event) => setPhone(event.target.value)} />
        </Field>
      </div>
      {submitError ? (
        <p className="text-sm text-destructive" role="alert">
          {submitError}
        </p>
      ) : null}
      <Button type="submit" className="bg-[#7ED321] text-[#1F2937] hover:bg-[#6BC11A]" disabled={submitting}>
        {submitting ? "Sending…" : `Ask about ${tier}`}
      </Button>
    </form>
  );
}
