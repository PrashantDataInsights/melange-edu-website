"use client";

import { MessageCircle, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { australianUniversities, internationalMarkets } from "@/src/data/markets";
import { serviceCategories } from "@/src/data/services";
import { subjects } from "@/src/data/subjects";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

type FormState = {
  name: string;
  whatsapp: string;
  email: string;
  country: string;
  university: string;
  academicLevel: string;
  subject: string;
  supportType: string;
  deadline: string;
  details: string;
  consent: boolean;
};

const initialState: FormState = {
  name: "",
  whatsapp: "",
  email: "",
  country: "",
  university: "",
  academicLevel: "",
  subject: "",
  supportType: "",
  deadline: "",
  details: "",
  consent: false,
};

const levels = [
  "Undergraduate",
  "Postgraduate",
  "MBA",
  "Master's",
  "PhD",
  "DBA",
  "Researcher",
  "Professional",
];

function normalize(value: string) {
  return value.trim();
}

export function EnquiryForm({
  compact = false,
  defaultSupport = "",
}: {
  compact?: boolean;
  defaultSupport?: string;
}) {
  const [form, setForm] = useState<FormState>({ ...initialState, supportType: defaultSupport });
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const supportOptions = useMemo(
    () => serviceCategories.flatMap((category) => category.services.map((service) => service.title)),
    []
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate() {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!normalize(form.name)) nextErrors.name = "Enter your name.";
    if (!normalize(form.whatsapp)) nextErrors.whatsapp = "Enter your WhatsApp number.";
    if (!normalize(form.country)) nextErrors.country = "Enter your country.";
    if (!normalize(form.academicLevel)) nextErrors.academicLevel = "Select your academic level.";
    if (!normalize(form.subject)) nextErrors.subject = "Select or enter your subject.";
    if (!normalize(form.supportType)) nextErrors.supportType = "Select the type of support.";
    if (!normalize(form.deadline)) nextErrors.deadline = "Enter your deadline.";
    if (!normalize(form.details)) nextErrors.details = "Describe your requirement.";
    if (!form.consent) nextErrors.consent = "Confirm that you consent to being contacted.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    const lines = [
      "Hello MELANGE EDU, I would like academic/research support. Please review my requirement.",
      "",
      `Name: ${normalize(form.name)}`,
      `WhatsApp: ${normalize(form.whatsapp)}`,
      form.email ? `Email: ${normalize(form.email)}` : "Email: Not provided",
      `Country: ${normalize(form.country)}`,
      form.university ? `University / Institution: ${normalize(form.university)}` : "University / Institution: Not provided",
      `Academic Level: ${normalize(form.academicLevel)}`,
      `Subject / Discipline: ${normalize(form.subject)}`,
      `Type of Support: ${normalize(form.supportType)}`,
      `Deadline: ${normalize(form.deadline)}`,
      fileName ? `File: ${fileName} (I will attach it in WhatsApp.)` : "File: Not attached",
      "",
      `Requirement Details: ${normalize(form.details)}`,
    ];

    window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form className={`enquiry-form ${compact ? "enquiry-form-compact" : ""}`} noValidate onSubmit={onSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            value={form.name}
            placeholder="Your full name"
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            autoComplete="name"
          />
          {errors.name ? <small id="name-error">{errors.name}</small> : null}
        </label>
        <label>
          <span>WhatsApp Number</span>
          <input
            value={form.whatsapp}
            placeholder="+91 98765 43210"
            onChange={(event) => update("whatsapp", event.target.value)}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
            autoComplete="tel"
          />
          {errors.whatsapp ? <small id="whatsapp-error">{errors.whatsapp}</small> : null}
        </label>
        <label>
          <span>Email <em>optional</em></span>
          <input
            type="email"
            value={form.email}
            placeholder="name@example.com"
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
          />
        </label>
        <label>
          <span>Country</span>
          <input
            list="country-options"
            value={form.country}
            placeholder="Australia, India, UAE..."
            onChange={(event) => update("country", event.target.value)}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? "country-error" : undefined}
            autoComplete="country-name"
          />
          <datalist id="country-options">
            {internationalMarkets.map((country) => (
              <option key={country.label} value={country.label} />
            ))}
          </datalist>
          {errors.country ? <small id="country-error">{errors.country}</small> : null}
        </label>
        <label>
          <span>University / Institution <em>optional</em></span>
          <input
            list="university-options"
            value={form.university}
            placeholder="University or institution name"
            onChange={(event) => update("university", event.target.value)}
            autoComplete="organization"
          />
          <datalist id="university-options">
            {australianUniversities.map((university) => (
              <option key={university} value={university} />
            ))}
          </datalist>
        </label>
        <label>
          <span>Academic Level</span>
          <select
            value={form.academicLevel}
            onChange={(event) => update("academicLevel", event.target.value)}
            aria-invalid={Boolean(errors.academicLevel)}
            aria-describedby={errors.academicLevel ? "level-error" : undefined}
          >
            <option value="">Select level</option>
            {levels.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
          {errors.academicLevel ? <small id="level-error">{errors.academicLevel}</small> : null}
        </label>
        <label>
          <span>Subject / Discipline</span>
          <input
            list="subject-options"
            value={form.subject}
            placeholder="Business, Cookery, Data Science..."
            onChange={(event) => update("subject", event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
          <datalist id="subject-options">
            {subjects.map((subject) => (
              <option key={subject.slug} value={subject.name} />
            ))}
          </datalist>
          {errors.subject ? <small id="subject-error">{errors.subject}</small> : null}
        </label>
        <label>
          <span>Type of Support</span>
          <select
            value={form.supportType}
            onChange={(event) => update("supportType", event.target.value)}
            aria-invalid={Boolean(errors.supportType)}
            aria-describedby={errors.supportType ? "support-error" : undefined}
          >
            <option value="">Select support</option>
            {supportOptions.map((service, index) => (
              <option key={`${service}-${index}`}>{service}</option>
            ))}
          </select>
          {errors.supportType ? <small id="support-error">{errors.supportType}</small> : null}
        </label>
        <label>
          <span>Deadline</span>
          <input
            value={form.deadline}
            placeholder="Example: 12 September"
            onChange={(event) => update("deadline", event.target.value)}
            aria-invalid={Boolean(errors.deadline)}
            aria-describedby={errors.deadline ? "deadline-error" : undefined}
          />
          {errors.deadline ? <small id="deadline-error">{errors.deadline}</small> : null}
        </label>
      </div>
      <label>
        <span>Requirement Details</span>
        <textarea
          rows={compact ? 4 : 5}
          value={form.details}
          placeholder="Briefly describe your task, deadline, academic level and any specific instructions."
          onChange={(event) => update("details", event.target.value)}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "details-error" : undefined}
        />
        {errors.details ? <small id="details-error">{errors.details}</small> : null}
      </label>
      <label className="file-field">
        <span>File Upload <em>optional</em></span>
        <input
          type="file"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
        />
        <small>Attach the file in WhatsApp after the message opens.</small>
      </label>
      <label className="consent-field">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(event) => update("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        <span>I consent to MELANGE EDU contacting me about this requirement.</span>
      </label>
      {errors.consent ? <small id="consent-error" className="form-error">{errors.consent}</small> : null}
      <button className="button button-whatsapp form-submit" type="submit">
        <Send aria-hidden="true" size={18} />
        Send Requirement on WhatsApp
      </button>
      <p className="form-note">
        <MessageCircle aria-hidden="true" size={15} />
        The form prepares a WhatsApp message on your device. No backend storage is used in this version.
      </p>
    </form>
  );
}
