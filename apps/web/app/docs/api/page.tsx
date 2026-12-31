import { StartButton } from "../../../components/landing/StartButton";
import { CodeBlock } from "../../../components/ui/CodeBlock";
import { pageMetadata } from "../../../lib/site";
import { DocsNav } from "../DocsNav";
import { Chosen } from "./Chosen";

export const metadata = pageMetadata(
  "Keynest HTTP API: load secrets in any language",
  "Get a machine token, fetch your encrypted secrets and decrypt them with RSA-OAEP and AES-256-GCM in Python, Go, Rust or any other language.",
  "/docs/api",
);

const api = "https://api-keynest.devclubxnst.com";

const tokenRequest = `curl -X POST ${api}/machines/token \\
  -H "Content-Type: application/json" \\
  -d "{\\"clientId\\":\\"$KEYNEST_CLIENT_ID\\",\\"clientSecret\\":\\"$KEYNEST_CLIENT_SECRET\\"}"`;

const tokenResponse = `{
  "success": true,
  "message": "Authenticated",
  "data": { "token": "eyJhbGciOi...", "expiresIn": 900 }
}`;

const secretsRequest = `curl ${api}/secrets/machine \\
  -H "Authorization: Bearer $TOKEN"`;

const secretsResponse = `{
  "success": true,
  "message": "OK",
  "data": {
    "DATABASE_URL": "wrappedKey.iv.authTag.ciphertext",
    "API_KEY": "wrappedKey.iv.authTag.ciphertext"
  }
}`;

const pseudocode = `for each NAME, value in data:
    wrappedKey, iv, authTag, ciphertext = base64 decode each part of value.split(".")
    aesKey = RSA_OAEP_decrypt(privateKey, wrappedKey, hash = SHA-256, mgf1 = SHA-256)
    plaintext = AES_256_GCM_decrypt(aesKey, iv, ciphertext, authTag)
    environment[NAME] = utf8(plaintext)`;

const sections = [
  { id: "language", title: "Choose your language" },
  { id: "ai", title: "Set up with AI" },
  { id: "flow", title: "How it works" },
  { id: "token", title: "1. Get a token" },
  { id: "secrets", title: "2. Get the secrets" },
  { id: "decrypt", title: "3. Decrypt them" },
  { id: "examples", title: "Examples" },
  { id: "errors", title: "Errors" },
];

const parts = [
  ["wrappedKey", "The value's AES key, encrypted with your public key."],
  ["iv", "12 bytes, used once."],
  ["authTag", "16 bytes. Some libraries want it appended to the ciphertext."],
  ["ciphertext", "The encrypted value."],
];

const errors = [
  ["400", "clientId or clientSecret is missing from the body."],
  ["401", "Wrong credentials, or the token is missing, invalid or expired."],
  ["500", "Something failed on the server. Try again later."],
];

function Definitions({ rows }: { rows: string[][] }) {
  return (
    <dl className="options">
      {rows.map(([name, text]) => (
        <div key={name}>
          <dt>
            <code>{name}</code>
          </dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ApiDocsPage() {
  return (
    <>
      <header className="docs-hero">
        <h1>HTTP API</h1>
        <p>
          Load Keynest secrets from any language with two requests and standard
          cryptography.
        </p>
        <div className="actions">
          <StartButton large />
          <a className="button large" href="#flow">
            Start reading
          </a>
        </div>
      </header>

      <div className="docs-body">
        <DocsNav sections={sections} />

        <article className="docs">
          <section id="language">
            <h2>Choose your language</h2>
            <Chosen show="picker" />
          </section>

          <section id="ai">
            <h2>Set up with AI</h2>
            <p>
              Copy this URL into your AI assistant and ask it to set up Keynest
              in your project. It tells you which variables to fill in. Keep
              your secrets and private key out of the chat.
            </p>
            <Chosen show="ai" />
          </section>

          <section id="flow">
            <h2>How it works</h2>
            <ol className="flow">
              <li>Send your client ID and secret to get a token.</li>
              <li>Use the token to fetch the encrypted secrets.</li>
              <li>Decrypt them with your private key and set them.</li>
            </ol>
            <p>
              You need three values from the dashboard: a machine
              identity&apos;s client ID and client secret, and its
              environment&apos;s private key. Keep them in{" "}
              <code>KEYNEST_CLIENT_ID</code>, <code>KEYNEST_CLIENT_SECRET</code>{" "}
              and <code>PRIVATE_KEY</code>. The private key is never sent to the
              API.
            </p>
          </section>

          <section id="token">
            <h2>1. Get a token</h2>
            <p>
              <code>POST /machines/token</code> with a JSON body. The token
              lasts 15 minutes.
            </p>
            <CodeBlock title="terminal" code={tokenRequest} />
            <CodeBlock title="200 response" code={tokenResponse} />
          </section>

          <section id="secrets">
            <h2>2. Get the secrets</h2>
            <p>
              <code>GET /secrets/machine</code> with the token. You get every
              secret of that machine&apos;s environment, still encrypted.
            </p>
            <CodeBlock title="terminal" code={secretsRequest} />
            <CodeBlock title="200 response" code={secretsResponse} />
          </section>

          <section id="decrypt">
            <h2>3. Decrypt them</h2>
            <p>
              Each value is four base64 parts joined by dots. The private key is
              an RSA-4096 key in PKCS#8 PEM format.
            </p>
            <Definitions rows={parts} />
            <CodeBlock title="pseudocode" code={pseudocode} />
            <p>
              Set SHA-256 for both the OAEP hash and MGF1. Some libraries, such
              as Java&apos;s, use SHA-1 for MGF1 unless you say otherwise.
            </p>
          </section>

          <section id="examples">
            <h2>Examples</h2>
            <p>
              Put the three values in a <code>.env</code> file you never commit,
              then load the secrets before the rest of your app.{" "}
              <a href="#language">Change language</a>
            </p>
            <Chosen show="examples" />
          </section>

          <section id="errors">
            <h2>Errors</h2>
            <p>
              Failed requests return <code>success: false</code> and a{" "}
              <code>message</code> that says why.
            </p>
            <Definitions rows={errors} />
          </section>
        </article>
      </div>
    </>
  );
}
