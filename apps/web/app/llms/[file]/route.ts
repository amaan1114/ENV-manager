import { rules, userSteps, variables } from "../../../lib/aiGuide";
import { languages } from "../../docs/api/code";

// One "set up with AI" file per language: /llms/python.txt, /llms/go.txt, ...
const docs = "https://keynest.devclubxnst.com/docs/api";

// The same files the docs page shows, so the two never differ.
function examples(name: string) {
  const language = languages.find((entry) => entry.name === name)!;
  return language.blocks
    .map(([title, code]) =>
      title === "terminal"
        ? `Install:\n\n\`\`\`sh\n${code}\n\`\`\``
        : `${title}:\n\n\`\`\`${name.toLowerCase()}\n${code}\n\`\`\``,
    )
    .join("\n\n");
}

// For languages without a ready example, the AI writes the loader itself.
const other = `Write a loader in the project's own language that does the
following, using well-known libraries for HTTP and cryptography.

API address: https://api-keynest.devclubxnst.com

1. POST /machines/token with the JSON body
   {"clientId": "...", "clientSecret": "..."}. The reply is
   {"success": true, "message": "...", "data": {"token": "...",
   "expiresIn": 900}}.
2. GET /secrets/machine with the header "Authorization: Bearer <token>". The
   reply's data is an object of NAME to encrypted value.
3. Each value is "wrappedKey.iv.authTag.ciphertext", each part in base64.
   Decrypt wrappedKey with the private key (RSA-4096, PKCS#8 PEM) using
   RSA-OAEP with SHA-256 for both the hash and MGF1. Turn a literal \\n in the
   key into a line break first.
4. Decrypt ciphertext with AES-256-GCM using that AES key, the 12-byte iv and
   the 16-byte authTag. Many libraries want the tag appended to the ciphertext.
5. Decode as UTF-8 and set each NAME in the environment.

Do not guess at a library's defaults: some use SHA-1 for MGF1 unless told
otherwise.`;

function guide(name: string) {
  const isOther = name === "Other";
  const title = isOther ? "any language" : name;

  return `# Keynest for ${title}

> Keynest is a secrets manager. These steps load an environment's encrypted
> secrets into ${isOther ? "an" : `a ${name}`} app using the HTTP API.

You are an AI assistant setting up Keynest in the user's project. Follow the
steps in order. Full reference: ${docs}

${rules}

## 1. Load the secrets before the app starts

${isOther ? other : `${examples(name)}\n\nFit these into the project's own layout and entry file.`}

Call the loader before any code that reads a secret.

## 2. Add the variables

${variables}

## 3. Tell the user what to provide

${userSteps}

## 4. Check it works

Ask the user to start the app. Do not print secret values to check.

| Status | Meaning |
| --- | --- |
| 400 | clientId or clientSecret is missing from the request body. |
| 401 | Wrong credentials, or the token is invalid or expired. |
| 500 | The server failed. Try again later. |

If decryption fails, PRIVATE_KEY is incomplete or belongs to another
environment.
`;
}

const files = new Map(
  [...languages.map((language) => language.name), "Other"].map((name) => [
    `${name.toLowerCase()}.txt`,
    name,
  ]),
);

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...files.keys()].map((file) => ({ file }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const name = files.get((await context.params).file)!;

  return new Response(guide(name), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
