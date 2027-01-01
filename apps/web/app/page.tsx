import Link from "next/link";
import { FloatingBoxes } from "../components/landing/FloatingBoxes";
import { Scramble } from "../components/landing/Scramble";
import { SeamDemo } from "../components/landing/SeamDemo";
import { SiteFooter } from "../components/landing/SiteFooter";
import { SiteNav } from "../components/landing/SiteNav";
import { Spotlight } from "../components/landing/Spotlight";
import { StartButton } from "../components/landing/StartButton";
import { Ticker } from "../components/landing/Ticker";
import { JsonLd } from "../components/seo/JsonLd";
import { CodeBlock } from "../components/ui/CodeBlock";
import { pageMetadata, siteName, siteUrl } from "../lib/site";
import { exampleCode } from "../lib/snippets";
import { LanguagePicker } from "./docs/LanguagePicker";
import "./landing.css";

const description =
  "Keynest is a secrets manager for developers. Store environment variables encrypted and load them into your app when it starts.";

export const metadata = pageMetadata(
  "Keynest: secrets manager for environment variables",
  description,
  "/",
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/keynest-logo.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: `${siteUrl}/`,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: siteName,
      url: `${siteUrl}/`,
      description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

// Answers to common questions. Keep them true to what the product does.
const questions = [
  [
    "What is Keynest?",
    "Keynest is a secrets manager for developers. You store environment variables for each project and environment, and your app loads them when it starts, using the Node.js SDK or the HTTP API.",
  ],
  [
    "Is Keynest end-to-end encrypted?",
    "Yes. Your browser encrypts each value with the environment's public key before sending it, and your app decrypts it with the private key. Keynest never receives the value in plain text or the private key. Key names are not encrypted.",
  ],
  [
    "Can I import an existing .env file?",
    "Yes. Paste the contents of a .env file into the Add secrets form, or import the file, and every line becomes a secret.",
  ],
  [
    "How does my app read its secrets?",
    "You create a machine identity for one environment and give your app its client ID, client secret and the private key. The SDK's loadEnv call downloads the encrypted values and decrypts them on your machine.",
  ],
  [
    "What happens if I lose a private key?",
    "The secrets of that environment cannot be decrypted. Create a new environment, save its private key and add the secrets again.",
  ],
  [
    "Which apps can use it?",
    "Node.js 20 or newer can use the @ghost1411/keynest package from npm. Apps in other languages call the HTTP API and decrypt the values themselves.",
  ],
];

const problems = [
  [
    "One .env file per environment, all drifting apart.",
    "Each project keeps its environments and their secrets in one place.",
  ],
  [
    "Passwords pasted into chat, servers and CI.",
    "Each app gets its own machine identity, which you can revoke.",
  ],
  [
    "Production values saved in plain text.",
    "Values are stored encrypted. Keynest doesn't keep the private key.",
  ],
  [
    "No clear answer to which app reads what.",
    "A machine identity reads exactly one environment.",
  ],
];

const steps = [
  [
    "Create a project and its environments",
    "Each new environment gives you a private key, once. Save it where your app runs.",
    <div key="environments" className="art stack">
      <code>development</code>
      <code>staging</code>
      <code>production</code>
    </div>,
  ],
  [
    "Add your secrets",
    "Your browser encrypts each value with the environment's public key before sending it.",
    <div key="secrets" className="art travel">
      <code>value</code>
      <span className="wire">
        <i />
      </span>
      <code>locked</code>
    </div>,
  ],
  [
    "Connect your app",
    "Create a machine identity, give its credentials to your app and call the SDK.",
    <div key="app" className="art travel">
      <code>Keynest</code>
      <span className="wire">
        <i />
      </span>
      <code>your app</code>
    </div>,
  ],
] as const;

const features = [
  ["One place for secrets", "Saved values are never shown again."],
  ["Environments", "Each one has its own key pair."],
  ["Machine identities", "The client secret is stored only as a hash."],
  ["Injection at startup", "The SDK decrypts on your machine."],
  ["Short-lived access", "Machine tokens last 15 minutes."],
  ["Small integration", "One await call. No agent to run."],
];

const lock = [
  "Your value",
  "Encrypted with a new AES-256-GCM key",
  "That key wrapped with RSA-4096",
  "Stored",
];

export default function LandingPage() {
  return (
    <div className="site">
      <JsonLd data={structuredData} />
      <SiteNav />
      <main>
        <section className="hero">
          <Spotlight />
          <FloatingBoxes />
          <h1 aria-label="Stop passing .env files around.">
            Stop passing <br />
            <Scramble text=".env files around." />
          </h1>
          <p>
            Keynest stores your secrets encrypted and loads them into your app
            when it starts.
          </p>
          <div className="actions">
            <StartButton large />
            <Link className="button large" href="/docs">
              Read documentation
            </Link>
          </div>
          <SeamDemo />
        </section>

        <Ticker />

        <section id="product" className="band">
          <h2 className="reveal">The .env problem</h2>
          <ul className="problems reveal">
            {problems.map(([problem, answer]) => (
              <li key={problem}>
                <p>{problem}</p>
                <p>{answer}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="how" className="band">
          <h2 className="reveal">How it works</h2>
          <ol className="steps reveal">
            {steps.map(([title, text, art]) => (
              <li key={title}>
                {art}
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="languages" className="band">
          <h2 className="reveal">Use it from your language</h2>
          <p className="muted intro">
            Node.js has an SDK. Python, Go, Rust and other languages use the
            HTTP API, with ready examples. Pick yours to see the steps.
          </p>
          <div className="reveal">
            <LanguagePicker large />
          </div>
        </section>

        <section id="security" className="band">
          <h2 className="reveal">What you get</h2>
          <dl className="features reveal">
            {features.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <ol className="lock reveal" aria-label="How a value is encrypted">
            {lock.map((stage) => (
              <li key={stage}>{stage}</li>
            ))}
          </ol>
          <p className="fine">
            Values are encrypted in your browser, so the server never receives
            them in plain text. Lose a private key and its secrets cannot be
            recovered.
          </p>
        </section>

        <section id="integrate" className="band integrate">
          <div>
            <h2 className="reveal">One call, then plain process.env</h2>
            <p className="muted">
              Install <code>@ghost1411/keynest</code> from npm. The{" "}
              <Link href="/docs">SDK documentation</Link> walks through setup.
            </p>
          </div>
          <div className="reveal">
            <CodeBlock title="app.js" code={exampleCode} />
          </div>
        </section>

        <section id="faq" className="band">
          <h2 className="reveal">Common questions</h2>
          <div className="problems faq reveal">
            {questions.map(([question, answer]) => (
              <article key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="band closing reveal">
          <h2>Load your first secret.</h2>
          <StartButton large />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
