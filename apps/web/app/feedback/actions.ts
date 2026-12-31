"use server";

import process from "node:process";

export type FeedbackState = {
  sent?: boolean;
  error?: string;
  // Given back to the form, so a failed send doesn't lose what was typed.
  email?: string;
  message?: string;
};

// Emails the feedback through Resend. The key and address stay on the server.
export async function sendFeedback(
  _previous: FeedbackState,
  form: FormData,
): Promise<FeedbackState> {
  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  const fail = (error: string) => ({ error, email, message });

  // A hidden field that people leave empty and spam bots fill in.
  if (form.get("website")) return { sent: true };

  if (!message) return fail("Write a message first.");
  if (message.length > 5000) return fail("Keep it under 5,000 characters.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("That email address doesn't look right.");
  }

  const { RESEND_API_KEY, FEEDBACK_EMAIL } = process.env;
  if (!RESEND_API_KEY || !FEEDBACK_EMAIL) {
    console.error("Feedback: RESEND_API_KEY or FEEDBACK_EMAIL is not set");
    return fail("Feedback isn't set up yet. Please try again later.");
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Keynest feedback <onboarding@resend.dev>",
        to: FEEDBACK_EMAIL,
        reply_to: email || undefined,
        subject: "Keynest feedback",
        text: `From: ${email || "no email given"}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}`);
  } catch (error) {
    console.error("Feedback was not sent:", error);
    return fail("Your feedback wasn't sent. Please try again.");
  }

  return { sent: true };
}
