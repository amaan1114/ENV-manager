import { SiteFooter } from "../../components/landing/SiteFooter";
import { SiteNav } from "../../components/landing/SiteNav";
import { pageMetadata } from "../../lib/site";
import { FeedbackForm } from "./FeedbackForm";
import "../landing.css";
import "./feedback.css";

export const metadata = pageMetadata(
  "Send feedback | Keynest",
  "Tell the Keynest team about a bug, an idea or anything that was unclear.",
  "/feedback",
);

export default function FeedbackPage() {
  return (
    <div className="site">
      <SiteNav />
      <main>
        <section className="feedback">
          <h1>Send feedback</h1>
          <p className="muted">
            Found a bug or have an idea? It goes straight to our inbox. Never
            include secrets, keys or passwords.
          </p>
          <FeedbackForm />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
