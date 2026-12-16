"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { siteConfig } from "@/lib/config";
import { flodeskFormConfig, type LeadData } from "@/lib/submitLead";

declare global {
  interface Window {
    fd?: (event: string, options: { formId: string; rootEl: string }) => void;
  }
}

type FieldName = keyof LeadData;
type Errors = Partial<Record<FieldName, string>>;

const initialValues: LeadData = {
  fullName: "",
  email: "",
  whatsapp: "",
  businessName: "",
  website: "",
  message: "",
  company: "",
};

const fields: Array<{
  name: Exclude<FieldName, "message" | "company">;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "email" | "tel" | "url" | "text";
  required?: boolean;
  flodeskName: string;
  flodeskTab: string;
}> = [
  { name: "fullName", label: "Full Name", placeholder: "Your full name", autoComplete: "name", required: true, flodeskName: flodeskFormConfig.fieldNames.fullName, flodeskTab: "firstName::fields.activeEmail" },
  { name: "email", label: "Active Email", placeholder: "you@example.com", type: "email", autoComplete: "email", inputMode: "email", required: true, flodeskName: flodeskFormConfig.fieldNames.activeEmail, flodeskTab: "fields.activeEmail:email:fields.whatsappNumber" },
  { name: "whatsapp", label: "WhatsApp Number", placeholder: "+977 98XXXXXXXX", autoComplete: "tel", inputMode: "tel", required: true, flodeskName: flodeskFormConfig.fieldNames.whatsapp, flodeskTab: "fields.whatsappNumber:fields.activeEmail:fields.businessName" },
  { name: "businessName", label: "Business Name", placeholder: "Your business name", autoComplete: "organization", required: true, flodeskName: flodeskFormConfig.fieldNames.businessName, flodeskTab: "fields.businessName:fields.whatsappNumber:fields.websiteOrFacebookUrl" },
  { name: "website", label: "Website or Facebook URL", placeholder: "yourwebsite.com or facebook.com/yourpage", inputMode: "url", flodeskName: flodeskFormConfig.fieldNames.website, flodeskTab: "fields.websiteOrFacebookUrl:fields.businessName:fields.anythingYouWantToSay" },
];

function validateField(name: FieldName, value: string): string {
  const trimmed = value.trim();

  if (["fullName", "email", "whatsapp", "businessName"].includes(name) && !trimmed) {
    return "This field is required.";
  }
  if (name === "email" && trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Enter a valid email address.";
  }
  if (name === "whatsapp" && trimmed) {
    if (!/^\+?[\d\s()-]+$/.test(trimmed)) return "Use digits only. You may include + at the start.";
    if ((trimmed.match(/\d/g) ?? []).length < 7) return "Enter at least 7 digits.";
  }
  if (name === "website" && trimmed) {
    try {
      const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      const url = new URL(candidate);
      if (!url.hostname.includes(".")) return "Enter a valid website or Facebook URL.";
    } catch {
      return "Enter a valid website or Facebook URL.";
    }
  }
  return "";
}

export default function CTAForm() {
  const [values, setValues] = useState<LeadData>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submissionError, setSubmissionError] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("submission") === "failed") {
      setSubmissionError("We couldn't submit your request. Please try again.");
    }
  }, []);

  useEffect(() => {
    const root = document.querySelector(`.${flodeskFormConfig.rootClass}`);
    if (!root) return;

    const placeVerificationBeforeSubmit = () => {
      const verification = root.querySelector(".fd-form-captcha");
      const footer = root.querySelector('[data-ff-el="footer"]');

      if (verification && footer && verification.nextElementSibling !== footer) {
        footer.parentNode?.insertBefore(verification, footer);
      }
    };

    const observer = new MutationObserver(placeVerificationBeforeSubmit);
    observer.observe(root, { childList: true, subtree: true });
    placeVerificationBeforeSubmit();

    return () => observer.disconnect();
  }, []);

  const updateField = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (name: FieldName) => {
    const error = validateField(name, values[name]);
    setErrors((current) => ({ ...current, [name]: error }));
  };

  const focusFlodeskVerification = () => {
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      const checkbox = document.querySelector<HTMLInputElement>(
        `.${flodeskFormConfig.rootClass} .fd-form-captcha .fd-form-group:not([style*="display: none"]) input[type="checkbox"]`,
      );

      if (checkbox) {
        window.clearInterval(timer);
        checkbox.tabIndex = 0;
        checkbox.closest(".fd-form-captcha")?.scrollIntoView({ behavior: "smooth", block: "center" });
        checkbox.focus({ preventScroll: true });
      } else if (attempts >= 50) {
        window.clearInterval(timer);
      }
    }, 100);
  };

  return (
    <section id="form" className="section-space scroll-mt-4 bg-slate-50" aria-labelledby="form-heading">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl rounded-4xl border border-line bg-white p-5 shadow-soft sm:p-9 lg:p-12">
          <div className="flex flex-wrap justify-center gap-2">
            {siteConfig.copy.form.badges.map((badge) => (
              <span key={badge} className="rounded-full bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary sm:text-sm">
                {badge}
              </span>
            ))}
          </div>
          <h2 id="form-heading" className="section-heading mt-5">
            {siteConfig.copy.form.heading}
          </h2>
          <p className="mt-3 text-center leading-7 text-body">{siteConfig.copy.form.subtext}</p>

          <div
            className={flodeskFormConfig.rootClass}
            data-ff-el="root"
            data-ff-version="3"
            data-ff-type="inline"
            data-ff-name="inlineNoImage"
            data-ff-stage="default"
          >
            <div data-ff-el="config" data-ff-config={flodeskFormConfig.encodedConfig} className="hidden" />
            <div className={`${flodeskFormConfig.rootClass}__container`}>
              <div className={`${flodeskFormConfig.rootClass}__wrapper`}>
                <form
                  className={`${flodeskFormConfig.rootClass}__form mt-8`}
                  action={flodeskFormConfig.action}
                  method="post"
                  data-ff-el="form"
                  onSubmit={focusFlodeskVerification}
                >
                  <div className={`${flodeskFormConfig.rootClass}__content fd-form-content`} data-ff-el="content">
                <div className={`${flodeskFormConfig.rootClass}__fields grid gap-5 sm:grid-cols-2`} data-ff-el="fields">
              {fields.map((field) => {
                const error = errors[field.name];
                const isWide = field.name === "website";
                return (
                  <div key={field.name} className={`${flodeskFormConfig.rootClass}__field fd-form-group ${isWide ? "sm:col-span-2" : ""}`}>
                    <label htmlFor={field.name} className={`${flodeskFormConfig.rootClass}__label fd-form-label mb-2 block text-sm font-bold text-ink`}>
                      {field.label}{field.required ? <span className="text-danger"> *</span> : null}
                    </label>
                    <input
                      id={field.name}
                      name={field.name === "website" ? "website" : field.flodeskName}
                      type={field.type ?? "text"}
                      maxLength={255}
                      inputMode={field.inputMode}
                      autoComplete={field.autoComplete}
                      required={field.required}
                      data-ff-tab={field.flodeskTab}
                      value={values[field.name]}
                      onChange={(event) => updateField(field.name, event.target.value)}
                      onBlur={() => handleBlur(field.name)}
                      placeholder={field.placeholder}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? `${field.name}-error` : undefined}
                      className={`${flodeskFormConfig.rootClass}__control fd-form-control field-input ${error ? "border-danger focus:border-danger focus:ring-red-100" : ""}`}
                    />
                    {error ? <p id={`${field.name}-error`} className="mt-1.5 text-sm font-semibold text-danger">{error}</p> : null}
                  </div>
                );
              })}

              <div className={`${flodeskFormConfig.rootClass}__field fd-form-group sm:col-span-2`}>
                <label htmlFor="message" className={`${flodeskFormConfig.rootClass}__label fd-form-label mb-2 block text-sm font-bold text-ink`}>
                  Anything You Want to Say
                </label>
                <input
                  id="message"
                  name={flodeskFormConfig.fieldNames.message}
                  type="text"
                  maxLength={255}
                  data-ff-tab="fields.anythingYouWantToSay:fields.websiteOrFacebookUrl:submit"
                  value={values.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  onBlur={() => handleBlur("message")}
                  placeholder="Tell us anything that will help us understand your business."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${flodeskFormConfig.rootClass}__control fd-form-control field-input resize-y ${errors.message ? "border-danger focus:border-danger focus:ring-red-100" : ""}`}
                />
                {errors.message ? <p id="message-error" className="mt-1.5 text-sm font-semibold text-danger" role="alert">{errors.message}</p> : null}
              </div>
                </div>

            <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                type="hidden"
                name={flodeskFormConfig.fieldNames.email}
                value={values.email}
              />
              <input
                type="hidden"
                name={flodeskFormConfig.fieldNames.website}
                value={values.website.trim() || "Not provided"}
              />
              <input
                id="company"
                name={flodeskFormConfig.fieldNames.honeypot}
                type="text"
                maxLength={255}
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={(event) => updateField("company", event.target.value)}
              />
            </div>

                <div className={`${flodeskFormConfig.rootClass}__footer`} data-ff-el="footer">
                  <button
                    type="submit"
                    className={`${flodeskFormConfig.rootClass}__button fd-btn primary-cta mt-7 w-full`}
                    data-ff-el="submit"
                    data-ff-tab="submit"
                  >
                    {siteConfig.copy.cta}
                  </button>
                </div>
                <p className="mt-3 text-center text-sm font-medium text-body">{siteConfig.copy.form.trust}</p>
                  </div>
                  <div className={`${flodeskFormConfig.rootClass}__success fd-form-success hidden`} data-ff-el="success" aria-live="polite" />
                  <div className={`${flodeskFormConfig.rootClass}__error fd-form-error mt-3 text-center text-sm font-semibold text-danger`} data-ff-el="error" role="alert">
                    {submissionError}
                  </div>
                </form>
              </div>
            </div>
          </div>
          <Script id="flodesk-form-handler" strategy="afterInteractive">
            {`
              (function(w, d, t, h, s, n) {
                w.FlodeskObject = n;
                var fn = function() {
                  (w[n].q = w[n].q || []).push(arguments);
                };
                w[n] = w[n] || fn;
                var f = d.getElementsByTagName(t)[0];
                var v = '?v=' + Math.floor(new Date().getTime() / (120 * 1000)) * 60;
                var sm = d.createElement(t);
                sm.async = true;
                sm.type = 'module';
                sm.src = h + s + '.mjs' + v;
                f.parentNode.insertBefore(sm, f);
                var sn = d.createElement(t);
                sn.async = true;
                sn.noModule = true;
                sn.src = h + s + '.js' + v;
                f.parentNode.insertBefore(sn, f);
              })(window, document, 'script', 'https://assets.flodesk.com', '/universal', 'fd');

              window.fd('form:handle', {
                formId: '${flodeskFormConfig.id}',
                rootEl: '.${flodeskFormConfig.rootClass}'
              });
            `}
          </Script>
        </div>
      </div>
    </section>
  );
}
