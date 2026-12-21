"use client";

import { contact } from "../content";
import { useContactForm } from "../contact/use-contact-form";

const field =
  "mt-2 block w-full rounded-xl border border-(--c-hair) bg-(--c-ground) px-4 py-3 font-(family-name:--c-font-mono) text-[0.9375rem] text-(--c-text) caret-(--c-orange) transition-colors duration-150 placeholder:text-(--c-faint) hover:border-(--c-hair-strong) focus:border-(--c-orange) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--c-orange)";
const label = "block text-[0.9375rem] font-medium text-(--c-text)";
const hint = "ml-2 font-normal text-(--c-muted)";

export function ContactForm() {
  const { state, pending, formAction, defaults, honeypot } = useContactForm();

  if (state.status === "sent") {
    return (
      <div role="status" className="flex h-full items-start gap-4">
        <span aria-hidden className="mt-3 block size-2.5 shrink-0 rounded-full bg-(--c-orange)" />
        <p className="c-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.2] tracking-[-0.02em]">{contact.sent}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-6 sm:grid-cols-2">
      <input {...honeypot} />
      <label className={label}>
        {contact.fields.name}
        <input name="name" required autoComplete="name" defaultValue={defaults.name} className={field} />
      </label>
      <label className={label}>
        {contact.fields.email}
        <input name="email" type="email" required autoComplete="email" defaultValue={defaults.email} className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        {contact.fields.company}
        <span className={hint}>{contact.fields.companyHint}</span>
        <input name="company" autoComplete="organization" defaultValue={defaults.company} className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        {contact.fields.message}
        <span className="mt-1 block font-normal text-(--c-muted)">{contact.fields.messageHint}</span>
        <textarea name="message" required rows={5} defaultValue={defaults.message} className={`${field} resize-y leading-[1.6]`} />
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-(--c-orange) px-7 py-3 text-base font-semibold text-(--c-ground) transition-colors duration-150 hover:bg-(--c-orange-deep) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--c-orange) disabled:opacity-45"
        >
          {pending ? contact.sending : contact.submit}
        </button>
        {state.status === "error" ? (
          <p role="alert" className="text-[0.9375rem] text-(--c-orange-soft)">
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
