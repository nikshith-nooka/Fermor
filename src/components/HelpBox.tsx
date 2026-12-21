"use client";

import { useState, useSyncExternalStore } from "react";
import { answer, MAX_QUESTION, REPORT_URL } from "@/lib/help";

const noop = () => () => {};

type Reply = { kind: "empty" } | { kind: "none" } | { kind: "answer"; text: string };

/** Questions about this site, answered from written text in src/lib/help.ts. Runs in the browser, sends nothing. */
export function HelpBox() {
  const [q, setQ] = useState("");
  const [reply, setReply] = useState<Reply | null>(null);
  // The static HTML has no working submit until React runs; a native submit is blocked by the CSP (form-action 'none').
  const ready = useSyncExternalStore(noop, () => true, () => false);

  function ask(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return setReply({ kind: "empty" });
    const hit = answer(q);
    setReply(hit ? { kind: "answer", text: hit.answer } : { kind: "none" });
  }

  return (
    <section aria-labelledby="help-title" className="rounded-2xl border border-line bg-surface p-5 text-base sm:p-6">
      <h2 id="help-title">
        Questions about this site
      </h2>
      <p className="mt-2 text-sm">Answers come from this site’s own text. Your question stays in your browser.</p>
      <form onSubmit={ask} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="help-q" className="sr-only">
          Your question about this site
        </label>
        <input
          id="help-q"
          type="text"
          value={q}
          maxLength={MAX_QUESTION}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. Is my data stored?"
          className="min-w-0 flex-1 rounded-lg border border-line bg-paper px-3 py-2 text-ink placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={!ready}
          className="rounded-lg bg-ink disabled:opacity-60 px-4 py-2 font-medium text-paper hover:bg-accent">
          Ask
        </button>
      </form>
      <div aria-live="polite" className="mt-4">
        {reply?.kind === "empty" && (
          <p role="alert" className="text-saffron-ink">
            <span aria-hidden>! </span>Type a question about this site first.
          </p>
        )}
        {reply?.kind === "answer" && <p className="answer text-ink">{reply.text}</p>}
        {reply?.kind === "none" && (
          <p>
            <span aria-hidden>? </span>No answer for that in this site’s text. It only knows about this homepage concept.
          </p>
        )}
        {reply && (
          <p className="mt-3 text-sm">
            Wrong or missing answer? <a href={REPORT_URL}>Report a problem</a>
          </p>
        )}
      </div>
    </section>
  );
}
