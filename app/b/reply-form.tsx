"use client";

import { contact } from "../content";
import { useContactForm } from "../contact/use-contact-form";

const label = "block font-(family-name:--b-font-ui) text-[0.875rem] font-medium text-(--b-skin)/85";
const line =
  "mt-2 block w-full border-0 border-b border-(--b-skin)/35 bg-transparent px-0 pb-2 text-(--b-skin) caret-(--b-chambray) outline-none transition-colors focus:border-(--b-chambray) focus:shadow-[0_1px_0_0_var(--b-chambray)] focus-visible:outline-none motion-reduce:transition-none";

// The reply reads like writing back: the message comes first, in the same voice as the page.
export function ReplyForm() {
  const { state, pending, formAction, defaults: values, honeypot } = useContactForm();
  const defaults: Partial<Record<string, string>> = values;

  if (state.status === "sent") {
    return (
      <p role="status" className="mt-14 max-w-[22em] text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.35] italic">
        {contact.sent}
      </p>
    );
  }

  return (
    <form action={formAction} className="mt-14 max-w-[40rem]" noValidate>
      <input {...honeypot} />

      <div>
        <label htmlFor="b-message" className={label}>
          {contact.fields.message}
        </label>
        <p id="b-message-hint" className="mt-1 font-(family-name:--b-font-ui) text-[0.875rem] text-(--b-skin)/75">
          {contact.fields.messageHint}
        </p>
        <textarea
          id="b-message"
          name="message"
          required
          rows={5}
          defaultValue={defaults.message}
          aria-describedby="b-message-hint"
          className={`${line} !pb-0 min-h-[8em] resize-none field-sizing-content font-(family-name:--b-font-voice) text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.6] [background-image:linear-gradient(transparent_calc(1.6em-1px),color-mix(in_srgb,var(--b-skin)_18%,transparent)_calc(1.6em-1px))] [background-size:100%_1.6em] [background-attachment:local]`}
        />
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <div>
          <label htmlFor="b-name" className={label}>
            {contact.fields.name}
          </label>
          <input
            id="b-name"
            name="name"
            required
            autoComplete="name"
            defaultValue={defaults.name}
            className={`${line} font-(family-name:--b-font-voice) text-[1.25rem]`}
          />
        </div>
        <div>
          <label htmlFor="b-email" className={label}>
            {contact.fields.email}
          </label>
          <input
            id="b-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={defaults.email}
            className={`${line} font-(family-name:--b-font-voice) text-[1.25rem]`}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="b-company" className={label}>
            {contact.fields.company}{" "}
            <span className="font-normal text-(--b-skin)/60">({contact.fields.companyHint})</span>
          </label>
          <input
            id="b-company"
            name="company"
            autoComplete="organization"
            defaultValue={defaults.company}
            className={`${line} font-(family-name:--b-font-voice) text-[1.25rem] sm:max-w-[calc(50%-1rem)]`}
          />
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-(--b-skin) px-8 py-3.5 font-(family-name:--b-font-ui) text-[1rem] font-semibold text-(--b-denim) transition-[background-color,transform] hover:bg-white focus-visible:outline-(--b-skin) active:translate-y-px disabled:opacity-70 motion-reduce:transition-none"
        >
          {pending ? contact.sending : contact.submit}
        </button>
        <p aria-live="polite" className="font-(family-name:--b-font-ui) text-[0.9375rem] text-(--b-skin)">
          {state.status === "error" ? state.message : null}
        </p>
      </div>
    </form>
  );
}
