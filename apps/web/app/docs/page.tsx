import { JsonLd } from "../../components/seo/JsonLd";
import { pageMetadata, siteUrl } from "../../lib/site";
import { CodeBlock } from "../../components/ui/CodeBlock";
import { StartButton } from "../../components/landing/StartButton";
import { exampleCode } from "../../lib/snippets";
import { DocsNav } from "./DocsNav";
import { LanguagePicker } from "./LanguagePicker";
import { InstallCommand } from "./InstallCommand";

const title = "Keynest SDK documentation: load secrets in Node.js";
const description =
  "Install @ghost1411/keynest, create a machine identity and load encrypted secrets into process.env with one loadEnv call.";

export const metadata = pageMetadata(title, description, "/docs");

const envFile = `KEYNEST_CLIENT_ID=your_client_id
KEYNEST_CLIENT_SECRET=your_client_secret
# Paste the whole key, keeping the quotes and line breaks.
PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
MIIJQwIBADANBgkqhkiG9w0BAQEFAASCCS0wggkpAgEAAoICAQ...
-----END PRIVATE KEY-----"`;

const server = `// server.js
import { createServer } from "node:http";

createServer((request, response) => {
  // DATABASE_URL is a secret stored in Keynest.
  response.end(process.env.DATABASE_URL ? "configured" : "missing");
}).listen(8080);`;

const run = `node app.js`;

const sections = [
  { id: "language", title: "Choose your language" },
  { id: "ai", title: "Set up with AI" },
  { id: "install", title: "Install" },
  { id: "identity", title: "Create a machine identity" },
  { id: "credentials", title: "Provision the credentials" },
  { id: "private-key", title: "Add the private key to .env" },
  { id: "load", title: "Load your secrets" },
  { id: "example", title: "Complete example" },
  { id: "security", title: "Security best practices" },
];

const options = [
  ["clientId", "The machine identity's client ID."],
  ["clientSecret", "The machine identity's client secret."],
  ["privateKey", "The PEM text of the environment's private key."],
];

const practices = [
  "Never commit the client secret or private key to git.",
  "Use a separate machine identity for each app and environment.",
  "Never log process.env or secret values.",
  "Revoke an identity as soon as it might be exposed.",
  "Keep a backup of each private key. It cannot be recovered.",
];

export default function DocsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: title,
          description,
          url: `${siteUrl}/docs`,
        }}
      />
      <header className="docs-hero">
        <h1>SDK documentation</h1>
        <p>
          Load Keynest secrets into a Node.js application with one call to
          loadEnv.
        </p>
        <div className="actions">
          <StartButton large />
          <a className="button large" href="#install">
            Start reading
          </a>
        </div>
      </header>

      <div className="docs-body">
        <DocsNav sections={sections} />

        <article className="docs">
          <section id="language">
            <h2>Choose your language</h2>
            <LanguagePicker selected="Node.js" />
          </section>

          <section id="ai">
            <h2>Set up with AI</h2>
            <p>
              Copy this URL into your AI assistant and ask it to set up Keynest
              in your project. It adds the code and tells you which variables to
              fill in. Keep your secrets and private key out of the chat.
            </p>
            <CodeBlock
              title="llms.txt"
              code="https://keynest.devclubxnst.com/llms.txt"
            />
          </section>

          <section id="install">
            <h2>Install</h2>
            <p>Requires Node.js 20 or newer.</p>
            <InstallCommand />
          </section>

          <section id="identity">
            <h2>Create a machine identity</h2>
            <ol className="flow">
              <li>Open your project and create an environment.</li>
              <li>Add your secrets to that environment.</li>
              <li>
                Open Machine identities and create one for that environment.
              </li>
            </ol>
          </section>

          <section id="credentials">
            <h2>Provision the credentials</h2>
            <p>
              You get a client ID and a client secret. The secret is shown once.
              Set them as environment variables where your app runs.
            </p>
          </section>

          <section id="private-key">
            <h2>Add the private key to .env</h2>
            <p>
              Creating an environment gives you its private key once. Copy it
              into your app&apos;s <code>.env</code> file as{" "}
              <code>PRIVATE_KEY</code>. Only this key can decrypt your secrets,
              so never commit that file or upload the key to Keynest.
            </p>
            <CodeBlock title=".env (do not commit)" code={envFile} />
          </section>

          <section id="load">
            <h2>Load your secrets</h2>
            <p>
              Call <code>loadEnv</code> once, before the rest of your app
              starts.
            </p>
            <CodeBlock title="app.js (an ES module)" code={exampleCode} />
            <dl className="options">
              {options.map(([name, text]) => (
                <div key={name}>
                  <dt>
                    <code>{name}</code>
                  </dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="example">
            <h2>Complete example</h2>
            <p>
              <code>app.js</code> above loads the secrets and then starts this
              server, which reads them from <code>process.env</code>.
            </p>
            <CodeBlock title="server.js" code={server} />
            <CodeBlock title="terminal" code={run} />
            <p>
              Values arrive as strings and overwrite existing variables with the
              same name. <code>loadEnv</code> throws if sign-in or decryption
              fails.
            </p>
          </section>

          <section id="security">
            <h2>Security best practices</h2>
            <ul className="practices">
              {practices.map((practice) => (
                <li key={practice}>{practice}</li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </>
  );
}
