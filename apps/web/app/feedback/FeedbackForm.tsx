"use client";

import { useActionState } from "react";
import { sendFeedback, type FeedbackState } from "./actions";

const empty: FeedbackState = {};

export function FeedbackForm() {
  const [state, action, pending] = useActionState(sendFeedback, empty);

  if (state.sent) {
    return <p role="status">Thanks. Your feedback was sent.</p>;
  }

  return (
    <form action={action}>
      <label>
        Your email (optional, if you want a reply)
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={200}
          defaultValue={state.email}
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={7}
          maxLength={5000}
          required
          defaultValue={state.message}
        />
      </label>
      <input
        className="trap"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      {state.error && (
        <p className="error" role="alert">
          {state.error}
        </p>
      )}
      <button className="button primary" disabled={pending}>
        {pending ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}
