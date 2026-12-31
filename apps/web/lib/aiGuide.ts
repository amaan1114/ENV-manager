// The parts every "set up with AI" file shares, whatever the language.
export const rules = `## Rules

- Never ask the user to paste a client secret, private key or secret value into
  the chat. They add these to files and dashboards themselves.
- Never print, log or commit those values.
- Do not overwrite existing lines in .env.
- Secrets must never reach browser code.`;

export const variables = `Add .env to .gitignore. Then add these lines to .env with empty values:

\`\`\`sh
KEYNEST_CLIENT_ID=
KEYNEST_CLIENT_SECRET=
PRIVATE_KEY=""
\`\`\``;

export const userSteps = `Tell the user to fill in the three variables from
https://keynest.devclubxnst.com:

1. Open a project, then create or open an environment. When an environment is
   created, its private key is shown once. PRIVATE_KEY is that key, in quotes,
   with its line breaks kept. A lost key cannot be recovered; the user needs a
   new environment.
2. Add the secrets to that environment. A whole .env file can be pasted or
   imported.
3. Under Machine identities, create one for the same environment.
   KEYNEST_CLIENT_ID is its client ID. KEYNEST_CLIENT_SECRET is its client
   secret, shown once.

On a server or CI, set the same three variables in its settings. PRIVATE_KEY may
be on one line with \\n between the lines.`;
