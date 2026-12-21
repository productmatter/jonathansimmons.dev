"use client";

import { contact } from "../content";
import { useContactForm } from "../contact/use-contact-form";
import { Tick } from "./tick";

const label = "block text-[14px] leading-6 font-semibold text-(--a-print)";
const field =
  "block w-full rounded-none bg-transparent px-0 text-[18px] text-(--a-graphite) shadow-[inset_0_-2px_0_var(--a-graphite)] outline-none focus-visible:shadow-[inset_0_-3px_0_var(--a-red)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--a-red)";

export function ContactForm() {
  const { state, pending, formAction, defaults, honeypot } = useContactForm();

  if (state.status === "sent") {
    return (
      <p role="status" className="flex gap-3 text-[18px] leading-6 text-(--a-graphite)">
        <Tick className="h-6 w-6 shrink-0 text-(--a-red)" />
        {contact.sent}
      </p>
    );
  }

  return (
    <form action={formAction} noValidate className="grid gap-y-6">
      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="a-name" className={label}>
            {contact.fields.name}
          </label>
          <input id="a-name" name="name" autoComplete="name" required defaultValue={defaults.name} className={`${field} h-12`} />
        </div>
        <div>
          <label htmlFor="a-email" className={label}>
            {contact.fields.email}
          </label>
          <input
            id="a-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={defaults.email}
            className={`${field} h-12`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="a-company" className={`${label} flex justify-between gap-6`}>
          <span>{contact.fields.company}</span>
          <span className="font-normal text-(--a-graphite-soft)">{contact.fields.companyHint}</span>
        </label>
        <input id="a-company" name="company" autoComplete="organization" defaultValue={defaults.company} className={`${field} h-12`} />
      </div>

      <div>
        <label htmlFor="a-message" className={label}>
          {contact.fields.message}
        </label>
        <p id="a-message-hint" className="text-[14px] leading-6 text-(--a-graphite-soft)">
          {contact.fields.messageHint}
        </p>
        <textarea
          id="a-message"
          name="message"
          required
          rows={6}
          aria-describedby="a-message-hint"
          defaultValue={defaults.message}
          className={`${field} h-36 resize-none py-0 leading-6`}
        />
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-[15px] leading-6 font-semibold text-(--a-red)">
          {state.message}
        </p>
      )}

      <input {...honeypot} />

      <div>
        <button
          type="submit"
          disabled={pending}
          className="h-12 cursor-pointer bg-(--a-graphite) px-12 text-[17px] font-bold text-(--a-paper) transition-colors hover:bg-(--a-red) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--a-red) disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? contact.sending : contact.submit}
        </button>
      </div>
    </form>
  );
}
