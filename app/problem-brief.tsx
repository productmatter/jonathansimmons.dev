"use client";

import { useState } from "react";

const EMAIL = "jonathan@productmatter.co";

const questions = [
  { id: "problem", label: "What isn't working?", hint: "Describe what happens, not the fix you have in mind." },
  { id: "impact", label: "Who does it affect, and how?", hint: "Customers, your team, revenue, time." },
  { id: "tried", label: "What have you tried so far?", hint: "Optional, but it saves us both a step." },
] as const;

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
    <form className="brief" onSubmit={draft} noValidate>
      {questions.map((q) => (
        <div className="brief-field" key={q.id}>
          <label htmlFor={q.id}>{q.label}</label>
          <p className="brief-hint" id={`${q.id}-hint`}>
            {q.hint}
          </p>
          <textarea
            id={q.id}
            rows={q.id === "problem" ? 4 : 3}
            value={answers[q.id]}
            onChange={update(q.id)}
            aria-describedby={`${q.id}-hint`}
            required={q.id === "problem"}
          />
        </div>
      ))}
      <div className="brief-field brief-name">
        <label htmlFor="name">Your name</label>
        <input id="name" type="text" autoComplete="name" value={answers.name} onChange={update("name")} />
      </div>
      <div className="brief-actions">
        <button type="submit" disabled={!ready}>
          Draft the email
        </button>
        <p className="brief-note" aria-live="polite">
          {drafted
            ? "Your email app should now be open with this filled in. Nothing is sent until you send it."
            : "Opens your email app with your answers filled in. Nothing is sent until you send it."}{" "}
          Or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    </form>
  );
}
