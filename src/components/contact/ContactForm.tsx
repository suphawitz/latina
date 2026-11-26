"use client";

import { useState } from "react";

const BUDGETS = ["€10k – €25k", "€25k – €50k", "€50k – €100k", "€100k +"];

const inputClass =
  "w-full border-b border-border bg-transparent py-3 text-[16px] tracking-[-0.01em] text-text outline-none transition-colors placeholder:text-muted focus:border-accent";

/** Contact form — UI only (no backend); submit shows a demo note. */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="flex flex-col gap-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid grid-cols-1 gap-8 tablet:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="mono-label text-muted">(Name)</span>
          <input name="name" type="text" placeholder="Your name" className={inputClass} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="mono-label text-muted">(Email)</span>
          <input name="email" type="email" placeholder="you@company.com" className={inputClass} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="mono-label text-muted">(Company)</span>
          <input name="company" type="text" placeholder="Company or project" className={inputClass} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="mono-label text-muted">(Budget)</span>
          <select name="budget" className={`${inputClass} cursor-pointer`} defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-1">
        <span className="mono-label text-muted">(Project)</span>
        <textarea
          name="project"
          rows={5}
          placeholder="Tell us everything."
          className={`${inputClass} resize-none`}
        />
      </label>
      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="inline-flex h-14 cursor-pointer items-center gap-2 rounded-[4px] border border-text bg-transparent px-7 text-[15px] font-medium tracking-[-0.01em] text-text transition-colors duration-300 hover:bg-text hover:text-bg"
        >
          Send message <span aria-hidden>↗</span>
        </button>
        {submitted && (
          <span data-testid="form-note" className="mono-label text-accent">
            Demo form — no backend. Email us directly instead.
          </span>
        )}
      </div>
    </form>
  );
}
