import Link from "next/link";
import { FloatingBoxes } from "../components/landing/FloatingBoxes";
import { Scramble } from "../components/landing/Scramble";
import { SeamDemo } from "../components/landing/SeamDemo";
import { SiteFooter } from "../components/landing/SiteFooter";
import { SiteNav } from "../components/landing/SiteNav";
import { Spotlight } from "../components/landing/Spotlight";
import { StartButton } from "../components/landing/StartButton";
import { Ticker } from "../components/landing/Ticker";
import { CodeBlock } from "../components/ui/CodeBlock";
import { exampleCode } from "../lib/snippets";
import "./landing.css";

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
    "The server encrypts each value with the environment's public key before storing it.",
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
      <SiteNav />
      <main>
        <section className="hero">
          <Spotlight />
          <FloatingBoxes />
          <h1 aria-label="Stop passing .env files around.">
            Stop passing
            <br />
            <Scramble text=".env files around." />
          </h1>
          <p>
            Keynest stores your secrets encrypted and loads them into your
            Node.js app when it starts.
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
            This is not end-to-end encryption: the server receives the plain
            value when you save it, then encrypts it. Lose a private key and its
            secrets cannot be recovered.
          </p>
        </section>

        <section id="integrate" className="band integrate">
          <div>
            <h2 className="reveal">One call, then plain process.env</h2>
            <p className="muted">
              The SDK isn&apos;t on npm yet.{" "}
              <Link href="/docs">Install it</Link> from a packed tarball.
            </p>
          </div>
          <div className="reveal">
            <CodeBlock title="app.js" code={exampleCode} />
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
