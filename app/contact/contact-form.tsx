"use client";

import { contact } from "../content";
import { useContactForm } from "./use-contact-form";

const field =
  "mt-2 block w-full rounded-xl border border-(--pm-hair) bg-(--pm-surface) px-4 py-3 font-terminal text-[0.9375rem] text-(--pm-text) caret-(--pm-orange) transition-colors duration-150 placeholder:text-(--pm-faint) hover:border-(--pm-hair-strong) focus:border-(--pm-orange) focus:outline-none";
const label = "block text-[0.9375rem] font-medium text-(--pm-text)";

// A radio group drawn as pills: the native input stays for keyboard and form semantics, visually hidden.
function Choices({ name, legend, options, value }: { name: string; legend: string; options: string[]; value?: string }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className={label}>{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-(--pm-hair) bg-(--pm-surface) py-2 pr-4 pl-3 text-[0.9375rem] text-(--pm-text-2) transition-colors duration-150 hover:border-(--pm-hair-strong) has-checked:border-(--pm-orange) has-checked:text-(--pm-text) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--pm-orange)"
          >
            <input type="radio" name={name} value={option} defaultChecked={value === option} className="sr-only" />
            <span
              aria-hidden
              className="block size-2.5 rounded-full border border-(--pm-hair-strong) transition-colors duration-150 group-has-checked:border-(--pm-orange) group-has-checked:bg-(--pm-orange)"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ContactForm() {
  const { state, pending, formAction, defaults, honeypot } = useContactForm();
  const { fields } = contact;

  if (state.status === "sent") {
    return (
      <div role="status" className="flex items-start gap-4">
        <span aria-hidden className="mt-3 block size-2.5 shrink-0 rounded-full bg-(--pm-orange)" />
        <p className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.2] tracking-[-0.02em]">{contact.sent}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-7 sm:grid-cols-2">
      <input {...honeypot} />
      <label className={label}>
        {fields.name}
        <input name="name" required autoComplete="name" defaultValue={defaults.name} className={field} />
      </label>
      <label className={label}>
        {fields.email}
        <input name="email" type="email" required autoComplete="email" defaultValue={defaults.email} className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        {fields.company}
        <input name="company" autoComplete="organization" defaultValue={defaults.company} className={field} />
      </label>
      <Choices name="help" legend={fields.help} options={fields.helpOptions} value={defaults.help} />
      <label className={`${label} sm:col-span-2`}>
        {fields.message}
        <span className="mt-1 block font-normal text-(--pm-muted)">{fields.messageHint}</span>
        <textarea
          name="message"
          required
          rows={5}
          defaultValue={defaults.message}
          className={`${field} resize-y leading-[1.6]`}
        />
      </label>
      <Choices name="timeline" legend={fields.timeline} options={fields.timelineOptions} value={defaults.timeline} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-(--pm-orange) px-7 py-3 text-base font-semibold text-(--pm-ground) transition-colors duration-150 hover:bg-(--pm-orange-deep) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pm-orange) disabled:opacity-45"
        >
          {pending ? contact.sending : contact.submit}
        </button>
        {state.status === "error" ? (
          <p role="alert" className="text-[0.9375rem] text-(--pm-orange-soft)">
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
