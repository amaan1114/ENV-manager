import { rules, userSteps, variables } from "../../lib/aiGuide";
import { exampleCode } from "../../lib/snippets";

// Instructions an AI assistant can follow to set up the SDK in a project.
const guide = `# Keynest

> Keynest is a secrets manager. The Node.js SDK, @ghost1411/keynest, downloads
> an environment's encrypted secrets, decrypts them on this machine and puts
> them in process.env.

You are an AI assistant setting up Keynest in the user's project. Follow the
steps in order.

${rules}
- There is no API address to configure. It is built into the SDK.

## 1. Check the project

- This guide is for Node.js 20 or newer. For another language, follow one of
  these instead: https://keynest.devclubxnst.com/llms/python.txt, go.txt,
  rust.txt or other.txt in the same folder.
- The SDK is an ES module. In a CommonJS project, load it with
  \`const { loadEnv } = await import("@ghost1411/keynest")\` inside an async
  function.
- Use the package manager the project already uses.

## 2. Install

\`\`\`sh
npm install @ghost1411/keynest dotenv
# or: pnpm add @ghost1411/keynest dotenv
\`\`\`

## 3. Load the secrets before the app starts

Create an entry file such as load.js, and change the start script to run it.
Replace ./server.js with the project's real entry file. The app must be imported
with a dynamic import, after loadEnv has finished, or it will read process.env
too early.

\`\`\`js
${exampleCode}
\`\`\`

Next.js: call loadEnv inside register() in instrumentation.ts, only when
process.env.NEXT_RUNTIME === "nodejs". Variables used while building, including
NEXT_PUBLIC_ ones, are not covered.

## 4. Add the variables

${variables}

## 5. Tell the user what to provide

${userSteps}

## 6. Check it works

Ask the user to start the app. Do not print secret values to check; printing the
names of the variables you expect is enough.

| Error contains | Fix |
| --- | --- |
| "is missing. Is your .env loaded?" | Call dotenv.config() first and check the variable names. |
| "Authentication failed" | The client ID or secret is wrong, or the identity was deleted. |
| "Could not decrypt" | PRIVATE_KEY is incomplete or belongs to another environment. |
| "could not reach" | Check the network connection. |

loadEnv overwrites variables that already exist in process.env.
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(guide, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
