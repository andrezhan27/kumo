"use client";

import { useActionState } from "react";
import { submitLostItem, type ReportState } from "@/app/lost-and-found-action";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { restaurantInfo } from "@/lib/content";
import { lostAndFoundCopy, lostAndFoundHref, reportLimits, type ReportField } from "@/lib/lost-and-found";

const initialState: ReportState = {};
const controlClass = "min-h-12 w-full rounded-lg border border-line bg-background px-3 py-2.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-gold aria-invalid:border-gold";

export function LostAndFoundPage() {
  const { language, localizeHref } = useLanguage();
  const copy = lostAndFoundCopy[language];
  const [state, action, pending] = useActionState(submitLostItem, initialState, localizeHref(lostAndFoundHref));

  function fieldProps(field: ReportField) {
    const invalid = state.invalidFields?.includes(field);
    const contactField = field === "email" || field === "phone";
    return {
      id: field,
      name: field,
      defaultValue: state.values?.[field] ?? "",
      className: controlClass,
      "aria-invalid": invalid || (contactField && state.missingContact) || undefined,
      "aria-describedby": [
        contactField && "lost-contact-help",
        contactField && state.missingContact && "lost-contact-error",
        field === "description" && "lost-description-help",
        invalid && `${field}-error`,
      ].filter(Boolean).join(" ") || undefined,
    };
  }

  function fieldError(field: ReportField) {
    return state.invalidFields?.includes(field) && (
      <span className="block text-sm text-gold" id={`${field}-error`}>{copy.invalidField}</span>
    );
  }

  return (
    <>
      <Navbar />
      <main className="section-shell max-w-3xl pt-28 pb-16 sm:pt-36 sm:pb-24" id="main-content">
        <h1 className="display-heading text-5xl leading-none text-gold sm:text-7xl">{copy.title}</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">{copy.introduction}</p>
        <div aria-live="polite" className="mt-8">
          {state.outcome === "sent" && (
            <div className="rounded-lg border border-line bg-surface p-5 sm:p-7">
              <h2 className="text-xl font-semibold text-gold">{copy.successTitle}</h2>
              <p className="mt-2 leading-7 text-ink">{copy.success}</p>
            </div>
          )}
        </div>
        {state.outcome !== "sent" && (
          <form action={action} aria-busy={pending} className="rounded-lg border border-line/55 bg-surface p-5 sm:p-7">
            {state.outcome === "invalid" && <p className="mb-5 text-sm text-gold" role="alert">{state.missingContact && !state.invalidFields?.length ? copy.contactRequired : copy.invalid}</p>}
            {state.outcome === "unavailable" && (
              <p className="mb-5 text-sm leading-6 text-gold" role="alert">
                {copy.unavailable} <a className="break-all underline underline-offset-4" href={restaurantInfo.emailHref}>{restaurantInfo.email}</a>
              </p>
            )}
            <fieldset key={state.attempt} className="min-w-0 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold" htmlFor="date">{copy.date}</label>
                  <input {...fieldProps("date")} className={`${controlClass} min-w-0 scheme-dark`} type="date" required />
                  {fieldError("date")}
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold" htmlFor="service">{copy.service}</label>
                  <select {...fieldProps("service")} required>
                    <option value="" disabled>{copy.chooseService}</option>
                    <option value="lunch">{copy.lunch}</option>
                    <option value="dinner">{copy.dinner}</option>
                  </select>
                  {fieldError("service")}
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold" htmlFor="name">{copy.name}</label>
                <input {...fieldProps("name")} autoComplete="name" maxLength={reportLimits.name} />
                {fieldError("name")}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold" htmlFor="item">{copy.item}</label>
                <input {...fieldProps("item")} maxLength={reportLimits.item} placeholder={copy.itemExample} required />
                {fieldError("item")}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold" htmlFor="description">{copy.description}</label>
                <p className="text-sm leading-6 text-ink-muted" id="lost-description-help">{copy.descriptionHelp}</p>
                <textarea {...fieldProps("description")} maxLength={reportLimits.description} rows={4} required />
                {fieldError("description")}
              </div>
              <fieldset className="min-w-0 border-t border-line/55 pt-3" aria-describedby="lost-contact-help">
                <legend className="pr-3 text-sm font-semibold text-gold">{copy.contact}</legend>
                <p className="text-sm leading-6 text-ink-muted" id="lost-contact-help">{copy.contactHelp}</p>
                {state.missingContact && <p className="mt-2 text-sm text-gold" id="lost-contact-error">{copy.contactRequired}</p>}
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div className="min-w-0 space-y-2">
                    <label className="block text-sm font-semibold" htmlFor="email">{copy.email}</label>
                    <input {...fieldProps("email")} autoComplete="email" maxLength={reportLimits.email} type="email" />
                    {fieldError("email")}
                  </div>
                  <div className="min-w-0 space-y-2">
                    <label className="block text-sm font-semibold" htmlFor="phone">{copy.phone}</label>
                    <input {...fieldProps("phone")} autoComplete="tel" maxLength={reportLimits.phone} type="tel" />
                    {fieldError("phone")}
                  </div>
                </div>
              </fieldset>
              <div hidden>
                <label htmlFor="lost-website">Website</label>
                <input autoComplete="off" id="lost-website" name="website" tabIndex={-1} />
              </div>
            </fieldset>
            <button className="label-caps mt-6 min-h-12 w-full rounded-lg bg-gold px-5 py-3.5 text-night transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-70 sm:w-auto" disabled={pending} type="submit">
              {pending ? copy.submitting : copy.submit}
            </button>
          </form>
        )}
      </main>
      <Footer />
    </>
  );
}
