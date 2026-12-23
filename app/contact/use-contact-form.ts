"use client";

import { useActionState } from "react";
import { sendNote, type ContactState } from "./actions";

// Behaviour for the contact form. Each design direction renders its own markup and passes
// `formAction` to <form action>, `honeypot` to a visually hidden input, and reads `state`.
export function useContactForm() {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(sendNote, { status: "idle" });

  const defaults = state.status === "error" ? state.values : {};

  return {
    state,
    pending,
    formAction,
    defaults,
    honeypot: {
      name: "website",
      type: "text",
      tabIndex: -1,
      autoComplete: "off",
      "aria-hidden": true,
      className: "absolute -left-[9999px] h-px w-px opacity-0",
    } as const,
  };
}
