"use client";

import { useState } from "react";

const EMAIL = "jonathan@productmatter.co";

const questions = [
  { id: "problem", label: "What isn't working?", hint: "Describe what happens, not the fix you have in mind." },
  { id: "impact", label: "Who does it affect, and how?", hint: "Customers, your team, revenue, time." },
  { id: "tried", label: "What have you tried so far?", hint: "Optional, but it saves us both a step." },
] as const;

const fieldClass =
  "ruled mt-2 block w-full rounded-none border-0 bg-transparent px-0.5 text-[1.1875rem] text-white caret-mark";

type Answers = Record<(typeof questions)[number]["id"] | "name", string>;

export function ProblemBrief() {
  const [answers, setAnswers] = useState<Answers>({ name: "", problem: "", impact: "", tried: "" });
  const [drafted, setDrafted] = useState(false);

  const update = (id: keyof Answers) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setAnswers((current) => ({ ...current, [id]: event.target.value }));
    setDrafted(false);
  };

  const ready = answers.problem.trim().length > 0;

  function draft(event: React.FormEvent) {
    event.preventDefault();
    if (!ready) return;
    const subject = answers.name.trim() ? `A problem from ${answers.name.trim()}` : "A problem worth solving";
    const body = questions
      .filter((q) => answers[q.id].trim())
      .map((q) => `${q.label}\n${answers[q.id].trim()}`)
      .join("\n\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDrafted(true);
  }

  return (
    <form onSubmit={draft} noValidate>
      {questions.map((q) => (
        <div className="mt-8 first:mt-0" key={q.id}>
          <label htmlFor={q.id} className="block text-xl font-bold">
            {q.label}
          </label>
          <p className="mt-0.5 text-[0.9375rem] text-blue-soft" id={`${q.id}-hint`}>
            {q.hint}
          </p>
          <textarea
            id={q.id}
            className={`${fieldClass} resize-y`}
            rows={q.id === "problem" ? 4 : 3}
            value={answers[q.id]}
            onChange={update(q.id)}
            aria-describedby={`${q.id}-hint`}
            required={q.id === "problem"}
          />
        </div>
      ))}
      <div className="mt-8 max-w-[22rem]">
        <label htmlFor="name" className="block text-xl font-bold">
          Your name
        </label>
        <input
          id="name"
          type="text"
          className={`${fieldClass} h-[1.875rem]`}
          autoComplete="name"
          value={answers.name}
          onChange={update("name")}
        />
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={!ready}
          className="cursor-pointer rounded-full bg-white px-6 py-3.5 font-bold text-ink hover:bg-mark hover:text-white disabled:cursor-not-allowed disabled:bg-blue-line disabled:text-blue-soft"
        >
          Draft the email
        </button>
        <p className="flex-[1_1_16rem] text-[0.9375rem] text-blue-soft" aria-live="polite">
          {drafted
            ? "Your email app should now be open with this filled in. Nothing is sent until you send it."
            : "Opens your email app with your answers filled in. Nothing is sent until you send it."}{" "}
          Or write to{" "}
          <a href={`mailto:${EMAIL}`} className="text-white underline decoration-2 underline-offset-[0.18em]">
            {EMAIL}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
