# @ghost1411/keynest

Load your [Keynest](https://keynest.devclubxnst.com) secrets into
`process.env`. Values are downloaded encrypted and decrypted on your machine.

Requires Node.js 20 or newer.

## Install

```sh
npm install @ghost1411/keynest dotenv
```

## Set up

1. In the [Keynest dashboard](https://keynest.devclubxnst.com), create an
   environment and add your secrets. Save the private key, which is shown only
   once.
2. Create a machine identity for that environment. Its client secret is also
   shown only once.
3. Put all three in a `.env` file that you never commit. The private key spans
   several lines, so keep it inside quotes.

```sh
KEYNEST_CLIENT_ID=your_client_id
KEYNEST_CLIENT_SECRET=your_client_secret
PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
...
-----END PRIVATE KEY-----"
```

## Use

This is an ES module, so it uses `import` and top-level `await`.

```js
import { loadEnv } from "@ghost1411/keynest";
import dotenv from "dotenv";
dotenv.config();

await loadEnv({
  clientId: process.env.KEYNEST_CLIENT_ID,
  clientSecret: process.env.KEYNEST_CLIENT_SECRET,
  privateKey: process.env.PRIVATE_KEY,
});

// Import code that reads your secrets only after loadEnv has finished.
await import("./server.js");
```

`loadEnv` overwrites variables that already exist in `process.env`. It throws if
the credentials are wrong, the server can't be reached or the private key
doesn't match the environment.
